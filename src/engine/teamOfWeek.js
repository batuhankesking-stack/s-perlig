// Haftanın 11'i (FC 27 Tarzı 4-3-3 Saha Dizilişi)

export function computeTeamOfWeek(weekMatches, teamsMap, weekNum) {
  const played = (weekMatches || []).filter((m) => m.played);
  if (played.length === 0) return null;

  const candidates = [];

  for (const m of played) {
    const home = teamsMap[m.homeId];
    const away = teamsMap[m.awayId];
    if (!home || !away) continue;

    const events = m.events || [];
    const sides = [
      { team: home, gf: m.homeGoals, ga: m.awayGoals },
      { team: away, gf: m.awayGoals, ga: m.homeGoals },
    ];

    for (const side of sides) {
      const won = side.gf > side.ga;
      const draw = side.gf === side.ga;
      const cleanSheet = side.ga === 0;

      // Pick top 11 active-like players per club by OVR as match participants
      const matchSquad = [...side.team.players]
        .sort((a, b) => b.ovr - a.ovr)
        .slice(0, 12);

      for (const pl of matchSquad) {
        const goals = events.filter((e) => e.type === 'goal' && e.playerId === pl.id).length;
        const assists = events.filter((e) => e.type === 'goal' && e.assistId === pl.id).length;
        const yellows = events.filter((e) => e.type === 'yellow' && e.playerId === pl.id).length;
        const reds = events.filter((e) => e.type === 'red' && e.playerId === pl.id).length;
        const isMotm = m.motm === pl.name;

        let pts = (pl.ovr - 70) * 0.25;
        pts += goals * 9.5;
        pts += assists * 5.5;
        pts += won ? 3.2 : draw ? 1.0 : -1.0;
        if (cleanSheet && (pl.pos === 'KL' || pl.pos === 'DF')) {
          pts += pl.pos === 'KL' ? 7.5 : 5.5;
        }
        if (isMotm) pts += 6.0;
        pts -= yellows * 1.5;
        pts -= reds * 7.0;
        pts += Math.random() * 0.8;

        const statTags = [];
        if (goals > 0) statTags.push(`${goals}G`);
        if (assists > 0) statTags.push(`${assists}A`);
        if (statTags.length === 0 && cleanSheet && (pl.pos === 'KL' || pl.pos === 'DF')) {
          statTags.push('Gol Yemedi');
        }
        if (statTags.length === 0 && isMotm) statTags.push('Yıldız');

        candidates.push({
          id: pl.id,
          name: pl.name,
          shortName: pl.name.split(' ').slice(-1)[0],
          pos: pl.pos,
          teamId: side.team.id,
          teamName: side.team.name,
          logo: side.team.logo,
          pts,
          statTag: statTags.join(' '),
        });
      }
    }
  }

  const pickByPos = (pos, count) => {
    const usedTeams = {};
    const list = candidates
      .filter((c) => c.pos === pos)
      .sort((a, b) => b.pts - a.pts);

    const chosen = [];
    for (const item of list) {
      if (chosen.length >= count) break;
      // Soft cap max 2 players from the same club per line for realism
      if ((usedTeams[item.teamId] || 0) >= 2) continue;
      usedTeams[item.teamId] = (usedTeams[item.teamId] || 0) + 1;
      chosen.push(item);
    }
    return chosen;
  };

  const gk = pickByPos('KL', 1);
  const def = pickByPos('DF', 4);
  const mid = pickByPos('OS', 3);
  const fwd = pickByPos('FV', 3);

  if (!gk.length || def.length < 4 || mid.length < 3 || fwd.length < 3) {
    return null;
  }

  return {
    week: weekNum,
    gk,
    def,
    mid,
    fwd,
  };
}
