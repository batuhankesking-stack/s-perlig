import { ICONS } from './icons.js?v=5';
import { SUPABASE_SETUP_SQL } from '../engine/storage.js?v=5';
import { CUP_ROUNDS } from '../engine/cup.js?v=5';
import { computeLowerStandings } from '../engine/lowerEngine.js?v=5';

export function esc(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function teamLogo(team, cls = 'club-logo') {
  if (!team) return '';
  if (team.logo) {
    return `<img src="${esc(team.logo)}" alt="${esc(team.shortName)}" class="${cls}" loading="lazy" />`;
  }
  const c1 = team.colors?.[0] || '#1e293b';
  const c2 = team.colors?.[1] || '#94a3b8';
  const label = (team.shortName || team.name?.slice(0, 3) || 'FC').slice(0, 4);
  const size = cls.includes('lg') ? 40 : cls.includes('md') ? 30 : 24;
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 32 32" class="${cls}" aria-label="${esc(team.name)}">
      <path d="M16 2 L28 6 V15 C28 22.5 22.5 27.5 16 30 C9.5 27.5 4 22.5 4 15 V6 Z" fill="${esc(c1)}" stroke="${esc(c2)}" stroke-width="1.8"/>
      <text x="16" y="19" text-anchor="middle" fill="#ffffff" font-family="Outfit, sans-serif" font-weight="800" font-size="${label.length >= 4 ? 7.5 : 9}">${esc(label)}</text>
    </svg>
  `;
}

export function renderHeader(state, adminUnlocked) {
  return `
    <header class="top-header">
      <div class="brand">
        <div class="brand-badge">SL</div>
        <div class="brand-text">
          <div class="brand-title">Trendyol Süper Lig</div>
          <div class="brand-sub">Sezon ${state.season} • ${state.currentWeek}. Hafta</div>
        </div>
      </div>
      <div class="header-actions">
        <button class="icon-btn ${adminUnlocked ? 'admin-active' : ''}" data-action="toggle-admin-auth" title="${adminUnlocked ? 'Yönetim Açık' : 'Yönetici Girişi'}">
          ${adminUnlocked ? ICONS.unlock : ICONS.lock}
        </button>
      </div>
    </header>
  `;
}

export function renderBottomNav(activeTab, adminUnlocked) {
  const tabs = [
    { id: 'news', label: 'Haberler', icon: ICONS.news },
    { id: 'matches', label: 'Maçlar', icon: ICONS.matches },
    { id: 'standings', label: 'Puan', icon: ICONS.standings },
    { id: 'squads', label: 'Kadrolar', icon: ICONS.squads },
  ];
  if (adminUnlocked) {
    tabs.push({ id: 'admin', label: 'Yönetim', icon: ICONS.admin, isAdmin: true });
  }
  return `
    <nav class="bottom-nav ${adminUnlocked ? 'has-admin' : ''}">
      ${tabs
        .map(
          (t) => `
        <button class="nav-item ${activeTab === t.id ? 'active' : ''} ${t.isAdmin ? 'admin-tab' : ''}" data-action="switch-tab" data-tab="${t.id}">
          <span class="nav-icon">${t.icon}</span>
          <span>${t.label}</span>
        </button>
      `
        )
        .join('')}
    </nav>
  `;
}

export function renderNewsScreen(state, teamsMap) {
  const newsItems = state.news || [];
  const totw = state.teamOfWeek;

  return `
    ${
      newsItems.length === 0
        ? `<div class="card empty-state">Bu hafta için henüz öne çıkan haber bulunmuyor.</div>`
        : newsItems.map((n) => renderNewsCard(n, teamsMap)).join('')
    }
    ${totw ? renderTeamOfWeekCard(totw) : ''}
  `;
}

function renderTeamOfWeekCard(totw) {
  const renderLine = (players) => `
    <div class="totw-row">
      ${players
        .map(
          (pl) => `
        <div class="totw-player">
          <div class="totw-avatar">
            <img src="${esc(pl.logo)}" alt="${esc(pl.teamName)}" />
          </div>
          <div class="totw-name">${esc(pl.shortName)}</div>
          ${pl.statTag ? `<div class="totw-stat">${esc(pl.statTag)}</div>` : ''}
        </div>
      `
        )
        .join('')}
    </div>
  `;

  return `
    <section class="totw-card">
      <div class="totw-head">
        <span class="totw-title">HAFTANIN 11'İ</span>
        <span class="totw-sub">${totw.week}. Hafta • 4-3-3</span>
      </div>
      <div class="totw-pitch">
        ${renderLine(totw.fwd)}
        ${renderLine(totw.mid)}
        ${renderLine(totw.def)}
        ${renderLine(totw.gk)}
      </div>
    </section>
  `;
}

function renderNewsCard(n, teamsMap) {
  if (n.type === 'transfer') {
    const toTeam = teamsMap[n.toTeamId];
    const fromTeam = n.fromTeamId ? teamsMap[n.fromTeamId] : null;
    const c1 = toTeam?.colors?.[0] || '#1e293b';
    const c2 = toTeam?.colors?.[1] || '#0f172a';
    return `
      <article class="news-card" data-action="open-news" data-id="${esc(n.id)}">
        <div class="news-banner" style="background: linear-gradient(135deg, ${esc(c1)}cc 0%, #0d121c 65%, ${esc(c2)}55 100%);">
          <div class="news-banner-top">
            <span class="news-tag ${esc(n.badgeType || 'breaking')}">${esc(n.badge)}</span>
            <span class="news-week-badge">${n.week}. Hafta</span>
          </div>
          <div class="news-visual-transfer">
            <div class="transfer-clubs">
              ${fromTeam ? teamLogo(fromTeam, 'club-logo-md') : ''}
              ${fromTeam ? `<span class="transfer-arrow">→</span>` : ''}
              ${teamLogo(toTeam, 'club-logo-lg')}
              <div>
                <div style="font-weight:700;font-size:14.5px;color:#fff;">${esc(n.playerName)}</div>
                <div style="font-size:11px;color:rgba(255,255,255,0.78);">${esc(n.playerPos)}${n.feeM > 0 ? ` • ${n.feeM}M €` : ''}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="news-body">
          <h3 class="news-headline">${esc(n.headline)}</h3>
          <p class="news-summary">${esc(n.summary)}</p>
          ${
            n.quote
              ? `<div class="news-quote">${esc(n.quote)}<span class="news-quote-author">${esc(n.quoteAuthor)}</span></div>`
              : ''
          }
        </div>
      </article>
    `;
  }

  const home = teamsMap[n.homeId];
  const away = teamsMap[n.awayId];
  const c1 = home?.colors?.[0] || '#1e293b';
  const c2 = away?.colors?.[0] || '#0f172a';
  const scoreDisplay = n.isPreview
    ? 'VS'
    : `${n.homeGoals} - ${n.awayGoals}`;

  const weekLabel = n.isCup ? String(n.week) : `${n.week}. Hafta`;

  return `
    <article class="news-card" data-action="open-news" data-id="${esc(n.id)}">
      <div class="news-banner" style="background: linear-gradient(125deg, ${esc(c1)}bb 0%, #0b0f17 50%, ${esc(c2)}bb 100%);">
        <div class="news-banner-top">
          <span class="news-tag ${esc(n.badgeType || 'normal')}">${esc(n.badge)}</span>
          <span class="news-week-badge">${esc(weekLabel)}</span>
        </div>
        <div class="news-visual-match">
          <div class="news-visual-team">
            ${teamLogo(home, 'club-logo-lg')}
            <span>${esc(home?.name || '')}</span>
          </div>
          <div class="news-score-pill">${scoreDisplay}</div>
          <div class="news-visual-team">
            ${teamLogo(away, 'club-logo-lg')}
            <span>${esc(away?.name || '')}</span>
          </div>
        </div>
      </div>
      <div class="news-body">
        <h3 class="news-headline">${esc(n.headline)}</h3>
        <p class="news-summary">${esc(n.summary)}</p>
        ${
          n.quote
            ? `<div class="news-quote">${esc(n.quote)}<span class="news-quote-author">${esc(n.quoteAuthor)}</span></div>`
            : ''
        }
        ${n.motm ? `<div class="news-footer"><span>Maçın Yıldızı: <strong>${esc(n.motm)}</strong></span><span>Maç Detayı →</span></div>` : ''}
      </div>
    </article>
  `;
}

export function renderMatchesScreen(state, teamsMap, ui, adminUnlocked) {
  const comp = ui.matchComp || 'league';
  const compSwitcher = `
    <div class="seg-tabs">
      <button class="seg-tab ${comp === 'league' ? 'active' : ''}" data-action="set-match-comp" data-val="league">Süper Lig</button>
      <button class="seg-tab ${comp === 'cup' ? 'active' : ''}" data-action="set-match-comp" data-val="cup">Ziraat Kupası</button>
    </div>
  `;

  if (comp === 'cup') {
    const cup = state.cup || { currentRoundIdx: 0, matches: [], championId: null };
    const roundIdx = ui.selectedCupRound ?? cup.currentRoundIdx ?? 0;
    const roundInfo = CUP_ROUNDS[roundIdx] || CUP_ROUNDS[0];
    const roundMatches = (cup.matches || []).filter((m) => m.roundIdx === roundIdx);
    const unplayedAiCount = roundMatches.filter((m) => {
      const isPvp = state.humanTeamIds.includes(m.homeId) && state.humanTeamIds.includes(m.awayId);
      return !m.played && !isPvp;
    }).length;
    const champion = cup.championId ? teamsMap[cup.championId] : null;

    return `
      ${compSwitcher}

      ${
        champion
          ? `<div class="cup-champion-banner">
              ${teamLogo(champion, 'club-logo-lg')}
              <div>
                <div style="font-size:10.5px;font-weight:800;color:var(--gold);letter-spacing:0.06em;">ZİRAAT TÜRKİYE KUPASI ŞAMPİYONU</div>
                <strong style="font-family:'Outfit',sans-serif;font-size:16px;">${esc(champion.name)}</strong>
              </div>
            </div>`
          : ''
      }

      <div class="week-bar">
        <button class="week-arrow" data-action="change-cup-round" data-dir="-1" ${roundIdx <= 0 ? 'disabled' : ''}>‹</button>
        <div class="week-label">
          <strong>${esc(roundInfo.name)}</strong>
          <span>${roundIdx === cup.currentRoundIdx ? 'Aktif Tur' : roundIdx < cup.currentRoundIdx ? 'Tamamlandı' : 'Sonraki Tur'}</span>
        </div>
        <button class="week-arrow" data-action="change-cup-round" data-dir="1" ${roundIdx >= 5 ? 'disabled' : ''}>›</button>
      </div>

      ${
        adminUnlocked && unplayedAiCount > 0
          ? `<button class="btn btn-primary btn-full" data-action="simulate-cup-round" data-round="${roundIdx}">Turu Oynat (${unplayedAiCount} Maç)</button>`
          : ''
      }

      ${
        roundMatches.length === 0
          ? `<div class="card empty-state">Bu tur eşleşmeleri önceki tur tamamlandığında otomatik çekilecek.</div>`
          : `<div class="match-list">
              ${roundMatches
                .map((m) => renderSingleMatchRow(m, state, teamsMap, adminUnlocked, true))
                .join('')}
            </div>`
      }
    `;
  }

  const week = ui.selectedWeek || state.currentWeek;
  const weekMatches = state.matches.filter((m) => m.week === week);

  const unplayedAiCount = weekMatches.filter((m) => {
    const isPvp = state.humanTeamIds.includes(m.homeId) && state.humanTeamIds.includes(m.awayId);
    return !m.played && !isPvp;
  }).length;

  return `
    ${compSwitcher}

    <div class="week-bar">
      <button class="week-arrow" data-action="change-week" data-dir="-1" ${week <= 1 ? 'disabled' : ''}>‹</button>
      <div class="week-label">
        <strong>${week}. Hafta</strong>
        <span>${week === state.currentWeek ? 'Güncel Hafta' : week < state.currentWeek ? 'Tamamlandı' : 'Fikstür'}</span>
      </div>
      <button class="week-arrow" data-action="change-week" data-dir="1" ${week >= 34 ? 'disabled' : ''}>›</button>
    </div>

    ${
      adminUnlocked && unplayedAiCount > 0
        ? `<button class="btn btn-primary btn-full" data-action="simulate-week" data-week="${week}">Haftanın Maçlarını Oynat (${unplayedAiCount} Maç)</button>`
        : ''
    }
    ${
      adminUnlocked
        ? `<button class="btn btn-gold btn-full" data-action="save-publish-all">Kaydet ve Herkeste Güncelle</button>`
        : ''
    }

    <div class="match-list">
      ${weekMatches
        .map((m) => renderSingleMatchRow(m, state, teamsMap, adminUnlocked, false))
        .join('')}
    </div>
  `;
}

function renderSingleMatchRow(m, state, teamsMap, adminUnlocked, isCup) {
  const home = teamsMap[m.homeId];
  const away = teamsMap[m.awayId];
  const isH = state.humanTeamIds.includes(m.homeId);
  const isA = state.humanTeamIds.includes(m.awayId);
  const isPvp = isH && isA;
  const hWin = m.played && (m.winnerId ? m.winnerId === home.id : m.homeGoals > m.awayGoals);
  const aWin = m.played && (m.winnerId ? m.winnerId === away.id : m.awayGoals > m.homeGoals);

  const scoreHtml = m.played
    ? `${m.homeGoals} - ${m.awayGoals}${m.penalties ? `<span style="font-size:9px;display:block;line-height:1;color:var(--gold);">${m.penalties.homePen}-${m.penalties.awayPen} P</span>` : ''}`
    : 'v';

  return `
    <div class="match-row" data-action="open-match" data-id="${esc(m.id)}">
      <div class="match-status-col">
        <span class="badge-status ${m.played ? 'ms' : ''}">${m.played ? (m.penalties ? 'PEN' : 'MS') : '—'}</span>
      </div>

      <div class="match-team home">
        <span class="match-team-name ${hWin ? 'winner' : ''}">${esc(home?.name)}</span>
        ${teamLogo(home, 'club-logo')}
      </div>

      <div class="match-score-box ${m.played ? '' : 'pending'}" style="${m.penalties ? 'height:auto;padding:3px 2px;flex-direction:column;' : ''}">
        ${scoreHtml}
      </div>

      <div class="match-team away">
        ${teamLogo(away, 'club-logo')}
        <span class="match-team-name ${aWin ? 'winner' : ''}">${esc(away?.name)}</span>
      </div>

      ${
        adminUnlocked && !m.played && isPvp
          ? `<div class="match-action-bar">
              <button class="btn btn-primary btn-sm" data-action="open-score-entry" data-id="${esc(m.id)}">Skor Gir</button>
            </div>`
          : adminUnlocked && !m.played && !isPvp
          ? `<div class="match-action-bar">
              <button class="btn btn-secondary btn-sm" data-action="open-score-entry" data-id="${esc(m.id)}">Skor Gir</button>
              <button class="btn btn-secondary btn-sm" data-action="${isCup ? 'sim-single-cup-match' : 'sim-single-match'}" data-id="${esc(m.id)}">Maçı Oynat</button>
            </div>`
          : ''
      }
    </div>
  `;
}

export function renderStandingsScreen(state, standings, ui) {
  const leagueKey = ui.standingsLeague || 'superlig';
  const sub = ui.standingsSub || 'table';

  const leaguePills = `
    <div class="chip-row">
      <button class="chip ${leagueKey === 'superlig' ? 'active' : ''}" data-action="set-standings-league" data-val="superlig">Süper Lig</button>
      <button class="chip ${leagueKey === 'lig1' ? 'active' : ''}" data-action="set-standings-league" data-val="lig1">1. Lig</button>
      <button class="chip ${leagueKey === 'lig2b' ? 'active' : ''}" data-action="set-standings-league" data-val="lig2b">2. Lig Beyaz</button>
      <button class="chip ${leagueKey === 'lig2k' ? 'active' : ''}" data-action="set-standings-league" data-val="lig2k">2. Lig Kırmızı</button>
    </div>
  `;

  if (leagueKey !== 'superlig') {
    const lower = state.lowerLeagues?.[leagueKey];
    const rows = computeLowerStandings(lower);
    const isLig1 = leagueKey === 'lig1';

    return `
      ${leaguePills}
      <div class="standings-wrap">
        <table class="standings-table">
          <thead>
            <tr>
              <th>#</th>
              <th class="col-team">Takım</th>
              <th>O</th>
              <th>G</th>
              <th>B</th>
              <th>M</th>
              <th>AV</th>
              <th>P</th>
              <th>Form</th>
            </tr>
          </thead>
          <tbody>
            ${rows
              .map((r) => {
                const zoneClass = isLig1
                  ? r.rank <= 2
                    ? 'zone-cl'
                    : r.rank <= 7
                    ? 'zone-el'
                    : r.rank >= 17
                    ? 'zone-rel'
                    : ''
                  : r.rank === 1
                  ? 'zone-cl'
                  : r.rank <= 5
                  ? 'zone-el'
                  : '';
                return `
                  <tr>
                    <td class="rank-cell">
                      ${zoneClass ? `<span class="rank-bar ${zoneClass}"></span>` : ''}
                      ${r.rank}
                    </td>
                    <td>
                      <div class="team-cell">
                        ${teamLogo(r.team, 'club-logo')}
                        <span class="team-cell-name">${esc(r.team.name)}</span>
                      </div>
                    </td>
                    <td>${r.played}</td>
                    <td>${r.won}</td>
                    <td>${r.drawn}</td>
                    <td>${r.lost}</td>
                    <td>${r.gd > 0 ? `+${r.gd}` : r.gd}</td>
                    <td class="pts-cell">${r.pts}</td>
                    <td>
                      <div class="form-dots">
                        ${r.form.map((f) => `<span class="fdot ${f}"></span>`).join('')}
                      </div>
                    </td>
                  </tr>
                `;
              })
              .join('')}
          </tbody>
        </table>
        <div class="legend-row">
          <div class="legend-item"><span class="legend-swatch zone-cl"></span> ${isLig1 ? 'Süper Lig' : '1. Lig'}</div>
          <div class="legend-item"><span class="legend-swatch zone-el"></span> Play-Off</div>
          ${isLig1 ? `<div class="legend-item"><span class="legend-swatch zone-rel"></span> Küme Düşme</div>` : ''}
        </div>
      </div>
    `;
  }

  const allPlayers = state.teams.flatMap((t) =>
    t.players.map((pl) => ({ ...pl, team: t }))
  );

  const renderTable = () => `
    <div class="standings-wrap">
      <table class="standings-table">
        <thead>
          <tr>
            <th>#</th>
            <th class="col-team">Takım</th>
            <th>O</th>
            <th>G</th>
            <th>B</th>
            <th>M</th>
            <th>AV</th>
            <th>P</th>
            <th>Form</th>
          </tr>
        </thead>
        <tbody>
          ${standings
            .map((r) => {
              const zoneClass =
                r.rank <= 2 ? 'zone-cl' : r.rank <= 4 ? 'zone-el' : r.rank >= 16 ? 'zone-rel' : '';
              return `
                <tr data-action="jump-team" data-team="${esc(r.teamId)}">
                  <td class="rank-cell">
                    ${zoneClass ? `<span class="rank-bar ${zoneClass}"></span>` : ''}
                    ${r.rank}
                  </td>
                  <td>
                    <div class="team-cell">
                      ${teamLogo(r.team, 'club-logo')}
                      <span class="team-cell-name">${esc(r.team.name)}</span>
                    </div>
                  </td>
                  <td>${r.played}</td>
                  <td>${r.won}</td>
                  <td>${r.drawn}</td>
                  <td>${r.lost}</td>
                  <td>${r.gd > 0 ? `+${r.gd}` : r.gd}</td>
                  <td class="pts-cell">${r.pts}</td>
                  <td>
                    <div class="form-dots">
                      ${r.form.map((f) => `<span class="fdot ${f}"></span>`).join('')}
                    </div>
                  </td>
                </tr>
              `;
            })
            .join('')}
        </tbody>
      </table>
      <div class="legend-row">
        <div class="legend-item"><span class="legend-swatch zone-cl"></span> Şampiyonlar Ligi</div>
        <div class="legend-item"><span class="legend-swatch zone-el"></span> Avrupa</div>
        <div class="legend-item"><span class="legend-swatch zone-rel"></span> Küme Düşme</div>
      </div>
    </div>
  `;

  const renderTopScorers = () => {
    const top = [...allPlayers]
      .filter((p) => p.goals > 0)
      .sort((a, b) => b.goals - a.goals || b.ovr - a.ovr)
      .slice(0, 5);

    if (top.length === 0) {
      return `<div class="card empty-state">Henüz gol krallığı verisi oluşmadı. Maçlar oynandıkça ilk 5 burada listelenecek.</div>`;
    }
    return `
      <div class="card" style="padding:0;overflow:hidden;">
        ${top
          .map(
            (pl, i) => `
          <div class="leader-row">
            <div class="leader-left">
              <span class="leader-rank ${i === 0 ? 'top1' : ''}">${i + 1}</span>
              ${teamLogo(pl.team, 'club-logo')}
              <div>
                <div style="font-weight:700;font-size:13px;">${esc(pl.name)}</div>
                <div style="font-size:11px;color:var(--text-muted);">${esc(pl.team.name)} • ${esc(pl.pos)}</div>
              </div>
            </div>
            <div class="leader-val">${pl.goals} Gol</div>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  };

  return `
    ${leaguePills}

    <div class="seg-tabs">
      <button class="seg-tab ${sub === 'table' ? 'active' : ''}" data-action="set-standings-sub" data-val="table">Puan Durumu</button>
      <button class="seg-tab ${sub === 'goals' ? 'active' : ''}" data-action="set-standings-sub" data-val="goals">Gol Krallığı</button>
    </div>

    ${sub === 'table' ? renderTable() : renderTopScorers()}
  `;
}

export function renderSquadsScreen(state, teamsMap, ui) {
  const selectedId = ui.selectedTeamId || state.humanTeamIds[0] || state.teams[0].id;
  const team = teamsMap[selectedId] || state.teams[0];
  const isHuman = state.humanTeamIds.includes(team.id);
  const posOrder = { KL: 1, DF: 2, OS: 3, FV: 4 };
  const sortedPlayers = [...team.players].sort(
    (a, b) => (posOrder[a.pos] || 9) - (posOrder[b.pos] || 9) || b.ovr - a.ovr
  );

  return `
    <div class="chip-row">
      ${state.teams
        .map((t) => `<button class="chip ${t.id === team.id ? 'active' : ''}" data-action="select-team" data-team="${esc(t.id)}">${esc(t.name)}</button>`)
        .join('')}
    </div>

    <div class="club-header-card" style="background: linear-gradient(135deg, ${esc(team.colors[0])}48 0%, #121824 75%);">
      ${teamLogo(team, 'club-logo-lg')}
      <div style="flex:1;min-width:0;">
        <h3 style="font-size:17px;">${esc(team.name)}</h3>
        <div class="small-note">TD: ${esc(isHuman ? state.humanNicks[team.id] : team.manager)} • ${esc(team.stadium)}</div>
      </div>
    </div>

    <div class="card" style="padding:0;overflow:hidden;">
      ${sortedPlayers
        .map(
          (pl) => `
        <div class="player-row">
          <span class="pos-tag pos-${pl.pos}">${pl.pos}</span>
          <div style="min-width:0;">
            <div style="font-weight:600;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(pl.name)}</div>
            <div style="font-size:10.5px;color:var(--text-muted);">${pl.age} yaş</div>
          </div>
          <span style="font-size:11.5px;font-weight:600;color:var(--text-muted);text-align:right;">${pl.goals > 0 ? `${pl.goals} Gol` : '—'}</span>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

export function renderAdminScreen(state, cloudCfg, teamsMap, ui) {
  const sub = ui.adminSub || 'transfer';
  const targetTeamId = ui.adminTransferTeam || state.humanTeamIds[0] || state.teams[0].id;
  const sourceTeamId = ui.adminSourceTeam || 'custom';

  const sourcePlayers =
    sourceTeamId === 'free'
      ? state.freeAgents
      : sourceTeamId !== 'custom'
      ? teamsMap[sourceTeamId]?.players || []
      : [];

  return `
    <div class="card" style="border-color:rgba(245,158,11,0.35);background:linear-gradient(135deg,rgba(245,158,11,0.08),var(--bg-card));">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
        <div>
          <strong style="color:var(--gold);font-family:'Outfit',sans-serif;">Yönetim Paneli</strong>
          <div class="small-note">Değişiklik yaptıktan sonra alttaki butona basarak herkesi güncelle</div>
        </div>
        <button class="btn btn-danger btn-sm" data-action="lock-admin">Kilitle</button>
      </div>
      <button class="btn btn-primary btn-full" data-action="save-publish-all">Kaydet ve Herkeste Güncelle</button>
    </div>

    <div class="seg-tabs cols-3">
      <button class="seg-tab ${sub === 'transfer' ? 'active' : ''}" data-action="set-admin-sub" data-val="transfer">Transfer</button>
      <button class="seg-tab ${sub === 'teams' ? 'active' : ''}" data-action="set-admin-sub" data-val="teams">4 Takım & Lig</button>
      <button class="seg-tab ${sub === 'cloud' ? 'active' : ''}" data-action="set-admin-sub" data-val="cloud">Telefon Senkronu</button>
    </div>

    ${
      sub === 'transfer'
        ? `
      <div class="card">
        <div class="section-head">
          <div class="section-title">Transfer Ekle</div>
        </div>
        <form id="transfer-form">
          <div class="field">
            <label>Hedef Kulüp</label>
            <select class="select" name="toTeamId" id="tr-to-team">
              ${state.teams
                .map(
                  (t) =>
                    `<option value="${esc(t.id)}" ${t.id === targetTeamId ? 'selected' : ''}>${esc(t.name)}</option>`
                )
                .join('')}
            </select>
          </div>

          <div class="field">
            <label>Kaynak</label>
            <select class="select" name="sourceType" id="tr-source-type">
              <option value="custom" ${sourceTeamId === 'custom' ? 'selected' : ''}>Yeni Oyuncu Ekle</option>
              <option value="free" ${sourceTeamId === 'free' ? 'selected' : ''}>Serbest / Dış Lig Havuzu</option>
              ${state.teams
                .filter((t) => t.id !== targetTeamId)
                .map((t) => `<option value="${esc(t.id)}" ${sourceTeamId === t.id ? 'selected' : ''}>${esc(t.name)} Kadrosundan</option>`)
                .join('')}
            </select>
          </div>

          ${
            sourceTeamId === 'custom'
              ? `
            <div class="field">
              <label>Oyuncu Adı</label>
              <input class="input" name="playerName" placeholder="Örn: Talisca" required />
            </div>
            <div class="grid-2">
              <div class="field">
                <label>Mevki</label>
                <select class="select" name="pos">
                  <option value="FV">FV (Forvet)</option>
                  <option value="OS" selected>OS (Orta Saha)</option>
                  <option value="DF">DF (Defans)</option>
                  <option value="KL">KL (Kaleci)</option>
                </select>
              </div>
              <div class="field">
                <label>Gizli Güç (AI için)</label>
                <input class="input" type="number" name="ovr" min="60" max="99" value="78" required />
              </div>
            </div>
            <div class="grid-2">
              <div class="field">
                <label>Yaş</label>
                <input class="input" type="number" name="age" min="16" max="42" value="25" />
              </div>
              <div class="field">
                <label>Bonservis (M €)</label>
                <input class="input" type="number" step="0.5" min="0" name="feeM" value="5.0" />
              </div>
            </div>
          `
              : `
            <div class="field">
              <label>Oyuncu Seç</label>
              <select class="select" name="existingPlayerId" required>
                ${sourcePlayers
                  .map(
                    (pl) =>
                      `<option value="${esc(pl.id)}">${esc(pl.name)} (${pl.pos})</option>`
                  )
                  .join('')}
              </select>
            </div>
            <div class="field">
              <label>Bonservis (M €)</label>
              <input class="input" type="number" step="0.5" min="0" name="feeM" value="5.0" />
            </div>
          `
          }

          <label style="display:flex;align-items:center;gap:8px;font-size:12.5px;margin-bottom:12px;cursor:pointer;">
            <input type="checkbox" name="forceHeadline" checked />
            <span>Haberlerde manşet olarak yayınla</span>
          </label>

          <button type="submit" class="btn btn-gold btn-full">Transferi Kaydet</button>
        </form>
      </div>

      <div class="card">
        <div class="section-head">
          <div class="section-title">Diğer Kulüpler Transfer Pazarı</div>
        </div>
        <p class="small-note" style="margin:0 0 10px;">Devre arasında (18-21. haftalar) diğer 14 takım dünya pazarından veya kendi aralarından transfer yapar. 4 oyuncu kulübüne asla dokunulmaz.</p>
        <button class="btn btn-secondary btn-full" data-action="run-ai-transfers">Diğer Kulüpler Transfer Yapsın</button>
      </div>
    `
        : sub === 'teams'
        ? renderAdminTeamsTab(state)
        : renderAdminCloudTab(cloudCfg)
    }
  `;
}

function renderAdminTeamsTab(state) {
  return `
    <div class="card">
      <div class="section-head">
        <div class="section-title">4 Oyuncu Takımı & Şifre</div>
      </div>
      <form id="human-teams-form">
        ${[0, 1, 2, 3]
          .map((idx) => {
            const curId = state.humanTeamIds[idx];
            const curNick = state.humanNicks[curId] || `Oyuncu ${idx + 1}`;
            return `
              <div class="grid-2" style="margin-bottom:8px;">
                <div class="field" style="margin:0;">
                  <label>${idx + 1}. Takım</label>
                  <select class="select" name="team_${idx}">
                    ${state.teams
                      .map((t) => `<option value="${esc(t.id)}" ${t.id === curId ? 'selected' : ''}>${esc(t.name)}</option>`)
                      .join('')}
                  </select>
                </div>
                <div class="field" style="margin:0;">
                  <label>Teknik Direktör</label>
                  <input class="input" name="nick_${idx}" value="${esc(curNick)}" />
                </div>
              </div>
            `;
          })
          .join('')}
        <div class="field" style="margin-top:8px;">
          <label>Lig Dengesi</label>
          <select class="select" name="difficultyBias">
            <option value="0.7" ${state.difficultyBias === 0.7 ? 'selected' : ''}>Klasik (Favoriler daha sık kazanır)</option>
            <option value="1" ${state.difficultyBias === 1 ? 'selected' : ''}>Dengeli Süper Lig (Sürprizler olur)</option>
            <option value="1.35" ${state.difficultyBias === 1.35 ? 'selected' : ''}>Yüksek Rekabet (Bol sürpriz)</option>
          </select>
        </div>
        <div class="field">
          <label>Yönetici Şifresi</label>
          <input class="input" name="adminPin" value="${esc(state.adminPin || 'QWER')}" maxlength="16" />
        </div>
        <button type="submit" class="btn btn-primary btn-full">Ayarları Kaydet</button>
      </form>
    </div>

    <div class="card">
      <div class="section-head">
        <div class="section-title">Sezon Sıfırlama</div>
      </div>
      <p class="small-note" style="margin:0 0 10px;">Tüm maçları, puan durumunu ve haberleri sıfırlayıp 1. haftadan yeni sezon başlatır.</p>
      <button class="btn btn-danger btn-full" data-action="reset-season">Ligi Sıfırla (1. Hafta)</button>
    </div>
  `;
}

function renderAdminCloudTab(cloudCfg) {
  const hasCloud = Boolean(cloudCfg.supabaseUrl && cloudCfg.supabaseAnonKey);
  return `
    <div class="card">
      <div class="section-head">
        <div class="section-title">Telefonlarda Senkronizasyon Nasıl Çalışır?</div>
      </div>
      <p class="small-note" style="margin:0 0 8px;line-height:1.55;">
        Normalde yaptığın değişiklik sadece kendi telefonunda kalır. Arkadaşlarının telefonunda da güncellenmesi için tek seferlik ücretsiz bir <strong>Supabase</strong> kutusu bağlaman gerekir.
      </p>
      <p class="small-note" style="margin:0 0 10px;line-height:1.55;color:#cbd5e1;">
        Bağladıktan sonra sen <strong>"Kaydet ve Herkeste Güncelle"</strong> butonuna bastığın anda arkadaşların sayfayı yenileyince güncel puan durumunu ve skorları görür.
      </p>
      <div style="padding:8px 10px;border-radius:8px;font-size:12px;font-weight:700;margin-bottom:10px;${hasCloud ? 'background:var(--accent-dim);color:var(--accent);' : 'background:var(--bg-card-2);color:var(--text-muted);'}">
        Durum: ${hasCloud ? 'Bulut Bağlı — Kaydet butonuna basınca herkeste güncellenir' : 'Henüz Bulut Bağlı Değil (Sadece bu cihazda kayıtlı)'}
      </div>
      <form id="cloud-form">
        <div class="field">
          <label>Supabase Project URL</label>
          <input class="input" name="supabaseUrl" placeholder="https://xxxx.supabase.co" value="${esc(cloudCfg.supabaseUrl || '')}" />
        </div>
        <div class="field">
          <label>Supabase Anon Key</label>
          <input class="input" name="supabaseAnonKey" placeholder="eyJ..." value="${esc(cloudCfg.supabaseAnonKey || '')}" />
        </div>
        <div class="field">
          <label>Oda Adı (Room ID)</label>
          <input class="input" name="roomId" value="${esc(cloudCfg.roomId || 'superlig-canli-main')}" />
        </div>
        <div class="divider"></div>
        <div class="field">
          <label>Google Gemini API Key (İsteğe Bağlı AI Muhabir)</label>
          <input class="input" name="geminiApiKey" placeholder="AIza..." value="${esc(cloudCfg.geminiApiKey || '')}" />
        </div>
        <button type="submit" class="btn btn-primary btn-full">Bağlantıyı Kaydet</button>
      </form>
      <div style="display:flex;gap:8px;margin-top:8px;">
        <button class="btn btn-secondary btn-sm" style="flex:1;" data-action="copy-friend-link">Arkadaşlara Atılacak Link</button>
        <button class="btn btn-secondary btn-sm" style="flex:1;" data-action="save-publish-all">Herkeste Güncelle</button>
      </div>
    </div>

    <div class="card">
      <div class="section-head">
        <div class="section-title">1 Seferlik Supabase Tablo Kodu</div>
        <button class="btn btn-secondary btn-sm" data-action="copy-sql">Kopyala</button>
      </div>
      <p class="small-note" style="margin:0 0 8px;">supabase.com → SQL Editor bölümüne yapıştırıp Run'a bas:</p>
      <div class="code-box">${esc(SUPABASE_SETUP_SQL)}</div>
    </div>
  `;
}

function findAnyMatch(state, matchId) {
  return (
    state.matches.find((m) => m.id === matchId) ||
    (state.cup?.matches || []).find((m) => m.id === matchId)
  );
}

export function renderModal(modal, state, teamsMap) {
  if (!modal) return '';

  if (modal.type === 'a2hs') {
    return `
      <div class="modal-backdrop">
        <div class="modal-sheet">
          <div class="modal-handle"></div>
          <div class="modal-head">
            <h3>Ana Ekrana Ekle</h3>
          </div>
          <p class="small-note" style="margin:0 0 14px;line-height:1.55;font-size:13px;color:#cbd5e1;">
            Trendyol Süper Lig canlı takip sayfasını telefonunun ana ekranına ekleyerek uygulama gibi tek dokunuşla açabilirsin.
          </p>
          ${
            modal.iosGuide
              ? `<div class="card" style="margin-bottom:12px;background:var(--bg-card-2);font-size:12.5px;line-height:1.5;">
                  Tarayıcının menüsünden (Paylaş / ⋮) <strong>"Ana Ekrana Ekle"</strong> seçeneğine dokunabilirsin.
                </div>
                <button type="button" class="btn btn-primary btn-full" data-action="a2hs-done">Tamam</button>`
              : `<div class="grid-2">
                  <button type="button" class="btn btn-secondary" data-action="a2hs-decline">Hayır</button>
                  <button type="button" class="btn btn-primary" data-action="a2hs-accept">Ekle</button>
                </div>`
          }
        </div>
      </div>
    `;
  }

  if (modal.type === 'pin') {
    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet">
          <div class="modal-handle"></div>
          <div class="modal-head">
            <h3>Yönetici Girişi</h3>
            <button type="button" class="icon-btn" data-action="close-modal">${ICONS.close}</button>
          </div>
          <p class="small-note" style="margin:0 0 12px;">Skor girmek ve ligi ilerletmek için şifreni gir.</p>
          <form id="pin-form">
            <div class="field">
              <label>Şifre</label>
              <input class="input" type="password" name="pin" placeholder="Şifreyi yaz" autofocus required />
            </div>
            <button type="submit" class="btn btn-gold btn-full">Giriş Yap</button>
          </form>
        </div>
      </div>
    `;
  }

  if (modal.type === 'score-entry') {
    const match = findAnyMatch(state, modal.matchId);
    if (!match) return '';
    const isCup = match.competition === 'cup';
    const home = teamsMap[match.homeId];
    const away = teamsMap[match.awayId];
    const hg = modal.homeGoals ?? 0;
    const ag = modal.awayGoals ?? 0;

    const renderScorerPickers = (team, count, side) => {
      if (count <= 0 || !team.players || team.players.length === 0) return '';
      const sorted = [...team.players].sort((a, b) => {
        const w = { FV: 4, OS: 3, DF: 2, KL: 1 };
        return (w[b.pos] || 0) - (w[a.pos] || 0) || b.ovr - a.ovr;
      });
      return `
        <div class="card" style="margin-bottom:10px;padding:10px;">
          <strong style="font-size:12px;display:block;margin-bottom:6px;">${esc(team.name)} Golleri (${count})</strong>
          ${Array.from({ length: count })
            .map(
              (_, i) => `
            <div class="grid-2" style="margin-bottom:6px;">
              <select class="select" name="${side}_scorer_${i}">
                ${sorted.map((pl) => `<option value="${esc(pl.id)}">${esc(pl.name)} (${pl.pos})</option>`).join('')}
              </select>
              <select class="select" name="${side}_assist_${i}">
                <option value="">Asist Yok</option>
                ${sorted.map((pl) => `<option value="${esc(pl.id)}">${esc(pl.name)}</option>`).join('')}
              </select>
            </div>
          `
            )
            .join('')}
        </div>
      `;
    };

    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet">
          <div class="modal-handle"></div>
          <div class="modal-head">
            <h3>Maç Skoru Gir</h3>
            <button type="button" class="icon-btn" data-action="close-modal">${ICONS.close}</button>
          </div>
          <form id="score-entry-form" data-match-id="${esc(match.id)}">
            <div style="display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px;margin-bottom:14px;">
              <div style="text-align:center;">
                <div style="display:flex;justify-content:center;">${teamLogo(home, 'club-logo-lg')}</div>
                <div style="font-weight:700;font-size:13px;margin:6px 0;">${esc(home.name)}</div>
                <div style="display:flex;align-items:center;justify-content:center;gap:8px;">
                  <button type="button" class="week-arrow" data-action="step-score" data-side="home" data-delta="-1">-</button>
                  <strong style="font-family:'Outfit',sans-serif;font-size:24px;min-width:24px;">${hg}</strong>
                  <button type="button" class="week-arrow" data-action="step-score" data-side="home" data-delta="1">+</button>
                </div>
              </div>
              <div style="font-weight:800;color:var(--text-dim);">VS</div>
              <div style="text-align:center;">
                <div style="display:flex;justify-content:center;">${teamLogo(away, 'club-logo-lg')}</div>
                <div style="font-weight:700;font-size:13px;margin:6px 0;">${esc(away.name)}</div>
                <div style="display:flex;align-items:center;justify-content:center;gap:8px;">
                  <button type="button" class="week-arrow" data-action="step-score" data-side="away" data-delta="-1">-</button>
                  <strong style="font-family:'Outfit',sans-serif;font-size:24px;min-width:24px;">${ag}</strong>
                  <button type="button" class="week-arrow" data-action="step-score" data-side="away" data-delta="1">+</button>
                </div>
              </div>
            </div>

            ${renderScorerPickers(home, hg, 'home')}
            ${renderScorerPickers(away, ag, 'away')}

            ${
              isCup && hg === ag
                ? `<div class="field">
                    <label>Beraberlik Halinde Penaltı Kazananı (Ziraat Kupası)</label>
                    <select class="select" name="cupPenWinner">
                      <option value="${esc(home.id)}">${esc(home.name)} (Penaltılarla)</option>
                      <option value="${esc(away.id)}">${esc(away.name)} (Penaltılarla)</option>
                    </select>
                  </div>`
                : ''
            }

            <button type="submit" class="btn btn-primary btn-full">Skoru Kaydet</button>
          </form>
        </div>
      </div>
    `;
  }

  if (modal.type === 'match-detail') {
    const match = findAnyMatch(state, modal.matchId);
    if (!match) return '';
    const home = teamsMap[match.homeId];
    const away = teamsMap[match.awayId];
    const goals = (match.events || []).filter((e) => e.type === 'goal');
    const cards = (match.events || []).filter((e) => e.type === 'yellow' || e.type === 'red');
    const st = match.stats;
    const titlePrefix = match.competition === 'cup' ? `Ziraat • ${match.roundName}` : `${match.week}. Hafta`;

    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-sheet">
          <div class="modal-handle"></div>
          <div class="modal-head">
            <h3>${esc(titlePrefix)} • Maç Detayı</h3>
            <button type="button" class="icon-btn" data-action="close-modal">${ICONS.close}</button>
          </div>

          <div class="news-banner" style="border-radius:12px;margin-bottom:12px;background: linear-gradient(125deg, ${esc(home.colors[0])}aa 0%, #0b0f17 50%, ${esc(away.colors[0])}aa 100%);">
            <div class="news-visual-match" style="margin-top:0;">
              <div class="news-visual-team">
                ${teamLogo(home, 'club-logo-lg')}
                <span>${esc(home.name)}</span>
              </div>
              <div class="news-score-pill">
                ${match.played ? `${match.homeGoals} - ${match.awayGoals}` : 'VS'}
                ${match.penalties ? `<div style="font-size:11px;color:var(--gold);text-align:center;">(${match.penalties.homePen}-${match.penalties.awayPen} P)</div>` : ''}
              </div>
              <div class="news-visual-team">
                ${teamLogo(away, 'club-logo-lg')}
                <span>${esc(away.name)}</span>
              </div>
            </div>
          </div>

          ${
            !match.played
              ? `<div class="card empty-state">Bu maç henüz oynanmadı.${home.stadium ? ` Stadyum: <strong>${esc(home.stadium)}</strong>` : ''}</div>`
              : `
            ${
              goals.length > 0
                ? `<div class="card" style="margin-bottom:10px;">
                    <div class="section-title" style="margin-bottom:8px;">Goller</div>
                    ${goals
                      .map((g) => {
                        const isH = g.teamId === home.id;
                        return `
                          <div style="display:flex;justify-content:space-between;align-items:center;padding:4px 0;font-size:12.5px;">
                            <span style="flex:1;text-align:left;${isH ? 'font-weight:700;' : 'opacity:0.2;'}">${isH ? `${esc(g.playerName)} ${g.minute}'${g.assistName ? ` (${esc(g.assistName)})` : ''}` : ''}</span>
                            <span style="flex:1;text-align:right;${!isH ? 'font-weight:700;' : 'opacity:0.2;'}">${!isH ? `${g.assistName ? `(${esc(g.assistName)}) ` : ''}${g.minute}' ${esc(g.playerName)}` : ''}</span>
                          </div>
                        `;
                      })
                      .join('')}
                  </div>`
                : ''
            }

            ${
              st
                ? `<div class="card" style="margin-bottom:10px;">
                    <div class="section-title" style="margin-bottom:10px;">Maç İstatistikleri</div>
                    ${renderStatBar('Topla Oynama (%)', st.homePoss, st.awayPoss)}
                    ${renderStatBar('Toplam Şut', st.homeShots, st.awayShots)}
                    ${renderStatBar('İsabetli Şut', st.homeSot, st.awaySot)}
                    ${renderStatBar('Gol Beklentisi (xG)', st.homeXg, st.awayXg)}
                  </div>`
                : ''
            }

            ${
              cards.length > 0
                ? `<div class="card">
                    <div class="section-title" style="margin-bottom:6px;">Kartlar</div>
                    ${cards
                      .map(
                        (c) =>
                          `<div style="font-size:12px;padding:3px 0;color:var(--text-muted);">${c.type === 'red' ? '[Kırmızı]' : '[Sarı]'} ${c.minute}' <strong>${esc(c.playerName)}</strong> (${esc(teamsMap[c.teamId]?.shortName)})</div>`
                      )
                      .join('')}
                  </div>`
                : ''
            }
          `
          }
        </div>
      </div>
    `;
  }

  return '';
}

function renderStatBar(label, hv, av) {
  const sum = Number(hv) + Number(av) || 1;
  const hp = Math.round((Number(hv) / sum) * 100);
  const ap = 100 - hp;
  return `
    <div class="stat-bar-row">
      <div class="stat-bar-labels">
        <span>${hv}</span>
        <span style="color:var(--text-muted);font-weight:600;">${label}</span>
        <span>${av}</span>
      </div>
      <div class="stat-bar-track">
        <div class="stat-bar-home" style="width:${hp}%"></div>
        <div class="stat-bar-away" style="width:${ap}%"></div>
      </div>
    </div>
  `;
}
