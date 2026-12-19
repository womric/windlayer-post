// Scoring, S/A/B/C grading, medals and the flight-log line for a finished sortie.
WP.finishSortie = function (fly) {
  const m = WP.mods();
  const landing = Math.round((fly.landed || 0) * m.landingScore);
  const condition = Math.round(Math.max(0, fly.hull) * 2 + Math.max(0, fly.fuel) * 1.5);
  const stormBonus = fly.storm === 'punch' ? Math.round(fly.score * 0.5 * m.stormBonus) : 0;
  const total = fly.score + fly.cargoScore + landing + condition + stormBonus;
  // Par scales with the sortie so later, longer routes grade fairly.
  const par = 900 + fly.idx * 260 + fly.sortie.rings * 120;
  const ratio = total / par;
  const grade = ratio >= 1.05 ? 'S' : ratio >= 0.8 ? 'A' : ratio >= 0.55 ? 'B' : 'C';
  const result = { grade, total, landing, condition, stormBonus, par,
    ringsHit: fly.ringsHit, ringsTotal: fly.sortie.rings, cargoScore: fly.cargoScore,
    ringScore: fly.score, idx: fly.idx, storm: fly.storm, hull: Math.round(fly.hull),
    fuel: Math.round(fly.fuel), bestCombo: fly.bestCombo, goArounds: fly.goArounds };
  WP.S.result = result;
  WP.S.totalScore += total;
  const order = { S: 4, A: 3, B: 2, C: 1 };
  if (!WP.S.bestGrade || order[grade] > order[WP.S.bestGrade]) WP.S.bestGrade = grade;
  const s = fly.sortie;
  WP.S.log.push(`#${fly.idx + 1} ${s.from.en} → ${s.to.en} · ${grade} · ${total} pts` +
    (fly.storm === 'punch' ? ' · storm punch' : fly.storm === 'detour' ? ' · detour' : ''));
  WP.awardMedals(fly, result);
  WP.save();
  return result;
};

WP.MEDALS = [
  { id: 'firstS', glyph: '★', name: { en: 'First S', zh: '首个 S' } },
  { id: 'untouched', glyph: '✧', name: { en: 'Untouched', zh: '毫发无损' } },
  { id: 'stormrider', glyph: 'ϟ', name: { en: 'Storm Rider', zh: '驭风暴者' } },
  { id: 'perfectRings', glyph: '◎', name: { en: 'Every Ring', zh: '环环命中' } },
  { id: 'bullseye', glyph: '✉', name: { en: 'Bullseye Drop', zh: '正中投送' } },
  { id: 'combo5', glyph: '♨', name: { en: 'Combo ×5', zh: '五连环' } }
];
WP.awardMedals = function (fly, result) {
  const earn = id => { if (!WP.S.medals.includes(id)) WP.S.medals.push(id); };
  if (result.grade === 'S') earn('firstS');
  if (fly.hull >= WP.mods().hullMax - 0.5) earn('untouched');
  if (fly.storm === 'punch') earn('stormrider');
  if (fly.ringsHit === fly.sortie.rings) earn('perfectRings');
  if (fly.cargoScore >= 380) earn('bullseye');
  if (fly.bestCombo >= 5) earn('combo5');
};

// Offer 3 un-owned refits, rotating deterministically through the pool of 12.
WP.rollOffers = function () {
  const pool = WP.REFITS.filter(r => !WP.S.owned.includes(r.id));
  const start = (WP.S.sortieIdx * 3 + WP.S.owned.length) % Math.max(1, pool.length);
  WP.S.offers = [0, 1, 2].map(i => pool[(start + i * 4) % pool.length]).filter(Boolean);
  return WP.S.offers;
};
