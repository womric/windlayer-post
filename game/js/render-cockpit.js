// Cockpit view (C): a lit instrument panel over the same world — four glowing
// gauges (ALT, SPD, HDG, ICE), warning lamps for fuel/ice, and the yoke
// leaning with your steering. The brief asks for instruments visibly lit.
WP.drawCockpit = function (ctx) {
  const fly = WP.S.fly; if (!fly) return;
  ctx.save();
  // Windshield pillars.
  ctx.fillStyle = 'rgba(12,20,30,0.92)';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(150, 0); ctx.lineTo(300, 470); ctx.lineTo(0, 470); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(1280, 0); ctx.lineTo(1130, 0); ctx.lineTo(980, 470); ctx.lineTo(1280, 470); ctx.closePath(); ctx.fill();
  ctx.fillRect(0, 0, 1280, 34);
  // Panel slab.
  const grad = ctx.createLinearGradient(0, 462, 0, 720);
  grad.addColorStop(0, '#24344a'); grad.addColorStop(1, '#101c2c');
  ctx.fillStyle = grad; ctx.fillRect(0, 462, 1280, 258);
  ctx.fillStyle = '#f5a83d'; ctx.fillRect(0, 462, 1280, 4);

  const gauges = [
    { label: 'ALT', value: WP.altFeet(fly.alt) / 2600, text: WP.altFeet(fly.alt).toLocaleString('en-US') },
    { label: 'SPD', value: fly.speed / 110, text: String(Math.round(fly.speed * 1.94)) },
    { label: 'HDG', value: WP.heading(fly) / 360, text: String(WP.heading(fly)).padStart(3, '0') + '°' },
    { label: 'ICE', value: fly.ice / 100, text: Math.round(fly.ice) + '%' }
  ];
  gauges.forEach((g, i) => {
    const cx = 300 + i * 228, cy = 562, r = 62;
    ctx.beginPath(); ctx.arc(cx, cy, r + 8, 0, Math.PI * 2);
    ctx.fillStyle = '#0a1624'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,214,140,0.75)'; ctx.lineWidth = 3; ctx.stroke();
    // Lit dial: warm backlight, tick ring, needle.
    const glow = ctx.createRadialGradient(cx, cy, 6, cx, cy, r);
    glow.addColorStop(0, 'rgba(255,205,120,0.34)'); glow.addColorStop(1, 'rgba(255,160,60,0.05)');
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = glow; ctx.fill();
    for (let t = 0; t <= 10; t++) {
      const a = Math.PI * 0.75 + t / 10 * Math.PI * 1.5;
      ctx.strokeStyle = 'rgba(255,233,184,0.8)'; ctx.lineWidth = t % 5 === 0 ? 3 : 1.5;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * (r - 12), cy + Math.sin(a) * (r - 12));
      ctx.lineTo(cx + Math.cos(a) * (r - 3), cy + Math.sin(a) * (r - 3));
      ctx.stroke();
    }
    const na = Math.PI * 0.75 + Math.max(0, Math.min(1, g.value)) * Math.PI * 1.5;
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.shadowColor = '#ffb84d'; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(na) * (r - 16), cy + Math.sin(na) * (r - 16)); ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fillStyle = '#ffe9b8'; ctx.fill();
    WP.ui.txt(ctx, g.label, cx, cy + 36, 15, '#9fd8e8', 'center', 800);
    WP.ui.txt(ctx, g.text, cx, cy + r + 32, 23, '#ffffff', 'center', 800);
  });

  // Warning lamps: fuel low / icing, lit only when they matter.
  const lamps = [
    { on: fly.fuel < 24, label: 'FUEL', color: '#ff7a6b' },
    { on: fly.ice > 55, label: 'ICE', color: '#a8e6ff' },
    { on: fly.cargo === 'aboard', label: 'CARGO', color: '#8fe3a8' }
  ];
  lamps.forEach((l, i) => {
    const x = 1086, y = 512 + i * 52;
    ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2);
    ctx.fillStyle = l.on ? l.color : 'rgba(255,255,255,0.14)';
    if (l.on) { ctx.shadowColor = l.color; ctx.shadowBlur = 16; }
    ctx.fill(); ctx.shadowBlur = 0;
    WP.ui.txt(ctx, l.label, x + 24, y + 6, 16, l.on ? '#ffffff' : 'rgba(255,255,255,0.45)', 'left', 800);
  });

  // Yoke leaning with the bank.
  ctx.save();
  ctx.translate(640, 706); ctx.rotate(fly.bank * 0.7);
  ctx.strokeStyle = '#0a1624'; ctx.lineWidth = 17; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, 0, 86, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,214,140,0.5)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, 0, 86, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  ctx.restore();
  ctx.restore();
};
