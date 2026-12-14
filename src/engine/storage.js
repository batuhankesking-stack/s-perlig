import { INITIAL_TEAMS, FREE_AGENT_POOL } from '../data/teams.js?v=5';
import { generateSchedule } from './scheduler.js?v=5';
import { createInitialCup } from './cup.js?v=5';
import { createInitialLowerLeagues } from './lowerEngine.js?v=5';

const STATE_KEY = 'superlig_canli_state_v6';
const CLOUD_CFG_KEY = 'superlig_canli_cloud_v1';
const ADMIN_AUTH_KEY = 'superlig_canli_admin_v6';

export const SUPABASE_SETUP_SQL = `create table if not exists league_states (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz default now()
);

alter table league_states enable row level security;

create policy "Public read league" on league_states
  for select using (true);

create policy "Public write league" on league_states
  for insert with check (true);

create policy "Public update league" on league_states
  for update using (true);`;

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export function createInitialState(customConfig = {}) {
  const teams = clone(INITIAL_TEAMS);
  const freeAgents = clone(FREE_AGENT_POOL);
  const matches = generateSchedule(teams);
  const lowerLeagues = createInitialLowerLeagues();
  const cup = createInitialCup(teams, lowerLeagues);

  const humanTeamIds = customConfig.humanTeamIds || [
    'gaziantep',
    'kasimpasa',
    'eyupspor',
    'rizespor',
  ];
  const humanNicks = customConfig.humanNicks || {
    gaziantep: 'Batuhan Keskin',
    kasimpasa: 'Hamza Ayvaz',
    eyupspor: 'Alper İbrahim Karakuş',
    rizespor: 'Yasin Akkaya',
  };

  // Sync technical director names on those 4 clubs cleanly
  teams.forEach((t) => {
    if (humanNicks[t.id]) {
      t.manager = humanNicks[t.id];
    }
  });

  return {
    version: 2,
    season: 1,
    leagueName: 'Trendyol Süper Lig 2026-27',
    currentWeek: 1,
    adminPin: customConfig.adminPin || 'QWER',
    difficultyBias: 1.0,
    humanTeamIds,
    humanNicks,
    teams,
    freeAgents,
    matches,
    lowerLeagues,
    cup,
    teamOfWeek: null,
    transfers: [],
    news: [
      {
        id: 'news_kickoff_s1',
        type: 'match',
        week: 1,
        badge: 'SEZON AÇILIŞI',
        badgeType: 'normal',
        headline: 'Trendyol Süper Lig 2026-27 sezonu başlıyor',
        summary:
          '34 haftalık maraton öncesi tüm kulüpler hazırlıklarını tamamladı. Gözler ilk hafta mücadelelerinde ve yeni teknik direktörlerin sahaya yansıtacağı oyunda.',
        quote:
          '"Uzun bir sezon bizi bekliyor. Sahada disiplinli kalan ve istikrarını koruyan ekipler sezon sonunda gülecek."',
        quoteAuthor: 'Süper Lig Basın Bülteni',
        homeId: 'gaziantep',
        awayId: 'kasimpasa',
        homeGoals: 0,
        awayGoals: 0,
        isPreview: true,
        createdAt: new Date().toISOString(),
      },
    ],
    updatedAt: new Date().toISOString(),
  };
}

export function loadCloudConfig() {
  try {
    const params = new URLSearchParams(window.location.search);
    const sbParam = params.get('sb');
    if (sbParam) {
      const decoded = JSON.parse(atob(sbParam));
      if (decoded.supabaseUrl && decoded.supabaseAnonKey) {
        saveCloudConfig(decoded);
        const url = new URL(window.location.href);
        url.searchParams.delete('sb');
        window.history.replaceState({}, '', url.toString());
        return decoded;
      }
    }
  } catch {
    // ignore invalid query
  }

  try {
    const raw = localStorage.getItem(CLOUD_CFG_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return {
    supabaseUrl: '',
    supabaseAnonKey: '',
    roomId: 'superlig-canli-main',
    geminiApiKey: '',
  };
}

export function saveCloudConfig(cfg) {
  localStorage.setItem(CLOUD_CFG_KEY, JSON.stringify(cfg));
}

export function buildFriendShareUrl(cfg) {
  const base = window.location.origin + window.location.pathname;
  if (!cfg.supabaseUrl || !cfg.supabaseAnonKey) return base;
  const payload = btoa(
    JSON.stringify({
      supabaseUrl: cfg.supabaseUrl,
      supabaseAnonKey: cfg.supabaseAnonKey,
      roomId: cfg.roomId || 'superlig-canli-main',
    })
  );
  return `${base}?sb=${encodeURIComponent(payload)}`;
}

export function loadLocalState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.teams) && Array.isArray(parsed.matches)) {
        return parsed;
      }
    }
  } catch {
    // ignore
  }
  const fresh = createInitialState();
  saveLocalState(fresh);
  return fresh;
}

export function saveLocalState(state) {
  state.updatedAt = new Date().toISOString();
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

export function isAdminUnlocked() {
  return localStorage.getItem(ADMIN_AUTH_KEY) === '1';
}

export function setAdminUnlocked(val) {
  if (val) localStorage.setItem(ADMIN_AUTH_KEY, '1');
  else localStorage.removeItem(ADMIN_AUTH_KEY);
}

let supabaseClient = null;
let supabaseLoadedKey = '';

async function getSupabaseClient(cfg) {
  if (!cfg?.supabaseUrl || !cfg?.supabaseAnonKey) return null;
  const key = `${cfg.supabaseUrl}|${cfg.supabaseAnonKey}`;
  if (supabaseClient && supabaseLoadedKey === key) return supabaseClient;

  try {
    const { createClient } = await import('https://esm.sh/@supabase/supabase-js@2');
    supabaseClient = createClient(cfg.supabaseUrl.trim(), cfg.supabaseAnonKey.trim());
    supabaseLoadedKey = key;
    return supabaseClient;
  } catch {
    return null;
  }
}

export async function pullCloudState(cfg) {
  const client = await getSupabaseClient(cfg);
  if (!client) return { ok: false, reason: 'no-client' };
  const roomId = cfg.roomId || 'superlig-canli-main';

  const { data, error } = await client
    .from('league_states')
    .select('data, updated_at')
    .eq('id', roomId)
    .maybeSingle();

  if (error) return { ok: false, reason: error.message };
  if (!data?.data) return { ok: true, empty: true };
  return { ok: true, state: data.data };
}

export async function pushCloudState(cfg, state) {
  const client = await getSupabaseClient(cfg);
  if (!client) return { ok: false, reason: 'no-client' };
  const roomId = cfg.roomId || 'superlig-canli-main';

  const { error } = await client.from('league_states').upsert(
    {
      id: roomId,
      data: state,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'id' }
  );

  if (error) return { ok: false, reason: error.message };
  return { ok: true };
}

export async function subscribeCloudState(cfg, onUpdate) {
  const client = await getSupabaseClient(cfg);
  if (!client) return null;
  const roomId = cfg.roomId || 'superlig-canli-main';

  const channel = client
    .channel(`league_${roomId}`)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'league_states',
        filter: `id=eq.${roomId}`,
      },
      (payload) => {
        if (payload?.new?.data) {
          onUpdate(payload.new.data);
        }
      }
    )
    .subscribe();

  return () => {
    client.removeChannel(channel);
  };
}
