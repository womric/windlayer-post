// Storm-front decision: detour safe or punch through for double score.
// Drawn over the frozen flight (cockpit view in the screenshot) so the
// choice reads as a moment inside the sortie, not a menu.
WP.drawChoice = function (ctx) {
  const fly = WP.S.fly;
  WP.drawBackdrop(ctx);
  WP.drawWorld(ctx);
  if (WP.S.cockpit) WP.drawCockpit(ctx); else WP.drawChasePlane(ctx);
  WP.drawHud(ctx, true);
  ctx.fillStyle = 'rgba(10,16,34,0.45)'; ctx.fillRect(0, 0, WP.W, WP.H);

  WP.ui.txt(ctx, 'ϟ ' + WP.t('stormTitle') + ' ϟ', 640, 150, 46, '#ffffff', 'center', 900);
  WP.ui.txt(ctx, WP.t('stormSub'), 640, 188, 19, '#ffe9b8', 'center', 600);

  const cards = [
    { x: 218, key: 'detour', glyph: '↩', color: '#7fd4c1',
      lines: [WP.t('detourDesc'), '−14 ' + WP.t('fuel') + ' · −25 ' + WP.t('ice')] },
    { x: 682, key: 'punch', glyph: 'ϟ', color: '#ffd166',
      lines: [WP.t('punchDesc'), '×2 ' + WP.t('score') + ' · +18 ' + WP.t('ice')] }
  ];
  cards.forEach((c, i) => {
    const y = 226, w = 380, h = 252;
    const hover = WP.mouse.x >= c.x && WP.mouse.x <= c.x + w && WP.mouse.y >= y && WP.mouse.y <= y + h;
    WP.ui.rr(ctx, c.x, y, w, h, 20);
    ctx.fillStyle = hover ? 'rgba(24,48,72,0.96)' : 'rgba(10,26,42,0.92)'; ctx.fill();
    ctx.strokeStyle = c.color; ctx.lineWidth = hover ? 3.5 : 2; ctx.stroke();
    WP.ui.txt(ctx, c.glyph, c.x + w / 2, y + 84, 56, c.color, 'center', 900);
    WP.ui.txt(ctx, WP.t(c.key), c.x + w / 2, y + 140, 32, '#ffffff', 'center', 900);
    // Wrap the description by hand into two centred lines.
    const words = c.lines[0].split(' ');
    let line1 = '', line2 = '';
    for (const word of words) {
      if ((line1 + ' ' + word).length <= 34 && !line2) line1 = (line1 + ' ' + word).trim();
      else line2 = (line2 + ' ' + word).trim();
    }
    WP.ui.txt(ctx, line1, c.x + w / 2, y + 178, 16, 'rgba(255,255,255,0.88)', 'center', 600);
    if (line2) WP.ui.txt(ctx, line2, c.x + w / 2, y + 202, 16, 'rgba(255,255,255,0.88)', 'center', 600);
    WP.ui.txt(ctx, c.lines[1], c.x + w / 2, y + 234, 17, c.color, 'center', 800);
    WP.S.buttons.push({ x: c.x, y, w, h, fn: () => WP.chooseStorm(c.key) });
    WP.ui.txt(ctx, '[' + (i + 1) + ']', c.x + w - 26, y + 34, 15, 'rgba(255,255,255,0.6)', 'center', 700);
  });
  void fly;   // ALT/SPD/HDG and fuel already read from the HUD + gauges
};
