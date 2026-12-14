// Gerçekçi Süper Lig Spor Basını & Önemli Maç Filtresi
import { calcTeamRatings } from './simulator.js?v=5';

export function scoreMatchImportance(match, homeTeam, awayTeam, standingsMap, humanTeamIds) {
  let score = 0;
  const reasons = [];
  const isHomeHuman = humanTeamIds.includes(homeTeam.id);
  const isAwayHuman = humanTeamIds.includes(awayTeam.id);

  if (isHomeHuman && isAwayHuman) {
    score += 110;
    reasons.push('Kritik Randevu');
  } else if (isHomeHuman || isAwayHuman) {
    score += 32;
  }

  const hOvr = calcTeamRatings(homeTeam).ovr;
  const aOvr = calcTeamRatings(awayTeam).ovr;
  const margin = Math.abs(match.homeGoals - match.awayGoals);
  const totalGoals = match.homeGoals + match.awayGoals;

  const homeWon = match.homeGoals > match.awayGoals;
  const awayWon = match.awayGoals > match.homeGoals;
  const isUpset =
    (homeWon && aOvr - hOvr >= 4) ||
    (awayWon && hOvr - aOvr >= 4);

  if (isUpset) {
    score += 70;
    reasons.push('Sürpriz');
  }

  const hRank = standingsMap[homeTeam.id]?.rank || 9;
  const aRank = standingsMap[awayTeam.id]?.rank || 9;
  if (hRank <= 4 && aRank <= 4) {
    score += 55;
    reasons.push('Zirve Yarışı');
  }

  const big4 = ['galatasaray', 'fenerbahce', 'besiktas', 'trabzonspor'];
  if (big4.includes(homeTeam.id) && big4.includes(awayTeam.id)) {
    score += 65;
    reasons.push('Derbi');
  }

  if (margin >= 3) {
    score += 40;
    reasons.push('Farklı Skor');
  }

  if (totalGoals >= 5) {
    score += 35;
    reasons.push('Gollü Düello');
  }

  const lateGoal = (match.events || []).some((e) => e.type === 'goal' && e.minute >= 86);
  if (lateGoal && margin <= 1) {
    score += 25;
    reasons.push('Son Dakika');
  }

  return { score, reasons, isUpset, isBigDerby: isHomeHuman && isAwayHuman };
}

function buildProceduralMatchNews(match, homeTeam, awayTeam, info, humanNicks) {
  const homeWon = match.homeGoals > match.awayGoals;
  const awayWon = match.awayGoals > match.homeGoals;
  const winner = homeWon ? homeTeam : awayWon ? awayTeam : null;
  const loser = homeWon ? awayTeam : awayWon ? homeTeam : null;

  const goals = (match.events || []).filter((e) => e.type === 'goal');
  const topScorer = goals.find((g) => g.teamId === winner?.id) || goals[0];
  const scorerText = topScorer ? `${topScorer.playerName} (${topScorer.minute}')` : null;
  const scoreStr = `${match.homeGoals}-${match.awayGoals}`;

  let badge = 'MAÇ SONUCU';
  let badgeType = 'normal';
  let headline = '';
  let summary = '';
  let quote = '';
  let quoteAuthor = '';

  if (info.isUpset && winner) {
    badge = 'SÜRPRİZ';
    badgeType = 'upset';
    headline = `${winner.name} devirdi geçti: ${loser.name} deplasmanında ${scoreStr}`;
    if (homeWon) {
      headline = `${homeTeam.stadium}'da şok! ${winner.name}, ${loser.name}'ı ${scoreStr} ile geçti`;
    }
    summary = `Haftanın en çok konuşulan sonucu ${homeTeam.stadium} çimlerinde çıktı. Favori gösterilen ${loser.name} karşısında disiplinli oynayan ${winner.name}, ${scorerText ? `${scorerText} ile` : 'etkili oyunuyla'} sahadan 3 puanla ayrıldı.`;
    quote = `"Sahada isimler değil, oyun disiplini ve mücadele kazanır. Oyuncularımla gurur duyuyorum."`;
    quoteAuthor = `${humanNicks[winner.id] || winner.manager} • ${winner.name} TD`;
  } else if (info.reasons.includes('Derbi')) {
    badge = 'DERBİ';
    badgeType = 'breaking';
    if (winner) {
      headline = `Derbi ${winner.name}'ın! ${loser.name} karşısında ${scoreStr}`;
      summary = `Nefeslerin tutulduğu dev randevuda gülen taraf ${winner.name} oldu. ${scorerText ? `${scorerText} maçın kırılma anını yazarken,` : ''} alınan galibiyet zirve yarışını doğrudan etkiledi.`;
      quote = `"Böyle atmosferlerde hata payı yoktur. Oyuncularım planımıza sadık kaldı ve haklı bir galibiyet aldık."`;
      quoteAuthor = `${humanNicks[winner.id] || winner.manager} • ${winner.name} TD`;
    } else {
      headline = `Dev derbide kazanan yok: ${homeTeam.name} ${scoreStr} ${awayTeam.name}`;
      summary = `Yüksek tempoda geçen derbide iki taraf da önemli fırsatlar yakaladı ancak mücadele beraberlikle sonuçlandı.`;
      quote = `"Kazanmak için her şeyi denedik, zirve yarışı son haftaya kadar sürecek."`;
      quoteAuthor = `${humanNicks[homeTeam.id] || homeTeam.manager} • ${homeTeam.name} TD`;
    }
  } else if (Math.abs(match.homeGoals - match.awayGoals) >= 3 && winner) {
    badge = 'FARKLI GALİBİYET';
    badgeType = 'breaking';
    headline = `${winner.name}'dan net mesaj: ${loser.name} önünde ${scoreStr}`;
    summary = `Maç boyunca oyunu kontrol eden ${winner.name}, rakibine şans tanımadı. ${match.motm ? `Karşılaşmanın öne çıkan ismi ${match.motm} oldu.` : ''}`;
    quote = `"Hücumdaki keskinliğimiz skora yansıdı. Aynı ciddiyetle yolumuza devam edeceğiz."`;
    quoteAuthor = `${humanNicks[winner.id] || winner.manager} • ${winner.name} TD`;
  } else if (winner) {
    badge = info.reasons[0]?.toUpperCase() || 'MAÇ SONUCU';
    headline = `${winner.name} kritik maçta hata yapmadı (${scoreStr})`;
    summary = `${homeTeam.name} ile ${awayTeam.name} arasındaki çekişmeli mücadelede ${winner.name} sahadan 3 puanla ayrıldı. ${scorerText ? `${scorerText} galibiyette başrol oynadı.` : ''}`;
    quote = `"Zor bir deplasman ve yoğun fikstürde alınan 3 puan moralimizi yukarı çekti."`;
    quoteAuthor = `${humanNicks[winner.id] || winner.manager} • ${winner.name} TD`;
  } else {
    badge = 'MAÇ SONUCU';
    headline = `${homeTeam.name} - ${awayTeam.name} mücadelesi ${scoreStr} bitti`;
    summary = `İki ekibin de tempolu futbol ortaya koyduğu karşılaşmada puanlar paylaşıldı.`;
    quote = `"Değerli bir puan aldık, eksiklerimizi analiz edip önümüzdeki haftaya bakacağız."`;
    quoteAuthor = `${humanNicks[homeTeam.id] || homeTeam.manager} • ${homeTeam.name} TD`;
  }

  return {
    id: `news_m_${match.id}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    type: 'match',
    week: match.week,
    badge,
    badgeType,
    headline,
    summary,
    quote,
    quoteAuthor,
    homeId: homeTeam.id,
    awayId: awayTeam.id,
    homeGoals: match.homeGoals,
    awayGoals: match.awayGoals,
    motm: match.motm,
    createdAt: new Date().toISOString(),
  };
}

export function buildTransferNews(transfer, toTeam, fromTeam, humanNicks) {
  const badge = transfer.feeM >= 15 ? 'SON DAKİKA' : 'TRANSFER';
  const badgeType = transfer.feeM >= 15 ? 'breaking' : 'normal';
  const fromLabel = fromTeam ? fromTeam.name : 'Serbest / Yurt Dışı';
  const feeText = transfer.feeM > 0 ? `${transfer.feeM.toFixed(1)}M € bonservisle` : 'bedelsiz olarak';

  const headline = `${toTeam.name}, ${transfer.playerName} transferini açıkladı`;
  const summary = `${toTeam.name}, kadro planlaması doğrultusunda ${fromLabel} ekibinden ${transfer.pos} oyuncusu ${transfer.playerName}'i ${feeText} renklerine bağladı.`;
  const quote = `"Oyun yapımıza uyum sağlayacak önemli bir takviye yaptık. Camiamıza hayırlı olsun."`;
  const quoteAuthor = `${humanNicks[toTeam.id] || toTeam.manager} • ${toTeam.name} TD`;

  return {
    id: `news_tr_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    type: 'transfer',
    week: transfer.week,
    badge,
    badgeType,
    headline,
    summary,
    quote,
    quoteAuthor,
    toTeamId: toTeam.id,
    fromTeamId: fromTeam?.id || null,
    playerName: transfer.playerName,
    playerPos: transfer.pos,
    feeM: transfer.feeM,
    createdAt: new Date().toISOString(),
  };
}

async function enhanceWithGemini(apiKey, prompt) {
  if (!apiKey || !apiKey.trim()) return null;
  const models = ['gemini-2.5-flash', 'gemini-2.0-flash'];
  for (const model of models) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey.trim())}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.85,
              responseMimeType: 'application/json',
            },
          }),
        }
      );
      if (!res.ok) continue;
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return JSON.parse(text);
    } catch {
      // Fallback cleanly
    }
  }
  return null;
}

export async function generateImportantWeekNews({
  weekMatches,
  teamsMap,
  standingsMap,
  humanTeamIds,
  humanNicks,
  geminiApiKey,
}) {
  const scored = weekMatches
    .map((m) => {
      const home = teamsMap[m.homeId];
      const away = teamsMap[m.awayId];
      if (!home || !away) return null;
      const info = scoreMatchImportance(m, home, away, standingsMap, humanTeamIds);
      return { match: m, home, away, info };
    })
    .filter(Boolean)
    .sort((a, b) => b.info.score - a.info.score);

  // Strict cap: max 2 genuinely high-impact stories per week
  let selected = scored.filter((x) => x.info.score >= 60).slice(0, 2);
  if (selected.length === 0 && scored.length > 0 && scored[0].info.score >= 40) {
    selected = [scored[0]];
  }

  const draftItems = selected.map((x) =>
    buildProceduralMatchNews(x.match, x.home, x.away, x.info, humanNicks)
  );

  if (geminiApiKey && draftItems.length > 0) {
    const brief = selected.map((x, idx) => ({
      idx,
      hafta: x.match.week,
      ev: x.home.name,
      deplasman: x.away.name,
      skor: `${x.match.homeGoals}-${x.match.awayGoals}`,
      goller: (x.match.events || [])
        .filter((e) => e.type === 'goal')
        .map((g) => `${g.playerName} (${g.minute}')`)
        .join(', '),
      macinAdami: x.match.motm,
      evTD: humanNicks[x.home.id] || x.home.manager,
      depTD: humanNicks[x.away.id] || x.away.manager,
    }));

    const prompt = `Sen Türkiye Süper Lig spor editörüsün. Gerçekçi bir futbol gazetesi diliyle aşağıdaki önemli maçlar için kısa Türkçe manşet, 2 cümlelik haber özeti ve teknik direktörden 1-2 cümlelik basın açıklaması yaz. Asla oyun/simülasyon/yapay zeka kelimeleri kullanma.
JSON dizisi döndür: [{"idx":0,"headline":"...","summary":"...","quote":"..."}]
Maçlar: ${JSON.stringify(brief)}`;

    const aiList = await enhanceWithGemini(geminiApiKey, prompt);
    if (Array.isArray(aiList)) {
      aiList.forEach((ai) => {
        const target = draftItems[ai.idx];
        if (target && ai.headline && ai.summary && ai.quote) {
          target.headline = ai.headline;
          target.summary = ai.summary;
          target.quote = ai.quote.startsWith('"') ? ai.quote : `"${ai.quote}"`;
        }
      });
    }
  }

  return draftItems;
}

export async function generateTransferNewsWithAI(transfer, toTeam, fromTeam, humanNicks, geminiApiKey) {
  const item = buildTransferNews(transfer, toTeam, fromTeam, humanNicks);
  if (geminiApiKey) {
    const prompt = `Sen Süper Lig transfer muhabirisin. Reyting/puan gibi oyun terimleri kullanmadan, ${toTeam.name} kulübünün ${fromTeam ? fromTeam.name : 'yurt dışından'} ${transfer.pos} oyuncusu ${transfer.playerName}'i ${transfer.feeM}M Euro bedelle transfer etmesi için gerçekçi haber JSON döndür:
{"headline":"...","summary":"...","quote":"..."}`;
    const ai = await enhanceWithGemini(geminiApiKey, prompt);
    if (ai && ai.headline && ai.summary && ai.quote) {
      item.headline = ai.headline;
      item.summary = ai.summary;
      item.quote = ai.quote.startsWith('"') ? ai.quote : `"${ai.quote}"`;
    }
  }
  return item;
}

export function generateCupNews(cupMatches, roundName, teamsMap, humanNicks) {
  const scored = (cupMatches || [])
    .filter((m) => m.played)
    .map((m) => {
      const home = teamsMap[m.homeId];
      const away = teamsMap[m.awayId];
      if (!home || !away) return null;
      const winner = m.winnerId === home.id ? home : away;
      const loser = winner.id === home.id ? away : home;
      const wOvr = calcTeamRatings(winner).ovr;
      const lOvr = calcTeamRatings(loser).ovr;
      const isUpset = lOvr - wOvr >= 4;
      let priority = m.roundIdx >= 3 ? 100 : isUpset ? 80 : 30;
      return { m, home, away, winner, loser, isUpset, priority };
    })
    .filter(Boolean)
    .sort((a, b) => b.priority - a.priority);

  const pick = scored.filter((x) => x.priority >= 75).slice(0, 1);
  if (pick.length === 0 && scored.length > 0 && scored[0].m.roundIdx >= 2) {
    pick.push(scored[0]);
  }

  return pick.map(({ m, home, away, winner, loser, isUpset }) => {
    const scoreStr = `${m.homeGoals}-${m.awayGoals}${m.penalties ? ` (${m.penalties.homePen}-${m.penalties.awayPen} P)` : ''}`;
    const isFinal = m.roundIdx === 4;
    const badge = isFinal ? 'KUPA ŞAMPİYONU' : isUpset ? 'KUPADA SÜRPRİZ' : `ZİRAAT • ${roundName.toUpperCase()}`;
    const headline = isFinal
      ? `Ziraat Türkiye Kupası ${winner.name}'ın! (${scoreStr})`
      : isUpset
      ? `Kupada büyük sürpriz! ${winner.name}, ${loser.name}'ı eledi (${scoreStr})`
      : `${winner.name} kupada turladı: ${loser.name} karşısında ${scoreStr}`;
    const summary = isFinal
      ? `Nefes kesen finalde ${loser.name}'ı ${scoreStr} mağlup eden ${winner.name}, Ziraat Türkiye Kupası'nı müzesine götürdü.`
      : `Ziraat Türkiye Kupası ${roundName} mücadelesinde ${winner.name}, rakibi ${loser.name}'ı ${scoreStr} ile saf dışı bırakarak bir üst tura yükseldi.`;
    const quote = isFinal
      ? `"Bu kupa tüm camiamıza ve taraftarımıza armağan olsun. Sezonun en büyük hedeflerinden birine ulaştık."`
      : `"Kupa maçlarının telafisi yoktur. Sahada iyi mücadele ettik ve turu geçmeyi hak ettik."`;

    return {
      id: `news_cup_${m.id}_${Date.now()}`,
      type: 'match',
      week: m.roundName,
      isCup: true,
      badge,
      badgeType: isFinal || isUpset ? 'breaking' : 'normal',
      headline,
      summary,
      quote,
      quoteAuthor: `${humanNicks[winner.id] || winner.manager} • ${winner.name} TD`,
      homeId: home.id,
      awayId: away.id,
      homeGoals: m.homeGoals,
      awayGoals: m.awayGoals,
      penalties: m.penalties,
      motm: m.motm,
      createdAt: new Date().toISOString(),
    };
  });
}
