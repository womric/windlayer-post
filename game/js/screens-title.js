// Title / cover screen. Composition is deliberate for the store thumbnail:
// big title + quantified subtitle, seaplane in frame, floating-island station
// inside a lantern ring, and ALT/SPD/HDG already lit in the corner.
WP.drawTitle = function (ctx) {
  const S = WP.S;
  const sortie = WP.SORTIES[S.sortieIdx];
  const region = WP.REGIONS[sortie.region];
  WP.cover(ctx, WP.img[region.bg], 0, 0, WP.W, WP.H, Math.sin(S.time * 0.06) * 14, 0);
  ctx.fillStyle = 'rgba(8,20,34,0.18)'; ctx.fillRect(0, 0, WP.W, WP.H);

  // Station island inside the target ring, right of frame.
  if (WP.ready(WP.img.island)) {
    const bob = Math.sin(S.time * 0.7) * 8;
    ctx.drawImage(WP.img.island, 812, 168 + bob, 420, 313);
  }
  WP.drawRing(ctx, 1022, 300, 148, '#ffd166', 1.3);
  WP.ui.txt(ctx, WP.pick(sortie.to), 1022, 492, 19, '#ffe9b8', 'center', 800);

  // Seaplane sweeping in from the left, banked toward the ring.
  WP.drawPlane(ctx, 520, 452 + Math.sin(S.time * 1.4) * 9, 560, -0.10);

  // Title block.
  WP.ui.txt(ctx, 'WINDLAYER', 56, 118, 82, '#ffffff', 'left', 900);
  WP.ui.txt(ctx, 'POST', 56, 196, 82, '#ffd166', 'left', 900);
  WP.ui.txt(ctx, '云海驿站', 330, 196, 40, '#ffe9b8', 'left', 800);
  WP.ui.rr(ctx, 56, 222, 560, 40, 20);
  ctx.fillStyle = 'rgba(8,22,36,0.72)'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,214,140,0.6)'; ctx.lineWidth = 1.5; ctx.stroke();
  WP.ui.txt(ctx, WP.t('subtitle'), 336, 249, 19, '#ffe9b8', 'center', 800);
  WP.ui.txt(ctx, WP.t('tagline'), 58, 298, 18, 'rgba(255,255,255,0.92)', 'left', 600);

  // Instruments already lit on the cover (brief requirement).
  const preview = { alt: 1, speed: 62, vx: 0.1, idx: S.sortieIdx };
  WP.drawInstruments(ctx, preview, 896, 18);

  // Next-sortie card + controls, bottom left.
  WP.ui.panel(ctx, 48, 470, 404, 196);
  WP.ui.txt(ctx, WP.t('continueSortie') + ' ' + (S.sortieIdx + 1) + ' ' + WP.t('of') + ' 6 · ' +
    WP.pick(region.name), 72, 506, 19, '#ffd166', 'left', 800);
  WP.ui.txt(ctx, WP.pick(sortie.from) + ' → ' + WP.pick(sortie.to), 72, 536, 18, '#ffffff', 'left', 700);
  WP.ui.txt(ctx, WP.t('cargo') + ': ' + WP.pick(sortie.cargo), 72, 564, 16, 'rgba(255,255,255,0.85)');
  WP.ui.txt(ctx, WP.t('controls1'), 72, 598, 15, '#9fd8e8');
  WP.ui.txt(ctx, WP.t('controls2'), 72, 622, 15, '#9fd8e8');
  WP.ui.txt(ctx, WP.t('controls3'), 72, 646, 15, '#9fd8e8');
  if (S.owned.length) {
    WP.ui.txt(ctx, '⚒ ' + S.owned.length + ' / 12', 428, 506, 16, '#8fe3a8', 'right', 800);
  }

  WP.ui.button(ctx, 500, 622, 300, 58, '✈  ' + WP.t('takeoff'), () => WP.startSortie(), true);
  if (S.totalScore > 0 || S.sortieIdx > 0) {
    WP.ui.button(ctx, 824, 622, 190, 58, WP.t('restart'), () => { WP.resetSeason(); }, false);
  }
};

WP.startSortie = function () {
  WP.newFlight(WP.S.sortieIdx);
  WP.S.screen = 'flight';
  WP.audio.click();
};
