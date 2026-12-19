// Flight HUD: big ALT / SPD / HDG, objective card, route progress, fuel /
// hull / ice bars and the three-layer wind indicator on the right edge.
WP.drawInstruments = function (ctx, fly, x, y) {
  WP.ui.panel(ctx, x, y, 352, 92);
  const cells = [
    ['ALT', WP.altFeet(fly.alt).toLocaleString('en-US')],
    ['SPD', String(Math.round(fly.speed * 1.94))],
    ['HDG', String(WP.heading(fly)).padStart(3, '0') + '°']
  ];
  cells.forEach((c, i) => {
    const cx = x + 24 + i * 116;
    WP.ui.txt(ctx, c[0], cx, y + 30, 15, '#9fd8e8', 'left', 800);
    WP.ui.txt(ctx, c[1], cx, y + 72, 36, '#ffffff', 'left', 800);
  });
};

WP.drawHud = function (ctx, minimal) {
  const S = WP.S, fly = S.fly; if (!fly) return;
  const m = WP.mods(), region = WP.REGIONS[fly.sortie.region];
  WP.drawInstruments(ctx, fly, 18, 16);

  // Objective card, top right.
  WP.ui.panel(ctx, 940, 16, 322, 92);
  WP.ui.txt(ctx, WP.t('objective'), 962, 44, 14, '#9fd8e8', 'left', 800);
  WP.ui.txt(ctx, WP.t(WP.objectiveKey(fly)), 962, 74, 20, '#ffe9b8', 'left', 700);
  WP.ui.txt(ctx, WP.pick(fly.sortie.from) + ' → ' + WP.pick(fly.sortie.to), 962, 98, 14, 'rgba(255,255,255,0.75)');

  // Route progress with drop / storm / runway markers.
  const bx = 404, bw = 472;
  WP.ui.panel(ctx, bx - 14, 16, bw + 28, 52, 0.55);
  WP.ui.bar(ctx, bx, 38, bw, fly.progress / fly.sortie.dist, region.accent);
  const marks = [[fly.dropAt, '✉'], [fly.stormAt, 'ϟ'], [fly.sortie.dist, '⚑']];
  for (const [at, glyph] of marks) {
    WP.ui.txt(ctx, glyph, bx + bw * at / fly.sortie.dist, 32, 15, '#ffe9b8', 'center', 800);
  }
  WP.ui.txt(ctx, WP.t('continueSortie') + ' ' + (fly.idx + 1) + ' ' + WP.t('of') + ' 6 · ' +
    WP.pick(region.name), bx + bw / 2, 62, 13, 'rgba(255,255,255,0.85)', 'center', 700);

  // Fuel / hull / ice, bottom left (the cockpit gauges replace these).
  if (!minimal && !S.cockpit) {
  WP.ui.panel(ctx, 18, 584, 272, 118);
  const rows = [
    [WP.t('fuel'), fly.fuel / m.fuelMax, fly.fuel < 22 ? '#ff7a6b' : '#ffd166'],
    [WP.t('hull'), fly.hull / m.hullMax, fly.hull < 30 ? '#ff7a6b' : '#8fe3a8'],
    [WP.t('ice'), fly.ice / 100, '#a8e6ff']
  ];
  rows.forEach((r, i) => {
    const y = 612 + i * 32;
    WP.ui.txt(ctx, r[0], 36, y + 4, 14, '#cfe8f2', 'left', 800);
    WP.ui.bar(ctx, 96, y - 6, 150, r[1], r[2]);
    WP.ui.txt(ctx, String(Math.round(Math.max(0, r[1] * 100))), 254, y + 4, 14, '#fff', 'left', 700);
  });
  }

  // Wind-layer indicator: HIGH / MID / LOW stacked, current layer lit.
  const lx = 1196, ly = 232, lh = 76;
  const layer = WP.layerOf(fly.alt);
  ['high', 'mid', 'low'].forEach((key, i) => {
    const idx = 2 - i, y = ly + i * (lh + 8), active = idx === layer;
    WP.ui.rr(ctx, lx, y, 66, lh, 12);
    ctx.fillStyle = active ? 'rgba(245,168,61,0.92)' : 'rgba(8,22,36,0.62)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,214,140,0.6)'; ctx.lineWidth = 1.5; ctx.stroke();
    WP.ui.txt(ctx, WP.t(key), lx + 33, y + 34, 16, active ? '#3a2405' : '#cfe8f2', 'center', 800);
    WP.ui.txt(ctx, idx === 2 ? 'ϟ' : idx === 1 ? '—' : '≋', lx + 33, y + 60, 17,
      active ? '#3a2405' : '#9fd8e8', 'center', 800);
  });
  // Altitude needle sliding beside the stack.
  const ny = ly + (2 - fly.alt) * (lh + 8) + lh / 2;
  ctx.fillStyle = '#ffd166';
  ctx.beginPath(); ctx.moveTo(lx - 6, ny); ctx.lineTo(lx - 20, ny - 9); ctx.lineTo(lx - 20, ny + 9);
  ctx.closePath(); ctx.fill();
  if (!minimal) {
    WP.ui.txt(ctx, WP.t(['lowDesc', 'midDesc', 'highDesc'][layer]), 640, 112, 16, 'rgba(255,233,184,0.95)', 'center', 700);
  }

  // Context prompt + toast, bottom centre.
  let prompt = '';
  if (fly.cargo === 'aboard' && Math.abs(fly.progress - fly.dropAt) < 170 * m.dropZone) prompt = WP.t('promptDrop');
  else if (fly.progress > fly.sortie.dist - 620) prompt = WP.t('promptLand');
  else if (fly.diving) prompt = WP.t('promptDive');
  if (prompt) {
    WP.ui.panel(ctx, 390, 646, 500, 44, 0.78);
    WP.ui.txt(ctx, prompt, 640, 675, 19, '#ffe9b8', 'center', 800);
  }
  if (S.toastT > 0 && S.toast) {
    ctx.save(); ctx.globalAlpha = Math.min(1, S.toastT);
    WP.ui.txt(ctx, S.toast, 640, 176, 30, '#ffffff', 'center', 800);
    ctx.restore();
  }
  if (S.paused) {
    ctx.fillStyle = 'rgba(6,14,24,0.55)'; ctx.fillRect(0, 0, WP.W, WP.H);
    WP.ui.txt(ctx, WP.t('paused'), 640, 370, 34, '#ffe9b8', 'center', 800);
  }
};
