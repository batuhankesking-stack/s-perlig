// 18 Takımlı Trendyol Süper Lig 34 Haftalık Çift Devreli Fikstür & Puan Durumu

export function generateSchedule(teams) {
  const ids = teams.map((t) => t.id);
  // Shuffle deterministically-ish on new league creation for fresh fixture order
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }

  const n = ids.length; // 18
  const half = n / 2; // 9 matches per week
  const rounds = n - 1; // 17 weeks first half
  const arr = [...ids];
  const firstHalf = [];

  for (let r = 0; r < rounds; r++) {
    const weekMatches = [];
    for (let i = 0; i < half; i++) {
      const t1 = arr[i];
      const t2 = arr[n - 1 - i];
      const swap = (r + i) % 2 === 1;
      const homeId = swap ? t2 : t1;
      const awayId = swap ? t1 : t2;
      weekMatches.push({
        id: `w${r + 1}_${homeId}_${awayId}`,
        week: r + 1,
        homeId,
        awayId,
        played: false,
        homeGoals: null,
        awayGoals: null,
        simulatedBy: null, // 'manual' | 'ai'
        events: [],
        stats: null,
        motm: null,
      });
    }
    firstHalf.push(...weekMatches);
    // Berger rotation keeping index 0 fixed
    const last = arr.pop();
    arr.splice(1, 0, last);
  }

  const secondHalf = firstHalf.map((m) => ({
    id: `w${m.week + rounds}_${m.awayId}_${m.homeId}`,
    week: m.week + rounds,
    homeId: m.awayId,
    awayId: m.homeId,
    played: false,
    homeGoals: null,
    awayGoals: null,
    simulatedBy: null,
    events: [],
    stats: null,
    motm: null,
  }));

  return [...firstHalf, ...secondHalf];
}

export function computeStandings(teams, matches) {
  const table = {};
  teams.forEach((t) => {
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
      form: [], // last 5: 'W' | 'D' | 'L'
    };
  });

  const playedMatches = matches
    .filter((m) => m.played)
    .sort((a, b) => a.week - b.week);

  for (const m of playedMatches) {
    const h = table[m.homeId];
    const a = table[m.awayId];
    if (!h || !a) continue;

    h.played += 1;
    a.played += 1;
    h.gf += m.homeGoals;
    h.ga += m.awayGoals;
    a.gf += m.awayGoals;
    a.ga += m.homeGoals;

    if (m.homeGoals > m.awayGoals) {
      h.won += 1;
      h.pts += 3;
      a.lost += 1;
      h.form.push('W');
      a.form.push('L');
    } else if (m.homeGoals < m.awayGoals) {
      a.won += 1;
      a.pts += 3;
      h.lost += 1;
      h.form.push('L');
      a.form.push('W');
    } else {
      h.drawn += 1;
      a.drawn += 1;
      h.pts += 1;
      a.pts += 1;
      h.form.push('D');
      a.form.push('D');
    }
  }

  const list = Object.values(table).map((row) => ({
    ...row,
    gd: row.gf - row.ga,
    form: row.form.slice(-5),
  }));

  list.sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    if (b.gd !== a.gd) return b.gd - a.gd;
    if (b.gf !== a.gf) return b.gf - a.gf;
    return a.team.name.localeCompare(b.team.name, 'tr');
  });

  list.forEach((row, idx) => {
    row.rank = idx + 1;
  });

  return list;
}
