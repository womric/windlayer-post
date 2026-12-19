// Debrief after landing (S/A/B/C grade, score breakdown, flight log, medals),
// the failure screen with retry, and the season-complete summary.
WP.drawDebrief = function (ctx) {
  const S = WP.S, r = S.result; if (!r) { S.screen = 'title'; return; }
  const sortie = WP.SORTIES[r.idx];
  WP.cover(ctx, WP.img[WP.REGIONS[sortie.region].bg], 0, 0, WP.W, WP.H, 0, 0);
  ctx.fillStyle = 'rgba(8,20,34,0.45)'; ctx.fillRect(0, 0, WP.W, WP.H);
  if (WP.ready(WP.img.island)) ctx.drawImage(WP.img.island, 30, 400, 330, 246);
  WP.drawPlane(ctx, 1010, 540, 360, -0.04);

  WP.ui.panel(ctx, 262, 44, 756, 596, 0.88);
  WP.ui.txt(ctx, WP.t('debrief') + ' — ' + WP.t('continueSortie') + ' ' + (r.idx + 1) + ' ' + WP.t('of') + ' 6',
    640, 96, 26, '#ffffff', 'center', 900);
  WP.ui.txt(ctx, WP.pick(sortie.from) + ' → ' + WP.pick(sortie.to), 640, 126, 17, '#9fd8e8', 'center', 600);

  // The grade, huge — it is what a thumbnail reader sees first.
  const gradeColor = { S: '#ffd166', A: '#8fe3a8', B: '#9fd8e8', C: '#ffb59d' }[r.grade];
  ctx.save();
  ctx.shadowColor = gradeColor; ctx.shadowBlur = 34;
  WP.ui.txt(ctx, r.grade, 420, 330, 190, gradeColor, 'center', 900);
  ctx.restore();
  WP.ui.txt(ctx, WP.t('score'), 420, 372, 16, '#9fd8e8', 'center', 800);
  WP.ui.txt(ctx, r.total.toLocaleString('en-US'), 420, 412, 42, '#ffffff', 'center', 900);

  const rows = [
    [WP.t('rings') + '  ' + r.ringsHit + '/' + r.ringsTotal, r.ringScore],
    [WP.t('cargoScore'), r.cargoScore],
    [WP.t('landing'), r.landing],
    [WP.t('condition'), r.condition],
    [WP.t('stormBonus'), r.stormBonus],
    [WP.t('total'), S.totalScore]
  ];
  rows.forEach((row, i) => {
    const y = 196 + i * 42;
    WP.ui.txt(ctx, row[0], 560, y, 18, 'rgba(255,255,255,0.88)', 'left', 600);
    WP.ui.txt(ctx, '+' + row[1].toLocaleString('en-US'), 960, y, 19,
      i === rows.length - 1 ? '#ffd166' : '#ffffff', 'right', 800);
    if (i < rows.length - 1) {
      ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(560, y + 14); ctx.lineTo(960, y + 14); ctx.stroke();
    }
  });

  // Medals row.
  WP.ui.txt(ctx, WP.t('medals'), 320, 470, 15, '#9fd8e8', 'left', 800);
  WP.MEDALS.forEach((medal, i) => {
    const earned = S.medals.includes(medal.id);
    const x = 320 + i * 108;
    ctx.beginPath(); ctx.arc(x + 24, 508, 24, 0, Math.PI * 2);
    ctx.fillStyle = earned ? 'rgba(245,168,61,0.9)' : 'rgba(255,255,255,0.10)'; ctx.fill();
    WP.ui.txt(ctx, medal.glyph, x + 24, 517, 22, earned ? '#3a2405' : 'rgba(255,255,255,0.4)', 'center', 900);
    WP.ui.txt(ctx, WP.pick(medal.name), x + 24, 552, 12,
      earned ? '#ffe9b8' : 'rgba(255,255,255,0.4)', 'center', 700);
  });

  // Flight log, most recent last.
  WP.ui.txt(ctx, WP.t('log'), 320, 582, 15, '#9fd8e8', 'left', 800);
  S.log.slice(-2).forEach((line, i) => {
    WP.ui.txt(ctx, line, 320, 604 + i * 21, 14, 'rgba(255,255,255,0.82)', 'left', 600);
  });

  const last = r.idx >= 5;
  WP.ui.button(ctx, 490, 656, 300, 54, last ? WP.t('finish') : WP.t('next'),
    () => { if (last) { S.screen = 'season'; } else { WP.rollOffers(); S.screen = 'refit'; } WP.audio.click(); }, true);
};

WP.drawFail = function (ctx) {
  const S = WP.S, r = S.result || {};
  WP.cover(ctx, WP.img.stormBg, 0, 0, WP.W, WP.H, 0, 0);
  ctx.fillStyle = 'rgba(10,14,30,0.55)'; ctx.fillRect(0, 0, WP.W, WP.H);
  WP.drawPlane(ctx, 640, 470, 430, 0.16);
  WP.ui.panel(ctx, 340, 120, 600, 300, 0.9);
  WP.ui.txt(ctx, WP.t('failed'), 640, 196, 44, '#ff9d8a', 'center', 900);
  WP.ui.txt(ctx, WP.t(r.reason === 'fuel' ? 'failFuel' : 'failHull'), 640, 244, 19, '#ffffff', 'center', 600);
  WP.ui.txt(ctx, WP.t('controls2'), 640, 300, 16, '#9fd8e8', 'center', 600);
  WP.ui.txt(ctx, WP.t('lowDesc') + ' · ' + WP.t('midDesc') + ' · ' + WP.t('highDesc'),
    640, 332, 16, '#ffe9b8', 'center', 700);
  WP.ui.button(ctx, 490, 470, 300, 58, WP.t('retry'), () => WP.startSortie(), true);
};

WP.drawSeason = function (ctx) {
  const S = WP.S;
  WP.cover(ctx, WP.img.dawn, 0, 0, WP.W, WP.H, 0, 0);
  ctx.fillStyle = 'rgba(8,20,34,0.4)'; ctx.fillRect(0, 0, WP.W, WP.H);
  if (WP.ready(WP.img.island)) ctx.drawImage(WP.img.island, 440, 330, 400, 298);
  WP.drawPlane(ctx, 640, 300, 480, -0.06);
  WP.drawRing(ctx, 640, 268, 170, '#ffd166', 1.3);
  WP.ui.panel(ctx, 340, 52, 600, 210, 0.88);
  WP.ui.txt(ctx, WP.t('seasonDone'), 640, 122, 42, '#ffffff', 'center', 900);
  WP.ui.txt(ctx, WP.t('total') + ': ' + S.totalScore.toLocaleString('en-US') +
    ' · ' + WP.t('bestGrade') + ': ' + (S.bestGrade || '—'), 640, 168, 22, '#ffd166', 'center', 800);
  WP.ui.txt(ctx, WP.t('medals') + ': ' + S.medals.length + ' / 6 · ⚒ ' + S.owned.length + ' / 12',
    640, 204, 18, '#cfe8f2', 'center', 700);
  WP.ui.button(ctx, 490, 620, 300, 58, WP.t('restart'),
    () => { WP.resetSeason(); S.screen = 'title'; }, true);
};
