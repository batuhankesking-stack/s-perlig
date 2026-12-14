// Akıllı AI Maç Simülasyon Motoru (Kadro + Gidişat + Ev/Deplasman + Otorite + Sürpriz Faktörü)

export function calcTeamRatings(team) {
  const players = team.players || [];
  if (players.length === 0) {
    return { ovr: 70, att: 70, mid: 70, def: 70, gk: 70 };
  }

  const avgTop = (pos, count, fallback) => {
    const list = players
      .filter((p) => p.pos === pos)
      .sort((a, b) => b.ovr - a.ovr)
      .slice(0, count);
    if (list.length === 0) return fallback;
    return Math.round(list.reduce((s, x) => s + x.ovr, 0) / list.length);
  };

  const top11 = [...players].sort((a, b) => b.ovr - a.ovr).slice(0, 11);
  const ovr = Math.round(top11.reduce((s, x) => s + x.ovr, 0) / top11.length);
  const gk = avgTop('KL', 1, ovr - 1);
  const def = avgTop('DF', 4, ovr - 1);
  const mid = avgTop('OS', 4, ovr);
  const att = avgTop('FV', 3, ovr);

  return { ovr, att, mid, def, gk };
}

function formScore(formArr = []) {
  if (!formArr.length) return 0;
  return formArr.reduce((acc, res) => {
    if (res === 'W') return acc + 0.55;
    if (res === 'L') return acc - 0.55;
    return acc;
  }, 0);
}

function samplePoisson(lambda) {
  const L = Math.exp(-Math.max(0.12, Math.min(4.2, lambda)));
  let k = 0;
  let p = 1;
  do {
    k++;
    p *= Math.random();
  } while (p > L && k < 9);
  return k - 1;
}

function pickWeightedPlayer(players, weightsByPos) {
  if (!players.length) return null;
  const weighted = players.map((pl) => {
    const posW = weightsByPos[pl.pos] || 1;
    const ovrBoost = Math.pow(Math.max(1, pl.ovr - 64), 1.35);
    return { pl, w: posW * ovrBoost };
  });
  const total = weighted.reduce((s, x) => s + x.w, 0);
  let r = Math.random() * total;
  for (const item of weighted) {
    r -= item.w;
    if (r <= 0) return item.pl;
  }
  return weighted[0].pl;
}

export function simulateMatch(homeTeam, awayTeam, standingsMap, difficultyBias = 1.0) {
  const hRat = calcTeamRatings(homeTeam);
  const aRat = calcTeamRatings(awayTeam);

  const hStanding = standingsMap[homeTeam.id];
  const aStanding = standingsMap[awayTeam.id];

  const hForm = formScore(hStanding?.form);
  const aForm = formScore(aStanding?.form);

  const hAuth = ((homeTeam.authority ?? 75) - 75) * 0.14;
  const aAuth = ((awayTeam.authority ?? 75) - 75) * 0.14;

  // Home field advantage + tactical variance ("her zaman güçlü kazanmaz")
  const homeAdvantage = 3.1;
  const hChaos = (Math.random() - 0.5) * 6.5 * difficultyBias;
  const aChaos = (Math.random() - 0.5) * 6.5 * difficultyBias;

  // Underdog grit boost when rating gap >= 5
  const rawDiff = hRat.ovr - aRat.ovr;
  const hUnderdogGrit = rawDiff <= -5 ? Math.random() * 2.8 : 0;
  const aUnderdogGrit = rawDiff >= 5 ? Math.random() * 2.6 : 0;

  const hEffective = hRat.ovr + homeAdvantage + hForm + hAuth + hChaos + hUnderdogGrit;
  const aEffective = aRat.ovr + aForm + aAuth + aChaos + aUnderdogGrit;

  // Expected goals (xG) influenced by Attack vs Opponent Defense+GK
  const hAttackEdge = (hRat.att * 0.65 + hRat.mid * 0.35 - (aRat.def * 0.65 + aRat.gk * 0.35)) * 0.045;
  const aAttackEdge = (aRat.att * 0.65 + aRat.mid * 0.35 - (hRat.def * 0.65 + hRat.gk * 0.35)) * 0.045;

  const overallEdge = (hEffective - aEffective) * 0.055;

  let hLambda = Math.max(0.32, Math.min(3.4, 1.32 + overallEdge + hAttackEdge));
  let aLambda = Math.max(0.28, Math.min(3.2, 1.12 - overallEdge + aAttackEdge));

  // Occasional red card simulation (affects match flow)
  const events = [];
  let hRed = Math.random() < 0.075;
  let aRed = Math.random() < 0.085;
  if (hRed) {
    const redMin = 22 + Math.floor(Math.random() * 62);
    const offender = pickWeightedPlayer(homeTeam.players, { KL: 0.1, DF: 3.5, OS: 2.5, FV: 1.0 });
    if (offender) {
      events.push({ type: 'red', minute: redMin, teamId: homeTeam.id, playerId: offender.id, playerName: offender.name });
      aLambda += 0.42;
      hLambda *= 0.78;
    }
  }
  if (aRed) {
    const redMin = 22 + Math.floor(Math.random() * 62);
    const offender = pickWeightedPlayer(awayTeam.players, { KL: 0.1, DF: 3.5, OS: 2.5, FV: 1.0 });
    if (offender) {
      events.push({ type: 'red', minute: redMin, teamId: awayTeam.id, playerId: offender.id, playerName: offender.name });
      hLambda += 0.42;
      aLambda *= 0.78;
    }
  }

  const homeGoals = samplePoisson(hLambda);
  const awayGoals = samplePoisson(aLambda);

  const generateGoals = (count, team) => {
    const goalList = [];
    for (let i = 0; i < count; i++) {
      const minute = 2 + Math.floor(Math.random() * 91);
      const scorer = pickWeightedPlayer(team.players, { KL: 0.01, DF: 0.9, OS: 2.6, FV: 5.5 });
      const candidates = team.players.filter((x) => x.id !== scorer?.id);
      const assister =
        Math.random() < 0.74 && candidates.length
          ? pickWeightedPlayer(candidates, { KL: 0.05, DF: 1.4, OS: 4.5, FV: 2.5 })
          : null;
      const isPenalty = Math.random() < 0.13;
      if (scorer) {
        goalList.push({
          type: 'goal',
          minute,
          teamId: team.id,
          playerId: scorer.id,
          playerName: scorer.name,
          assistId: isPenalty ? null : assister?.id || null,
          assistName: isPenalty ? null : assister?.name || null,
          isPenalty,
        });
      }
    }
    return goalList;
  };

  events.push(...generateGoals(homeGoals, homeTeam));
  events.push(...generateGoals(awayGoals, awayTeam));

  // Yellow cards (1-3 per side)
  const addYellows = (team, cnt) => {
    for (let i = 0; i < cnt; i++) {
      const pl = pickWeightedPlayer(team.players, { KL: 0.2, DF: 3.4, OS: 3.0, FV: 1.4 });
      if (pl) {
        events.push({
          type: 'yellow',
          minute: 10 + Math.floor(Math.random() * 82),
          teamId: team.id,
          playerId: pl.id,
          playerName: pl.name,
        });
      }
    }
  };
  addYellows(homeTeam, 1 + Math.floor(Math.random() * 3));
  addYellows(awayTeam, 1 + Math.floor(Math.random() * 3));

  events.sort((a, b) => a.minute - b.minute);

  // Match Stats
  const midDiff = hRat.mid - aRat.mid + (homeAdvantage * 0.8) + (Math.random() - 0.5) * 8;
  const homePoss = Math.max(32, Math.min(68, Math.round(50 + midDiff * 1.4)));
  const awayPoss = 100 - homePoss;
  const homeShots = Math.max(homeGoals + 2, Math.round(hLambda * 6.5 + Math.random() * 5));
  const awayShots = Math.max(awayGoals + 2, Math.round(aLambda * 6.5 + Math.random() * 5));
  const homeSot = Math.max(homeGoals, Math.min(homeShots, Math.round(homeShots * 0.42 + homeGoals * 0.4)));
  const awaySot = Math.max(awayGoals, Math.min(awayShots, Math.round(awayShots * 0.42 + awayGoals * 0.4)));

  // Pick MOTM
  const winTeam = homeGoals > awayGoals ? homeTeam : awayGoals > homeGoals ? awayTeam : homeTeam;
  const winGoals = events.filter((e) => e.type === 'goal' && e.teamId === winTeam.id);
  const motm =
    winGoals.length > 0
      ? winGoals[0].playerName
      : pickWeightedPlayer(winTeam.players, { KL: 1.5, DF: 1.5, OS: 3.0, FV: 2.0 })?.name || winTeam.name;

  return {
    homeGoals,
    awayGoals,
    simulatedBy: 'ai',
    events,
    stats: {
      homePoss,
      awayPoss,
      homeShots,
      awayShots,
      homeSot,
      awaySot,
      homeXg: Number(Math.max(homeGoals * 0.45, hLambda + (Math.random() - 0.4) * 0.45).toFixed(2)),
      awayXg: Number(Math.max(awayGoals * 0.45, aLambda + (Math.random() - 0.4) * 0.45).toFixed(2)),
    },
    motm,
    upset:
      (homeGoals > awayGoals && aRat.ovr - hRat.ovr >= 4) ||
      (awayGoals > homeGoals && hRat.ovr - aRat.ovr >= 4),
  };
}

export function applyMatchStatsAndAuthority(teams, match) {
  const home = teams.find((t) => t.id === match.homeId);
  const away = teams.find((t) => t.id === match.awayId);
  if (!home || !away) return;

  const playerMap = {};
  [...home.players, ...away.players].forEach((pl) => {
    playerMap[pl.id] = pl;
  });

  for (const ev of match.events || []) {
    if (ev.type === 'goal') {
      if (ev.playerId && playerMap[ev.playerId]) playerMap[ev.playerId].goals += 1;
      if (ev.assistId && playerMap[ev.assistId]) playerMap[ev.assistId].assists += 1;
    } else if (ev.type === 'yellow') {
      if (ev.playerId && playerMap[ev.playerId]) playerMap[ev.playerId].yellowCards += 1;
    } else if (ev.type === 'red') {
      if (ev.playerId && playerMap[ev.playerId]) playerMap[ev.playerId].redCards += 1;
    }
  }

  // Update manager authority/morale
  const hOvr = calcTeamRatings(home).ovr;
  const aOvr = calcTeamRatings(away).ovr;
  const clampAuth = (v) => Math.max(52, Math.min(98, Math.round(v)));

  if (match.homeGoals > match.awayGoals) {
    const bonus = aOvr - hOvr >= 4 ? 4 : 2;
    home.authority = clampAuth((home.authority ?? 75) + bonus);
    away.authority = clampAuth((away.authority ?? 75) - (hOvr - aOvr <= -4 ? 4 : 2));
  } else if (match.awayGoals > match.homeGoals) {
    const bonus = hOvr - aOvr >= 4 ? 5 : 2;
    away.authority = clampAuth((away.authority ?? 75) + bonus);
    home.authority = clampAuth((home.authority ?? 75) - (aOvr - hOvr <= -4 ? 4 : 2));
  } else {
    if (hOvr - aOvr <= -5) home.authority = clampAuth((home.authority ?? 75) + 1);
    if (aOvr - hOvr <= -5) away.authority = clampAuth((away.authority ?? 75) + 1);
  }
}
