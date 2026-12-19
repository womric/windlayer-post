// The world ahead of the plane: floating-island stations, lantern rings,
// rock spires in the LOW layer, the drop dock and the lit runway. Everything
// is projected from route distance so it grows as you close on it.
WP.project = function (dz, x, alt) {
  const fly = WP.S.fly;
  const vx = 640 - (fly ? fly.x * 170 : 0);
  const vy = 336 - (fly ? (fly.alt - 1) * 44 : 0);
  const s = 150 / (Math.max(0, dz) * 0.16 + 26);        // perspective scale
  return {
    x: vx + (x - (fly ? fly.x : 0)) * 330 * s,
    y: vy + ((fly ? fly.alt : 1) - alt) * 150 * s + dz * 0.012,
    s
  };
};

WP.drawRing = function (ctx, cx, cy, r, color, pulse) {
  ctx.save();
  ctx.strokeStyle = color; ctx.lineWidth = Math.max(3, r * 0.09);
  ctx.shadowColor = color; ctx.shadowBlur = 18 * (pulse || 1);
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
  ctx.shadowBlur = 0;
  for (let i = 0; i < 8; i++) {                          // lanterns on the ring
    const a = i / 8 * Math.PI * 2 + WP.S.time * 0.4;
    ctx.fillStyle = '#ffe6a8';
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, Math.max(2, r * 0.07), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
};

WP.drawWorld = function (ctx) {
  const fly = WP.S.fly; if (!fly) return;
  const region = WP.REGIONS[fly.sortie.region];

  // Passing side islands (painted sprite) for depth, seeded by distance slab.
  if (WP.ready(WP.img.island)) {
    for (let i = 0; i < 4; i++) {
      const slab = Math.floor(fly.progress / 700) + i;
      const dz = (slab + 1) * 700 - fly.progress;
      const side = (slab * 37 % 2 === 0) ? -1 : 1;
      const p = WP.project(dz, side * 1.7, 0.2);
      const w = Math.min(360, 190 * p.s);
      ctx.globalAlpha = Math.min(0.9, p.s * 1.6);
      ctx.drawImage(WP.img.island, p.x - w / 2, p.y - w * 0.37, w, w * 0.746);
      ctx.globalAlpha = 1;
    }
  }

  // Destination station + dock, growing as the drop / runway approaches.
  const destDz = Math.max(0, fly.sortie.dist - fly.progress);
  const dropDz = fly.dropAt - fly.progress;
  const anchorDz = fly.cargo === 'aboard' && dropDz > -200 ? Math.max(0, dropDz) : destDz;
  if (WP.ready(WP.img.island) && anchorDz < 1500) {
    const p = WP.project(anchorDz, 0, 0.15);
    const w = Math.min(540, 185 * p.s + 80);
    ctx.drawImage(WP.img.island, p.x - w / 2, p.y - w * 0.30, w, w * 0.746);
  }
  // Lit runway strip on the final approach.
  if (destDz < 700) {
    const p = WP.project(destDz, 0, 0);
    const w = 90 * p.s + 40;
    ctx.save();
    ctx.fillStyle = 'rgba(24,34,48,0.9)';
    ctx.beginPath();
    ctx.moveTo(p.x - w * 0.18, p.y - 30 * p.s); ctx.lineTo(p.x + w * 0.18, p.y - 30 * p.s);
    ctx.lineTo(p.x + w * 0.62, p.y + 90 * p.s); ctx.lineTo(p.x - w * 0.62, p.y + 90 * p.s);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd98a';
    for (let i = 0; i < 6; i++) {
      const f = i / 5, ly = p.y - 26 * p.s + f * 108 * p.s, lw = w * (0.2 + f * 0.42);
      ctx.beginPath(); ctx.arc(p.x - lw, ly, 3 + f * 3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(p.x + lw, ly, 3 + f * 3, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  // Rings and spires, far to near so near ones overlap correctly.
  const ahead = fly.events.filter(ev => !ev.done && ev.at - fly.progress > -30 && ev.at - fly.progress < 1100)
    .sort((a, b) => b.at - a.at);
  for (const ev of ahead) {
    const dz = ev.at - fly.progress;
    if (ev.type === 'ring') {
      const p = WP.project(dz, ev.x, ev.layer);
      const r = Math.min(210, 46 * p.s + 8);
      const next = dz < 420;
      WP.drawRing(ctx, p.x, p.y, r, next ? '#ffd166' : region.accent, next ? 1.4 : 0.8);
      if (next) WP.ui.txt(ctx, WP.t(['low', 'mid', 'high'][ev.layer]), p.x, p.y - r - 12, 17, '#ffe9b8', 'center', 800);
    } else {
      const p = WP.project(dz, ev.x, 0);
      const hgt = Math.min(330, (52 + ev.h * 46) * p.s), wid = Math.min(96, 27 * p.s);
      ctx.save();
      const grad = ctx.createLinearGradient(p.x, p.y - hgt, p.x, p.y + 60 * p.s);
      grad.addColorStop(0, '#5b4a52'); grad.addColorStop(1, '#2c2530');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y - hgt);
      ctx.lineTo(p.x + wid * 0.42, p.y - hgt * 0.55);
      ctx.lineTo(p.x + wid * 0.30, p.y - hgt * 0.38);
      ctx.lineTo(p.x + wid, p.y + 70 * p.s);
      ctx.lineTo(p.x - wid, p.y + 70 * p.s);
      ctx.lineTo(p.x - wid * 0.55, p.y - hgt * 0.30);
      ctx.lineTo(p.x - wid * 0.34, p.y - hgt * 0.62);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,190,120,0.5)';
      ctx.beginPath();
      ctx.moveTo(p.x, p.y - hgt); ctx.lineTo(p.x + wid * 0.4, p.y + 10 * p.s); ctx.lineTo(p.x, p.y + 10 * p.s);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }
  }

  // Storm wall sprite looming at the front until the choice is made.
  if (!fly.storm && fly.stormAt - fly.progress < 620 && WP.ready(WP.img.storm)) {
    const p = WP.project(Math.max(0, fly.stormAt - fly.progress), 0.85, 1.4);
    const w = Math.min(430, 210 * p.s + 90);
    ctx.globalAlpha = 0.88;
    ctx.drawImage(WP.img.storm, p.x - w / 2, p.y - w * 0.72, w, w * 1.775);
    ctx.globalAlpha = 1;
  }
};
