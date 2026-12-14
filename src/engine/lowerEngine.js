// Hafif Alt Lig (TFF 1. Lig & TFF 2. Lig) Otomatik Fikstür ve Simülasyon Motoru
import { LIG1_TEAMS, LIG2_BEYAZ_TEAMS, LIG2_KIRMIZI_TEAMS } from '../data/lowerLeagues.js?v=5';

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function generateCompactSchedule(teams) {
  const ids = teams.map((t) => t.id);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }

  const n = ids.length;
  const half = n / 2;
  const rounds = n - 1;
  const arr = [...ids];
  const firstHalf = [];

  for (let r = 0; r < rounds; r++) {
    for (let i = 0; i < half; i++) {
      const t1 = arr[i];
      const t2 = arr[n - 1 - i];
      const swap = (r + i) % 2 === 1;
      firstHalf.push({
        w: r + 1,
        h: swap ? t2 : t1,
        a: swap ? t1 : t2,
        hg: null,
        ag: null,
      });
    }
    const last = arr.pop();
    arr.splice(1, 0, last);
  }

  const secondHalf = firstHalf.map((m) => ({
    w: m.w + rounds,
    h: m.a,
    a: m.h,
    hg: null,
    ag: null,
  }));

  return {
    totalWeeks: rounds * 2,
    matches: [...firstHalf, ...secondHalf],
  };
}

export function createInitialLowerLeagues() {
  const lig1Teams = clone(LIG1_TEAMS);
  const lig2bTeams = clone(LIG2_BEYAZ_TEAMS);
  const lig2kTeams = clone(LIG2_KIRMIZI_TEAMS);

  const s1 = generateCompactSchedule(lig1Teams);
  const s2b = generateCompactSchedule(lig2bTeams);
  const s2k = generateCompactSchedule(lig2kTeams);

  return {
    lig1: {
      name: 'Trendyol 1. Lig',
      teams: lig1Teams,
      totalWeeks: s1.totalWeeks,
      playedWeeks: 0,
      matches: s1.matches,
    },
    lig2b: {
      name: 'TFF 2. Lig Beyaz Grup',
      teams: lig2bTeams,
      totalWeeks: s2b.totalWeeks,
      playedWeeks: 0,
      matches: s2b.matches,
    },
    lig2k: {
      name: 'TFF 2. Lig Kırmızı Grup',
      teams: lig2kTeams,
      totalWeeks: s2k.totalWeeks,
      playedWeeks: 0,
      matches: s2k.matches,
    },
  };
}

function sampleGoals(lambda) {
  const L = Math.exp(-Math.max(0.2, Math.min(3.5, lambda)));
  let k = 0;
  let p = 1;
  do {
    k++;
    p *= Math.random();
  } while (p > L && k < 7);
  return k - 1;
}

function simulateLeagueRound(league, weekNum) {
  if (!league || weekNum > league.totalWeeks) return;
  const teamsMap = Object.fromEntries(league.teams.map((t) => [t.id, t]));
  const roundMatches = league.matches.filter((m) => m.w === weekNum && m.hg === null);

  for (const m of roundMatches) {
    const h = teamsMap[m.h];
    const a = teamsMap[m.a];
    if (!h || !a) continue;

    const diff = (h.ovr - a.ovr + 2.4 + (Math.random() - 0.5) * 6.0) * 0.06;
    const hLam = Math.max(0.35, Math.min(3.0, 1.3 + diff));
    const aLam = Math.max(0.3, Math.min(2.8, 1.1 - diff));
    m.hg = sampleGoals(hLam);
    m.ag = sampleGoals(aLam);
  }
  league.playedWeeks = Math.max(league.playedWeeks || 0, weekNum);
}

// Süper Lig'de bir hafta tamamlandığında alt ligleri otomatik ilerletir
export function syncLowerLeaguesToWeek(lowerLeagues, superLigWeek) {
  if (!lowerLeagues) return;

  // 2. Lig Beyaz & Kırmızı (34 hafta): Süper Lig ile birebir ilerler
  for (let w = (lowerLeagues.lig2b.playedWeeks || 0) + 1; w <= Math.min(34, superLigWeek); w++) {
    simulateLeagueRound(lowerLeagues.lig2b, w);
  }
  for (let w = (lowerLeagues.lig2k.playedWeeks || 0) + 1; w <= Math.min(34, superLigWeek); w++) {
    simulateLeagueRound(lowerLeagues.lig2k, w);
  }

  // 1. Lig (38 hafta): 34 haftalık Süper Lig bitimine kadar 38 haftaya tamamlanır
  const targetLig1Week = Math.min(38, Math.round((superLigWeek / 34) * 38));
  for (let w = (lowerLeagues.lig1.playedWeeks || 0) + 1; w <= targetLig1Week; w++) {
    simulateLeagueRound(lowerLeagues.lig1, w);
  }
}

export function computeLowerStandings(league) {
  if (!league) return [];
  const table = {};
  league.teams.forEach((t) => {
    table[t.id] = {
      teamId: t.id,
      team: t,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      gf: 0,
      ga: 0,
      gd: 0,
      pts: 0,
      form: [],
    };
  });

  const played = league.matches
    .filter((m) => m.hg !== null)
    .sort((a, b) => a.w - b.w);

  for (const m of played) {
    const h = table[m.h];
    const a = table[m.a];
    if (!h || !a) continue;
    h.played++;
    a.played++;
    h.gf += m.hg;
    h.ga += m.ag;
    a.gf += m.ag;
    a.ga += m.hg;
    if (m.hg > m.ag) {
      h.won++;
      h.pts += 3;
      a.lost++;
      h.form.push('W');
      a.form.push('L');
    } else if (m.hg < m.ag) {
      a.won++;
      a.pts += 3;
      h.lost++;
      h.form.push('L');
      a.form.push('W');
    } else {
      h.drawn++;
      a.drawn++;
      h.pts += 1;
      a.pts += 1;
      h.form.push('D');
      a.form.push('D');
    }
  }

  const list = Object.values(table).map((r) => ({
    ...r,
    gd: r.gf - r.ga,
    form: r.form.slice(-5),
  }));

  list.sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    if (b.gd !== a.gd) return b.gd - a.gd;
    if (b.gf !== a.gf) return b.gf - a.gf;
    return a.team.name.localeCompare(b.team.name, 'tr');
  });

  list.forEach((r, idx) => {
    r.rank = idx + 1;
  });

  return list;
}
