// Ziraat Türkiye Kupası — Süper Lig (18) + TFF 1. Lig (20) + TFF 2. Lig (8) Eleme & Son 32 Ağacı

export const CUP_ROUNDS = [
  { idx: 0, name: 'Eleme Turu', matchCount: 14 },
  { idx: 1, name: 'Son 32', matchCount: 16 },
  { idx: 2, name: 'Son 16', matchCount: 8 },
  { idx: 3, name: 'Çeyrek Final', matchCount: 4 },
  { idx: 4, name: 'Yarı Final', matchCount: 2 },
  { idx: 5, name: 'Final', matchCount: 1 },
];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function createInitialCup(superLigTeams, lowerLeagues) {
  const superLigIds = shuffle(superLigTeams.map((t) => t.id));
  const lig1Ids = (lowerLeagues?.lig1?.teams || []).map((t) => t.id);
  const lig2Pool = [
    ...(lowerLeagues?.lig2b?.teams || []).slice(0, 4),
    ...(lowerLeagues?.lig2k?.teams || []).slice(0, 4),
  ].map((t) => t.id);

  // 20 (1. Lig) + 8 (2. Lig) = 28 clubs -> 14 Preliminary matches -> 14 winners + 18 Süper Lig = 32!
  const prelimPool = shuffle([...lig1Ids, ...lig2Pool]).slice(0, 28);
  const matches = [];
  for (let i = 0; i < prelimPool.length; i += 2) {
    matches.push({
      id: `cup_r0_${i / 2 + 1}`,
      competition: 'cup',
      roundIdx: 0,
      roundName: 'Eleme Turu',
      homeId: prelimPool[i],
      awayId: prelimPool[i + 1],
      played: false,
      homeGoals: null,
      awayGoals: null,
      penalties: null,
      winnerId: null,
      simulatedBy: null,
      events: [],
      stats: null,
      motm: null,
    });
  }

  return {
    currentRoundIdx: 0,
    superLigSeedIds: superLigIds,
    championId: null,
    matches,
  };
}

export function generatePenaltyResult(homeId, awayId) {
  const homeWins = Math.random() < 0.52;
  const loserScore = 2 + Math.floor(Math.random() * 3);
  const winnerScore = loserScore + 1;
  return {
    homePen: homeWins ? winnerScore : loserScore,
    awayPen: homeWins ? loserScore : winnerScore,
    winnerId: homeWins ? homeId : awayId,
  };
}

export function advanceCupIfRoundComplete(cup, roundIdx) {
  const roundMatches = cup.matches.filter((m) => m.roundIdx === roundIdx);
  if (roundMatches.length === 0 || !roundMatches.every((m) => m.played)) {
    return false;
  }

  const winners = roundMatches.map((m) => m.winnerId).filter(Boolean);

  if (roundIdx === 5) {
    cup.championId = winners[0] || null;
    return true;
  }

  const nextRoundIdx = roundIdx + 1;
  const alreadyExists = cup.matches.some((m) => m.roundIdx === nextRoundIdx);
  if (alreadyExists) return false;

  const nextRound = CUP_ROUNDS[nextRoundIdx];
  let pool = [...winners];
  if (roundIdx === 0 && Array.isArray(cup.superLigSeedIds)) {
    pool = [...pool, ...cup.superLigSeedIds];
  }
  pool = shuffle(pool);

  for (let i = 0; i < pool.length; i += 2) {
    const homeId = pool[i];
    const awayId = pool[i + 1];
    if (!homeId || !awayId) continue;
    cup.matches.push({
      id: `cup_r${nextRoundIdx}_${i / 2 + 1}`,
      competition: 'cup',
      roundIdx: nextRoundIdx,
      roundName: nextRound.name,
      homeId,
      awayId,
      played: false,
      homeGoals: null,
      awayGoals: null,
      penalties: null,
      winnerId: null,
      simulatedBy: null,
      events: [],
      stats: null,
      motm: null,
    });
  }

  cup.currentRoundIdx = nextRoundIdx;
  return true;
}
