import { computeStandings } from './engine/scheduler.js?v=5';
import {
  simulateMatch,
  applyMatchStatsAndAuthority,
  calcTeamRatings,
} from './engine/simulator.js?v=5';
import {
  generateImportantWeekNews,
  generateTransferNewsWithAI,
  generateCupNews,
} from './engine/newsEngine.js?v=5';
import {
  CUP_ROUNDS,
  createInitialCup,
  generatePenaltyResult,
  advanceCupIfRoundComplete,
} from './engine/cup.js?v=5';
import { computeTeamOfWeek } from './engine/teamOfWeek.js?v=5';
import {
  createInitialLowerLeagues,
  syncLowerLeaguesToWeek,
} from './engine/lowerEngine.js?v=5';
import {
  loadLocalState,
  saveLocalState,
  createInitialState,
  loadCloudConfig,
  saveCloudConfig,
  buildFriendShareUrl,
  isAdminUnlocked,
  setAdminUnlocked,
  pullCloudState,
  pushCloudState,
  subscribeCloudState,
  SUPABASE_SETUP_SQL,
} from './engine/storage.js?v=5';
import {
  renderHeader,
  renderBottomNav,
  renderNewsScreen,
  renderMatchesScreen,
  renderStandingsScreen,
  renderSquadsScreen,
  renderAdminScreen,
  renderModal,
} from './ui/screens.js?v=5';

let state = loadLocalState();
let cloudCfg = loadCloudConfig();
let adminUnlocked = isAdminUnlocked();
let cloudStatus = { connected: false };
let unsubCloud = null;
let deferredInstallPrompt = null;
const A2HS_KEY = 'superlig_a2hs_dismissed_v1';

window.addEventListener('beforeinstallprompt', (ev) => {
  ev.preventDefault();
  deferredInstallPrompt = ev;
});

const ui = {
  activeTab: 'news',
  newsFilter: 'all',
  matchComp: 'league',
  selectedWeek: state.currentWeek,
  selectedCupRound: state.cup?.currentRoundIdx ?? 0,
  standingsLeague: 'superlig',
  standingsSub: 'table',
  selectedTeamId: state.humanTeamIds[0],
  adminSub: 'transfer',
  adminTransferTeam: state.humanTeamIds[0],
  adminSourceTeam: 'custom',
  modal: null,
  toast: null,
  busy: false,
};

let toastTimer = null;
function showToast(msg, isError = false) {
  ui.toast = { msg, isError };
  render();
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    ui.toast = null;
    render();
  }, 3000);
}

async function persistAndSync(syncCloud = true) {
  saveLocalState(state);
  if (syncCloud && cloudCfg.supabaseUrl && cloudCfg.supabaseAnonKey) {
    const res = await pushCloudState(cloudCfg, state);
    if (res.ok) {
      cloudStatus.connected = true;
    } else {
      showToast(`Bulut hatası: ${res.reason}`, true);
    }
  }
}

async function initCloudSync() {
  if (!cloudCfg.supabaseUrl || !cloudCfg.supabaseAnonKey) {
    cloudStatus.connected = false;
    return;
  }
  const pulled = await pullCloudState(cloudCfg);
  if (pulled.ok) {
    cloudStatus.connected = true;
    if (pulled.state && Array.isArray(pulled.state.teams)) {
      state = pulled.state;
      ui.selectedWeek = state.currentWeek;
      saveLocalState(state);
      render();
    } else if (pulled.empty && adminUnlocked) {
      await pushCloudState(cloudCfg, state);
    }
    if (unsubCloud) unsubCloud();
    unsubCloud = await subscribeCloudState(cloudCfg, (newData) => {
      if (newData && Array.isArray(newData.teams)) {
        state = newData;
        saveLocalState(state);
        render();
      }
    });
  } else {
    cloudStatus.connected = false;
  }
  render();
}

function getTeamsMap() {
  return Object.fromEntries(state.teams.map((t) => [t.id, t]));
}

function getAllTeamsMap() {
  const map = getTeamsMap();
  const ll = state.lowerLeagues;
  if (!ll) return map;
  const groups = [ll.lig1?.teams || [], ll.lig2b?.teams || [], ll.lig2k?.teams || []];
  for (const list of groups) {
    for (const t of list) {
      map[t.id] = {
        ...t,
        manager: `${t.name} TD`,
        authority: 72,
        players: [
          { id: `${t.id}_gk`, name: `${t.shortName} Kaleci`, pos: 'KL', ovr: t.ovr },
          { id: `${t.id}_df`, name: `${t.shortName} Savunma`, pos: 'DF', ovr: t.ovr },
          { id: `${t.id}_os`, name: `${t.shortName} Orta Saha`, pos: 'OS', ovr: t.ovr },
          { id: `${t.id}_fv`, name: `${t.shortName} Forvet`, pos: 'FV', ovr: t.ovr + 1 },
        ],
      };
    }
  }
  return map;
}

function advanceWeekIfComplete(week) {
  const weekMatches = state.matches.filter((m) => m.week === week);
  if (weekMatches.length > 0 && weekMatches.every((m) => m.played)) {
    if (!state.lowerLeagues) state.lowerLeagues = createInitialLowerLeagues();
    syncLowerLeaguesToWeek(state.lowerLeagues, week);
    if (state.currentWeek === week && week < 34) {
      state.currentWeek = week + 1;
      ui.selectedWeek = state.currentWeek;
    }
  }
}

async function handleSimulateMatches(targetMatches, weekNum) {
  if (ui.busy || targetMatches.length === 0) return;
  ui.busy = true;
  render();

  try {
    const teamsMap = getAllTeamsMap();
    const standings = computeStandings(state.teams, state.matches);
    const standingsMap = Object.fromEntries(standings.map((r) => [r.teamId, r]));

    for (const m of targetMatches) {
      const home = teamsMap[m.homeId];
      const away = teamsMap[m.awayId];
      if (!home || !away) continue;

      const sim = simulateMatch(home, away, standingsMap, state.difficultyBias || 1.0);
      m.played = true;
      m.homeGoals = sim.homeGoals;
      m.awayGoals = sim.awayGoals;
      m.simulatedBy = 'ai';
      m.events = sim.events;
      m.stats = sim.stats;
      m.motm = sim.motm;

      applyMatchStatsAndAuthority(state.teams, m);
    }

    advanceWeekIfComplete(weekNum);

    const updatedStandings = computeStandings(state.teams, state.matches);
    const updatedMap = Object.fromEntries(updatedStandings.map((r) => [r.teamId, r]));

    const newNews = await generateImportantWeekNews({
      weekMatches: targetMatches,
      teamsMap,
      standingsMap: updatedMap,
      humanTeamIds: state.humanTeamIds,
      humanNicks: state.humanNicks,
      geminiApiKey: cloudCfg.geminiApiKey,
    });

    if (newNews.length > 0) {
      // Clear older weeks' news so only the current played week stays visible
      const sameWeekExisting = (state.news || []).filter(
        (n) => n.week === weekNum && !n.isPreview
      );
      state.news = [...newNews, ...sameWeekExisting].slice(0, 10);
    }

    // Update Haftanın 11'i for this week
    const allWeekMatches = state.matches.filter((m) => m.week === weekNum && m.played);
    const totw = computeTeamOfWeek(allWeekMatches, teamsMap, weekNum);
    if (totw) state.teamOfWeek = totw;

    // Mid-season winter transfer window (weeks 18-21): AI clubs only
    if (weekNum >= 18 && weekNum <= 21) {
      await runAiTransfers(2, weekNum);
    }

    await persistAndSync(true);
    showToast(`${weekNum}. hafta maçları tamamlandı.`);
  } finally {
    ui.busy = false;
    render();
  }
}

async function handleSimulateCupMatches(targetMatches, roundIdx) {
  if (ui.busy || targetMatches.length === 0) return;
  ui.busy = true;
  render();

  try {
    if (!state.lowerLeagues) state.lowerLeagues = createInitialLowerLeagues();
    if (!state.cup) state.cup = createInitialCup(state.teams, state.lowerLeagues);
    const teamsMap = getAllTeamsMap();
    const standings = computeStandings(state.teams, state.matches);
    const standingsMap = Object.fromEntries(standings.map((r) => [r.teamId, r]));

    for (const m of targetMatches) {
      const home = teamsMap[m.homeId];
      const away = teamsMap[m.awayId];
      if (!home || !away) continue;

      const sim = simulateMatch(home, away, standingsMap, state.difficultyBias || 1.0);
      m.played = true;
      m.homeGoals = sim.homeGoals;
      m.awayGoals = sim.awayGoals;
      m.simulatedBy = 'ai';
      m.events = sim.events;
      m.stats = sim.stats;
      m.motm = sim.motm;

      if (m.homeGoals > m.awayGoals) {
        m.winnerId = home.id;
      } else if (m.awayGoals > m.homeGoals) {
        m.winnerId = away.id;
      } else {
        const pen = generatePenaltyResult(home.id, away.id);
        m.penalties = { homePen: pen.homePen, awayPen: pen.awayPen };
        m.winnerId = pen.winnerId;
      }
    }

    const roundName = CUP_ROUNDS[roundIdx]?.name || 'Kupa';
    const advanced = advanceCupIfRoundComplete(state.cup, roundIdx);
    if (advanced && state.cup.currentRoundIdx !== roundIdx) {
      ui.selectedCupRound = state.cup.currentRoundIdx;
    }

    const cupNews = generateCupNews(targetMatches, roundName, teamsMap, state.humanNicks);
    if (cupNews.length > 0) {
      state.news = [...cupNews, ...(state.news || []).filter((n) => !n.isPreview)].slice(0, 8);
    }

    await persistAndSync(true);
    showToast(`Ziraat Kupası ${roundName} maçları tamamlandı.`);
  } finally {
    ui.busy = false;
    render();
  }
}

async function runAiTransfers(maxMoves = 3, weekOverride = null) {
  const weekNum = weekOverride || state.currentWeek;
  const aiTeams = state.teams.filter((t) => !state.humanTeamIds.includes(t.id));
  const buyers = [...aiTeams].sort(() => Math.random() - 0.5).slice(0, maxMoves);
  let doneCount = 0;

  for (const buyer of buyers) {
    if (buyer.budgetM < 3.5) continue;

    // 70% buy from world/free pool, 30% buy from another AI club (never human clubs!)
    const canBuyFromWorld = state.freeAgents.some((fa) => fa.valueM <= buyer.budgetM);
    const useWorld = canBuyFromWorld && (Math.random() < 0.72);

    if (useWorld) {
      const affordable = state.freeAgents.filter((fa) => fa.valueM <= buyer.budgetM);
      if (!affordable.length) continue;
      const pick = affordable[Math.floor(Math.random() * affordable.length)];
      state.freeAgents = state.freeAgents.filter((x) => x.id !== pick.id);
      const feeM = Number((pick.valueM * (0.9 + Math.random() * 0.2)).toFixed(1));
      buyer.budgetM = Math.max(0, Number((buyer.budgetM - feeM).toFixed(1)));
      buyer.players.push({ ...pick });

      const transferRec = {
        id: `tr_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        week: weekNum,
        toTeamId: buyer.id,
        fromTeamId: null,
        playerName: pick.name,
        pos: pick.pos,
        ovr: pick.ovr,
        feeM,
      };
      state.transfers = [transferRec, ...(state.transfers || [])];
      doneCount++;

      if (pick.ovr >= 78 || feeM >= 10) {
        const newsItem = await generateTransferNewsWithAI(
          transferRec,
          buyer,
          null,
          state.humanNicks,
          cloudCfg.geminiApiKey
        );
        state.news = [newsItem, ...(state.news || []).filter((n) => n.week === weekNum && !n.isPreview)].slice(0, 10);
      }
    } else {
      const sellers = aiTeams.filter(
        (s) => s.id !== buyer.id && s.players.length >= 14
      );
      if (!sellers.length) continue;
      const seller = sellers[Math.floor(Math.random() * sellers.length)];
      const sellable = seller.players.filter((pl) => pl.valueM <= buyer.budgetM);
      if (!sellable.length) continue;
      const pick = sellable[Math.floor(Math.random() * sellable.length)];
      seller.players = seller.players.filter((x) => x.id !== pick.id);
      const feeM = Number((pick.valueM * (0.95 + Math.random() * 0.2)).toFixed(1));
      seller.budgetM = Number((seller.budgetM + feeM).toFixed(1));
      buyer.budgetM = Math.max(0, Number((buyer.budgetM - feeM).toFixed(1)));
      buyer.players.push({ ...pick });

      const transferRec = {
        id: `tr_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        week: weekNum,
        toTeamId: buyer.id,
        fromTeamId: seller.id,
        playerName: pick.name,
        pos: pick.pos,
        ovr: pick.ovr,
        feeM,
      };
      state.transfers = [transferRec, ...(state.transfers || [])];
      doneCount++;

      if (pick.ovr >= 78 || feeM >= 10) {
        const newsItem = await generateTransferNewsWithAI(
          transferRec,
          buyer,
          seller,
          state.humanNicks,
          cloudCfg.geminiApiKey
        );
        state.news = [newsItem, ...(state.news || []).filter((n) => n.week === weekNum && !n.isPreview)].slice(0, 10);
      }
    }
  }
  return doneCount;
}

function render() {
  const root = document.getElementById('app');
  if (!root) return;

  const teamsMap = getTeamsMap();
  const allTeamsMap = getAllTeamsMap();
  const standings = computeStandings(state.teams, state.matches);

  let bodyHtml = '';
  if (ui.activeTab === 'news') {
    bodyHtml = renderNewsScreen(state, allTeamsMap);
  } else if (ui.activeTab === 'matches') {
    bodyHtml = renderMatchesScreen(state, allTeamsMap, ui, adminUnlocked);
  } else if (ui.activeTab === 'standings') {
    bodyHtml = renderStandingsScreen(state, standings, ui);
  } else if (ui.activeTab === 'squads') {
    bodyHtml = renderSquadsScreen(state, teamsMap, ui);
  } else if (ui.activeTab === 'admin' && adminUnlocked) {
    bodyHtml = renderAdminScreen(state, cloudCfg, teamsMap, ui);
  } else {
    ui.activeTab = 'news';
    bodyHtml = renderNewsScreen(state, allTeamsMap);
  }

  root.innerHTML = `
    ${renderHeader(state, adminUnlocked)}
    <main class="main-content">
      ${ui.busy ? `<div class="card" style="text-align:center;color:var(--accent);font-weight:600;">İşleniyor...</div>` : ''}
      ${bodyHtml}
    </main>
    ${renderBottomNav(ui.activeTab, adminUnlocked)}
    ${renderModal(ui.modal, state, allTeamsMap)}
    ${ui.toast ? `<div class="toast ${ui.toast.isError ? 'error' : ''}">${ui.toast.msg}</div>` : ''}
  `;
}

// Event Delegation
document.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;

  if (action === 'close-modal') {
    // Backdrop closes only when clicked directly; close button always closes
    if (el.classList.contains('modal-backdrop') && e.target !== el) {
      return;
    }
    ui.modal = null;
    render();
    return;
  }

  if (action === 'a2hs-decline' || action === 'a2hs-done') {
    localStorage.setItem(A2HS_KEY, '1');
    ui.modal = null;
    render();
  } else if (action === 'a2hs-accept') {
    localStorage.setItem(A2HS_KEY, '1');
    if (deferredInstallPrompt) {
      try {
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
      } catch {
        // ignore
      }
      deferredInstallPrompt = null;
      ui.modal = null;
    } else {
      ui.modal = { type: 'a2hs', iosGuide: true };
    }
    render();
  } else if (action === 'switch-tab') {
    ui.activeTab = el.dataset.tab;
    render();
  } else if (action === 'set-news-filter') {
    ui.newsFilter = el.dataset.val;
    render();
  } else if (action === 'set-match-comp') {
    ui.matchComp = el.dataset.val;
    if (ui.matchComp === 'cup') {
      if (!state.lowerLeagues) state.lowerLeagues = createInitialLowerLeagues();
      if (!state.cup) state.cup = createInitialCup(state.teams, state.lowerLeagues);
      ui.selectedCupRound = state.cup.currentRoundIdx ?? 0;
    }
    render();
  } else if (action === 'change-cup-round') {
    const dir = Number(el.dataset.dir);
    ui.selectedCupRound = Math.max(0, Math.min(5, (ui.selectedCupRound ?? 0) + dir));
    render();
  } else if (action === 'set-standings-league') {
    ui.standingsLeague = el.dataset.val;
    render();
  } else if (action === 'change-week') {
    const dir = Number(el.dataset.dir);
    ui.selectedWeek = Math.max(1, Math.min(34, (ui.selectedWeek || state.currentWeek) + dir));
    render();
  } else if (action === 'set-standings-sub') {
    ui.standingsSub = el.dataset.val;
    render();
  } else if (action === 'select-team') {
    ui.selectedTeamId = el.dataset.team;
    render();
  } else if (action === 'jump-team') {
    ui.selectedTeamId = el.dataset.team;
    ui.activeTab = 'squads';
    render();
  } else if (action === 'set-admin-sub') {
    ui.adminSub = el.dataset.val;
    render();
  } else if (action === 'toggle-admin-auth') {
    if (adminUnlocked) {
      ui.activeTab = 'admin';
      render();
    } else {
      ui.modal = { type: 'pin' };
      render();
    }
  } else if (action === 'lock-admin') {
    adminUnlocked = false;
    setAdminUnlocked(false);
    if (ui.activeTab === 'admin') ui.activeTab = 'news';
    showToast('Yönetici kilidi kapatıldı.');
    render();
  } else if (action === 'open-match') {
    ui.modal = { type: 'match-detail', matchId: el.dataset.id };
    render();
  } else if (action === 'open-news') {
    const news = (state.news || []).find((n) => n.id === el.dataset.id);
    if (!news) return;
    if (news.type === 'transfer' && news.toTeamId) {
      ui.selectedTeamId = news.toTeamId;
      ui.activeTab = 'squads';
      render();
    } else if (news.homeId && news.awayId) {
      const m = news.isCup
        ? (state.cup?.matches || []).find(
            (x) => x.roundName === news.week && x.homeId === news.homeId && x.awayId === news.awayId
          )
        : state.matches.find(
            (x) => x.week === news.week && x.homeId === news.homeId && x.awayId === news.awayId
          );
      if (m) {
        ui.modal = { type: 'match-detail', matchId: m.id };
        render();
      }
    }
  } else if (action === 'open-score-entry') {
    ui.modal = {
      type: 'score-entry',
      matchId: el.dataset.id,
      homeGoals: 0,
      awayGoals: 0,
    };
    render();
  } else if (action === 'step-score' && ui.modal?.type === 'score-entry') {
    const side = el.dataset.side;
    const delta = Number(el.dataset.delta);
    if (side === 'home') {
      ui.modal.homeGoals = Math.max(0, Math.min(12, (ui.modal.homeGoals || 0) + delta));
    } else {
      ui.modal.awayGoals = Math.max(0, Math.min(12, (ui.modal.awayGoals || 0) + delta));
    }
    render();
  } else if (action === 'simulate-week') {
    if (!adminUnlocked) return;
    const weekNum = Number(el.dataset.week);
    const toSim = state.matches.filter((m) => {
      if (m.week !== weekNum || m.played) return false;
      const isPvp = state.humanTeamIds.includes(m.homeId) && state.humanTeamIds.includes(m.awayId);
      return !isPvp;
    });
    await handleSimulateMatches(toSim, weekNum);
  } else if (action === 'sim-single-match') {
    if (!adminUnlocked) return;
    const m = state.matches.find((x) => x.id === el.dataset.id);
    if (m && !m.played) {
      await handleSimulateMatches([m], m.week);
    }
  } else if (action === 'simulate-cup-round') {
    if (!adminUnlocked) return;
    const rIdx = Number(el.dataset.round);
    const toSim = (state.cup?.matches || []).filter((m) => {
      if (m.roundIdx !== rIdx || m.played) return false;
      const isPvp = state.humanTeamIds.includes(m.homeId) && state.humanTeamIds.includes(m.awayId);
      return !isPvp;
    });
    await handleSimulateCupMatches(toSim, rIdx);
  } else if (action === 'sim-single-cup-match') {
    if (!adminUnlocked) return;
    const m = (state.cup?.matches || []).find((x) => x.id === el.dataset.id);
    if (m && !m.played) {
      await handleSimulateCupMatches([m], m.roundIdx);
    }
  } else if (action === 'run-ai-transfers') {
    if (!adminUnlocked || ui.busy) return;
    ui.busy = true;
    render();
    const n = await runAiTransfers(3);
    await persistAndSync(true);
    ui.busy = false;
    showToast(n > 0 ? `${n} kulüp transfer gerçekleştirdi.` : 'Uygun transfer fırsatı bulunamadı.');
    render();
  } else if (action === 'save-publish-all') {
    saveLocalState(state);
    if (!cloudCfg.supabaseUrl || !cloudCfg.supabaseAnonKey) {
      ui.activeTab = 'admin';
      ui.adminSub = 'cloud';
      showToast('Bu cihazda kaydedildi. Diğer telefonlar için Bulut bağlantısı ekle.');
      render();
      return;
    }
    ui.busy = true;
    render();
    const res = await pushCloudState(cloudCfg, state);
    ui.busy = false;
    if (res.ok) {
      cloudStatus.connected = true;
      showToast('Kaydedildi ve tüm telefonlarda güncellendi!');
    } else {
      showToast(`Bulut hatası: ${res.reason}`, true);
    }
    render();
  } else if (action === 'push-cloud-now') {
    await persistAndSync(true);
    if (cloudStatus.connected) showToast('Veri buluta gönderildi.');
  } else if (action === 'copy-friend-link') {
    const url = buildFriendShareUrl(cloudCfg);
    try {
      await navigator.clipboard.writeText(url);
      showToast('Arkadaş linki kopyalandı.');
    } catch {
      prompt('Bu linki kopyalayıp arkadaşlarına gönder:', url);
    }
  } else if (action === 'copy-sql') {
    try {
      await navigator.clipboard.writeText(SUPABASE_SETUP_SQL);
      showToast('SQL kodu kopyalandı.');
    } catch {
      showToast('Kopyalama başarısız.', true);
    }
  } else if (action === 'reset-season') {
    if (!adminUnlocked) return;
    if (!confirm('Lig 1. haftadan sıfırlanacak. Emin misin?')) return;
    state = createInitialState({
      humanTeamIds: state.humanTeamIds,
      humanNicks: state.humanNicks,
      adminPin: state.adminPin,
    });
    ui.selectedWeek = 1;
    ui.selectedCupRound = 0;
    await persistAndSync(true);
    showToast('Lig sıfırlandı.');
    render();
  }
});

document.addEventListener('change', (e) => {
  if (e.target.id === 'tr-to-team') {
    ui.adminTransferTeam = e.target.value;
    if (ui.adminSourceTeam === ui.adminTransferTeam) ui.adminSourceTeam = 'custom';
    render();
  } else if (e.target.id === 'tr-source-type') {
    ui.adminSourceTeam = e.target.value;
    render();
  }
});

document.addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;

  if (form.id === 'pin-form') {
    const fd = new FormData(form);
    const pin = String(fd.get('pin') || '').trim();
    if (pin === String(state.adminPin || 'QWER')) {
      adminUnlocked = true;
      setAdminUnlocked(true);
      ui.modal = null;
      ui.activeTab = 'admin';
      showToast('Yönetici girişi başarılı.');
      render();
    } else {
      showToast('Hatalı şifre!', true);
    }
    return;
  }

  if (form.id === 'score-entry-form') {
    const matchId = form.dataset.matchId;
    const match =
      state.matches.find((m) => m.id === matchId) ||
      (state.cup?.matches || []).find((m) => m.id === matchId);
    if (!match) return;
    const isCup = match.competition === 'cup';

    const teamsMap = getAllTeamsMap();
    const home = teamsMap[match.homeId];
    const away = teamsMap[match.awayId];
    const hg = ui.modal?.homeGoals ?? 0;
    const ag = ui.modal?.awayGoals ?? 0;
    const fd = new FormData(form);

    const events = [];
    const addSideGoals = (team, count, side) => {
      for (let i = 0; i < count; i++) {
        const scorerId = fd.get(`${side}_scorer_${i}`);
        const assistId = fd.get(`${side}_assist_${i}`);
        const scorer = team.players.find((x) => x.id === scorerId);
        const assister = assistId && assistId !== scorerId ? team.players.find((x) => x.id === assistId) : null;
        if (scorer) {
          events.push({
            type: 'goal',
            minute: 4 + Math.floor((86 / Math.max(1, count)) * i + Math.random() * 12),
            teamId: team.id,
            playerId: scorer.id,
            playerName: scorer.name,
            assistId: assister?.id || null,
            assistName: assister?.name || null,
          });
        }
      }
    };
    addSideGoals(home, hg, 'home');
    addSideGoals(away, ag, 'away');
    events.sort((a, b) => a.minute - b.minute);

    const hRat = calcTeamRatings(home);
    const aRat = calcTeamRatings(away);
    const homePoss = Math.max(38, Math.min(62, Math.round(50 + (hRat.mid - aRat.mid) * 1.1)));
    const firstScorer = events.find((ev) => ev.type === 'goal')?.playerName;

    match.played = true;
    match.homeGoals = hg;
    match.awayGoals = ag;
    match.simulatedBy = 'manual';
    match.events = events;
    match.stats = {
      homePoss,
      awayPoss: 100 - homePoss,
      homeShots: Math.max(hg + 3, 6 + hg * 2),
      awayShots: Math.max(ag + 3, 6 + ag * 2),
      homeSot: Math.max(hg, hg + 2),
      awaySot: Math.max(ag, ag + 2),
      homeXg: Number((hg * 0.85 + 0.45).toFixed(2)),
      awayXg: Number((ag * 0.85 + 0.45).toFixed(2)),
    };
    match.motm = firstScorer || (hg >= ag ? home.players[0]?.name : away.players[0]?.name);

    if (isCup) {
      if (hg > ag) {
        match.winnerId = home.id;
      } else if (ag > hg) {
        match.winnerId = away.id;
      } else {
        const penWinnerId = String(fd.get('cupPenWinner') || home.id);
        const homeWins = penWinnerId === home.id;
        match.penalties = { homePen: homeWins ? 5 : 4, awayPen: homeWins ? 4 : 5 };
        match.winnerId = penWinnerId;
      }
      const advanced = advanceCupIfRoundComplete(state.cup, match.roundIdx);
      if (advanced && state.cup.currentRoundIdx !== match.roundIdx) {
        ui.selectedCupRound = state.cup.currentRoundIdx;
      }
    } else {
      applyMatchStatsAndAuthority(state.teams, match);
      advanceWeekIfComplete(match.week);
    }

    ui.modal = null;
    ui.busy = true;
    render();

    if (isCup) {
      const cupNews = generateCupNews([match], match.roundName, teamsMap, state.humanNicks);
      if (cupNews.length > 0) {
        state.news = [...cupNews, ...(state.news || []).filter((n) => !n.isPreview)].slice(0, 8);
      }
    } else {
      const standings = computeStandings(state.teams, state.matches);
      const standingsMap = Object.fromEntries(standings.map((r) => [r.teamId, r]));
      const newsItems = await generateImportantWeekNews({
        weekMatches: [match],
        teamsMap,
        standingsMap,
        humanTeamIds: state.humanTeamIds,
        humanNicks: state.humanNicks,
        geminiApiKey: cloudCfg.geminiApiKey,
      });
      if (newsItems.length > 0) {
        const sameWeekExisting = (state.news || []).filter(
          (n) => n.week === match.week && !n.isPreview
        );
        state.news = [...newsItems, ...sameWeekExisting].slice(0, 10);
      }
      const allWeekMatches = state.matches.filter((m) => m.week === match.week && m.played);
      const totw = computeTeamOfWeek(allWeekMatches, teamsMap, match.week);
      if (totw) state.teamOfWeek = totw;
    }

    ui.busy = false;
    await persistAndSync(true);
    showToast('Maç skoru kaydedildi.');
    render();
    return;
  }

  if (form.id === 'transfer-form') {
    const fd = new FormData(form);
    const toTeamId = String(fd.get('toTeamId'));
    const sourceType = String(fd.get('sourceType'));
    const feeM = Math.max(0, Number(fd.get('feeM') || 0));
    const forceHeadline = fd.get('forceHeadline') === 'on';

    const teamsMap = getAllTeamsMap();
    const toTeam = teamsMap[toTeamId];
    if (!toTeam) return;

    let newPlayer = null;
    let fromTeam = null;

    if (sourceType === 'custom') {
      const name = String(fd.get('playerName') || '').trim();
      const pos = String(fd.get('pos') || 'OS');
      const ovr = Math.max(60, Math.min(99, Number(fd.get('ovr') || 78)));
      const age = Math.max(16, Math.min(44, Number(fd.get('age') || 25)));
      if (!name) return;
      newPlayer = {
        id: `custom_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        name,
        pos,
        ovr,
        age,
        valueM: feeM || 2.0,
        goals: 0,
        assists: 0,
        yellowCards: 0,
        redCards: 0,
      };
    } else if (sourceType === 'free') {
      const pid = String(fd.get('existingPlayerId'));
      const found = state.freeAgents.find((x) => x.id === pid);
      if (!found) return;
      state.freeAgents = state.freeAgents.filter((x) => x.id !== pid);
      newPlayer = { ...found };
    } else {
      fromTeam = teamsMap[sourceType];
      const pid = String(fd.get('existingPlayerId'));
      const found = fromTeam?.players.find((x) => x.id === pid);
      if (!found || !fromTeam) return;
      fromTeam.players = fromTeam.players.filter((x) => x.id !== pid);
      fromTeam.budgetM = Number((fromTeam.budgetM + feeM).toFixed(1));
      newPlayer = { ...found };
    }

    toTeam.players.push(newPlayer);
    toTeam.budgetM = Math.max(0, Number((toTeam.budgetM - feeM).toFixed(1)));

    const transferRec = {
      id: `tr_${Date.now()}`,
      week: state.currentWeek,
      toTeamId: toTeam.id,
      fromTeamId: fromTeam?.id || null,
      playerName: newPlayer.name,
      pos: newPlayer.pos,
      ovr: newPlayer.ovr,
      feeM,
    };
    state.transfers = [transferRec, ...(state.transfers || [])];

    if (forceHeadline || state.humanTeamIds.includes(toTeam.id) || newPlayer.ovr >= 78 || feeM >= 10) {
      ui.busy = true;
      render();
      const newsItem = await generateTransferNewsWithAI(
        transferRec,
        toTeam,
        fromTeam,
        state.humanNicks,
        cloudCfg.geminiApiKey
      );
      state.news = [
        newsItem,
        ...(state.news || []).filter((n) => n.week === state.currentWeek && !n.isPreview),
      ].slice(0, 10);
      ui.busy = false;
    }

    await persistAndSync(true);
    showToast(`${newPlayer.name} → ${toTeam.name} transferi kaydedildi.`);
    render();
    return;
  }

  if (form.id === 'human-teams-form') {
    const fd = new FormData(form);
    const chosen = [0, 1, 2, 3].map((i) => String(fd.get(`team_${i}`)));
    if (new Set(chosen).size !== 4) {
      showToast('4 farklı takım seçmelisin!', true);
      return;
    }
    const nicks = {};
    chosen.forEach((tid, idx) => {
      const nick = String(fd.get(`nick_${idx}`) || `Oyuncu ${idx + 1}`).trim();
      nicks[tid] = nick;
      const t = state.teams.find((x) => x.id === tid);
      if (t) t.manager = nick;
    });
    state.humanTeamIds = chosen;
    state.humanNicks = nicks;
    state.difficultyBias = Number(fd.get('difficultyBias') || 1.0);
    const pin = String(fd.get('adminPin') || '').trim();
    if (pin.length >= 2) state.adminPin = pin;

    ui.selectedTeamId = chosen[0];
    ui.adminTransferTeam = chosen[0];
    await persistAndSync(true);
    showToast('Takımlar ve ayarlar güncellendi.');
    render();
    return;
  }

  if (form.id === 'cloud-form') {
    const fd = new FormData(form);
    cloudCfg = {
      supabaseUrl: String(fd.get('supabaseUrl') || '').trim(),
      supabaseAnonKey: String(fd.get('supabaseAnonKey') || '').trim(),
      roomId: String(fd.get('roomId') || 'superlig-canli-main').trim(),
      geminiApiKey: String(fd.get('geminiApiKey') || '').trim(),
    };
    saveCloudConfig(cloudCfg);
    await initCloudSync();
    if (cloudCfg.supabaseUrl && cloudCfg.supabaseAnonKey) {
      await persistAndSync(true);
      showToast(cloudStatus.connected ? 'Bulut senkron bağlandı.' : 'Ayarlar kaydedildi.');
    } else {
      showToast('Ayarlar kaydedildi.');
    }
    render();
  }
});

// Boot
const isStandalone =
  window.matchMedia('(display-mode: standalone)').matches ||
  window.navigator.standalone === true;
if (!isStandalone && localStorage.getItem(A2HS_KEY) !== '1') {
  ui.modal = { type: 'a2hs' };
}
render();
initCloudSync();
