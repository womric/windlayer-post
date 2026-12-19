// Refit bay between sorties: pick 1 of 3 from the pool of 12. Owned refits
// are shown along the bottom so the build you are assembling stays visible.
WP.drawRefit = function (ctx) {
  const S = WP.S;
  WP.cover(ctx, WP.img.mist, 0, 0, WP.W, WP.H, 0, 0);
  ctx.fillStyle = 'rgba(8,20,34,0.42)'; ctx.fillRect(0, 0, WP.W, WP.H);
  if (WP.ready(WP.img.island)) ctx.drawImage(WP.img.island, 470, 452, 340, 254);
  WP.drawPlane(ctx, 640, 560, 330, 0.03);

  WP.ui.txt(ctx, '⚒ ' + WP.t('refitTitle'), 640, 96, 44, '#ffffff', 'center', 900);
  WP.ui.txt(ctx, WP.t('refitSub'), 640, 132, 18, '#ffe9b8', 'center', 600);

  S.offers.forEach((r, i) => {
    const x = 150 + i * 348, y = 172, w = 312, h = 268;
    const hover = WP.mouse.x >= x && WP.mouse.x <= x + w && WP.mouse.y >= y && WP.mouse.y <= y + h;
    WP.ui.rr(ctx, x, y, w, h, 20);
    ctx.fillStyle = hover ? 'rgba(24,48,72,0.97)' : 'rgba(10,26,42,0.93)'; ctx.fill();
    ctx.strokeStyle = hover ? '#ffd166' : 'rgba(255,214,140,0.55)';
    ctx.lineWidth = hover ? 3.5 : 2; ctx.stroke();
    WP.ui.txt(ctx, r.glyph, x + w / 2, y + 92, 58, '#ffd166', 'center', 900);
    WP.ui.txt(ctx, WP.pick(r.name), x + w / 2, y + 150, 25, '#ffffff', 'center', 800);
    WP.ui.txt(ctx, WP.pick(r.desc), x + w / 2, y + 192, 17, '#9fd8e8', 'center', 700);
    WP.ui.txt(ctx, '[' + (i + 1) + ']', x + w - 28, y + 36, 15, 'rgba(255,255,255,0.6)', 'center', 700);
    WP.S.buttons.push({ x, y, w, h, fn: () => WP.chooseRefit(r.id) });
  });

  if (S.owned.length) {
    const names = S.owned.map(id => WP.pick(WP.refitById(id).name)).join(' · ');
    WP.ui.panel(ctx, 240, 640, 800, 46, 0.7);
    WP.ui.txt(ctx, '⚒ ' + S.owned.length + '/12 — ' + names, 640, 669, 15, '#cfe8f2', 'center', 600);
  }
};

WP.chooseRefit = function (id) {
  const S = WP.S;
  if (!S.owned.includes(id)) S.owned.push(id);
  S.sortieIdx = Math.min(5, S.sortieIdx + 1);
  WP.audio.click();
  WP.save();
  S.screen = 'title';
};
