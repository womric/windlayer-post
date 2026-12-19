// The lantern seaplane (painted sprite) in chase view: banking with the
// steering, bobbing on the wind, ice whitening the wings, dive posture.
WP.drawPlane = function (ctx, cx, cy, w, bank) {
  const im = WP.img.plane;
  if (!WP.ready(im)) return;
  const h = w * (im.naturalHeight / im.naturalWidth);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(bank || 0);
  // Soft shadow on the cloud sea far below.
  ctx.fillStyle = 'rgba(10,20,34,0.25)';
  ctx.beginPath(); ctx.ellipse(0, h * 0.62, w * 0.34, h * 0.10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.drawImage(im, -w / 2, -h / 2, w, h);
  const fly = WP.S.fly;
  if (fly && fly.ice > 12) {                 // frost creeping over the wings
    ctx.globalAlpha = Math.min(0.55, fly.ice / 160);
    ctx.fillStyle = '#dff4ff';
    ctx.beginPath(); ctx.ellipse(-w * 0.28, -h * 0.05, w * 0.20, h * 0.13, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(w * 0.28, -h * 0.05, w * 0.20, h * 0.13, 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
};

WP.drawChasePlane = function (ctx) {
  const fly = WP.S.fly; if (!fly) return;
  const bob = Math.sin(WP.S.time * 2.1) * 7;
  const cx = 640 + fly.x * 285;
  const cy = 512 - (fly.alt - 1) * 66 + bob + (fly.diving ? 26 : 0);
  const w = 452 - (fly.alt - 1) * 26;
  WP.drawPlane(ctx, cx, cy, w, fly.bank * 0.9 + (fly.diving ? 0.05 : 0));
  // Dive charge arc under the plane: the stored momentum, readable at a glance.
  if (fly.charge > 0.02) {
    ctx.save();
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.shadowColor = '#ffb84d'; ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(cx, cy + 6, w * 0.34, Math.PI * 0.15, Math.PI * (0.15 + 0.7 * fly.charge));
    ctx.stroke();
    ctx.restore();
  }
};
