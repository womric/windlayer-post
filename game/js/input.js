// Keyboard + pointer input. Screens register clickable rects each frame in
// WP.S.buttons; a click is matched against the most recent frame's rects.
WP.keys = {};
WP.mouse = { x: 640, y: 360, down: false, seen: false };
WP.pressed = {};   // edge-triggered keys, consumed by the update step

WP.initInput = function (canvas) {
  window.addEventListener('keydown', e => {
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
    if (!WP.keys[e.code]) WP.pressed[e.code] = true;
    WP.keys[e.code] = true;
  });
  window.addEventListener('keyup', e => { WP.keys[e.code] = false; });
  function toGame(e) {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width * WP.W, y: (e.clientY - r.top) / r.height * WP.H };
  }
  canvas.addEventListener('pointermove', e => {
    const p = toGame(e); WP.mouse.x = p.x; WP.mouse.y = p.y; WP.mouse.seen = true;
  });
  canvas.addEventListener('pointerdown', e => {
    const p = toGame(e); WP.mouse.x = p.x; WP.mouse.y = p.y; WP.mouse.down = true; WP.mouse.seen = true;
    for (const b of WP.S.buttons) {
      if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { b.fn(); return; }
    }
    WP.pressed.Click = true;   // free click = drop cargo while flying
  });
  window.addEventListener('pointerup', () => { WP.mouse.down = false; });
};
WP.axis = function () {  // steering intent -1..1 from keys
  let a = 0;
  if (WP.keys.ArrowLeft || WP.keys.KeyA) a -= 1;
  if (WP.keys.ArrowRight || WP.keys.KeyD) a += 1;
  return a;
};
WP.climbAxis = function () {
  let a = 0;
  if (WP.keys.ArrowUp || WP.keys.KeyW) a += 1;
  if (WP.keys.ArrowDown || WP.keys.KeyS) a -= 1;
  return a;
};
