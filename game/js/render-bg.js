// Painted backdrops (generated art, applied as images — scenery is never
// code-drawn) plus the shared canvas UI helpers every screen uses.
WP.img = {};
WP.loadArt = function () {
  const files = { dawn: 'bg-dawn', mist: 'bg-mist', stormBg: 'bg-storm',
    plane: 'plane', island: 'island', storm: 'storm' };
  for (const k in files) {
    const im = new Image();
    im.src = 'assets/' + files[k] + '.webp';
    WP.img[k] = im;
  }
};
WP.ready = function (im) { return im && im.complete && im.naturalWidth > 0; };

// Cover-fit an image into a rect, with optional parallax shift.
WP.cover = function (ctx, im, x, y, w, h, shiftX, shiftY) {
  if (!WP.ready(im)) { ctx.fillStyle = '#274b63'; ctx.fillRect(x, y, w, h); return; }
  const scale = Math.max(w / im.naturalWidth, h / im.naturalHeight) * 1.06;
  const dw = im.naturalWidth * scale, dh = im.naturalHeight * scale;
  ctx.drawImage(im, x + (w - dw) / 2 + (shiftX || 0), y + (h - dh) / 2 + (shiftY || 0), dw, dh);
};

// Flight backdrop: region painting, parallax against steering/altitude, a
// layer tint (warm low, clear mid, violet storm high) and drifting cloud wisps.
WP.drawBackdrop = function (ctx) {
  const S = WP.S, fly = S.fly;
  const region = WP.REGIONS[fly ? fly.sortie.region : 0];
  const px = fly ? -fly.x * 46 : Math.sin(S.time * 0.05) * 18;
  const py = fly ? (fly.alt - 1) * 26 : 0;
  WP.cover(ctx, WP.img[region.bg], 0, 0, WP.W, WP.H, px, py);
  if (fly) {
    const tints = ['rgba(255,150,60,0.10)', 'rgba(120,200,255,0.05)', 'rgba(90,70,180,0.20)'];
    ctx.fillStyle = tints[WP.layerOf(fly.alt)];
    ctx.fillRect(0, 0, WP.W, WP.H);
    if (fly.storm === 'punch') { ctx.fillStyle = 'rgba(40,36,80,0.22)'; ctx.fillRect(0, 0, WP.W, WP.H); }
  }
  // Soft cloud wisps scrolling past below — simple translucent ellipses only.
  ctx.save();
  for (let i = 0; i < 7; i++) {
    const speed = 26 + i * 9;
    const cx = ((i * 263 - S.time * speed) % 1500 + 1500) % 1500 - 110;
    const cy = 520 + (i % 3) * 62 + Math.sin(S.time * 0.4 + i) * 6;
    ctx.fillStyle = 'rgba(255,255,255,' + (0.10 + (i % 3) * 0.05) + ')';
    ctx.beginPath(); ctx.ellipse(cx, cy, 150, 26, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + 70, cy - 14, 95, 20, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
};

// ---- shared UI helpers ----
WP.ui = {
  rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  },
  panel(ctx, x, y, w, h, alpha) {
    this.rr(ctx, x, y, w, h, 14);
    ctx.fillStyle = 'rgba(8,22,36,' + (alpha == null ? 0.72 : alpha) + ')'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,214,140,0.45)'; ctx.lineWidth = 1.5; ctx.stroke();
  },
  txt(ctx, s, x, y, size, color, align, weight) {
    ctx.font = (weight || 600) + ' ' + size + 'px "Segoe UI",system-ui,"PingFang SC","Microsoft YaHei",sans-serif';
    ctx.textAlign = align || 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = color || '#fff'; ctx.fillText(s, x, y);
  },
  button(ctx, x, y, w, h, label, fn, hot) {
    const hover = WP.mouse.x >= x && WP.mouse.x <= x + w && WP.mouse.y >= y && WP.mouse.y <= y + h;
    this.rr(ctx, x, y, w, h, h / 2);
    ctx.fillStyle = hot ? (hover ? '#ffc766' : '#f5a83d') : (hover ? 'rgba(52,86,118,0.95)' : 'rgba(16,38,58,0.88)');
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,230,180,0.8)'; ctx.lineWidth = 1.5; ctx.stroke();
    this.txt(ctx, label, x + w / 2, y + h / 2 + 7, 19, hot ? '#3a2405' : '#ffe9b8', 'center', 800);
    WP.S.buttons.push({ x, y, w, h, fn });
  },
  bar(ctx, x, y, w, frac, color) {
    this.rr(ctx, x, y, w, 10, 5);
    ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fill();
    if (frac > 0) {
      this.rr(ctx, x, y, Math.max(10, w * Math.min(1, frac)), 10, 5);
      ctx.fillStyle = color; ctx.fill();
    }
  }
};
