// Boot + main loop. ?shot=title|flight|choice|debrief|refit pins a
// deterministic, real rendered state for screenshots (the game draws itself;
// nothing is mocked up outside it).
(function () {
  const canvas = document.getElementById('cv');
  const ctx = canvas.getContext('2d');
  WP.load();
  WP.loadArt();
  WP.initInput(canvas);

  const btnLang = document.getElementById('btn-lang');
  const btnSound = document.getElementById('btn-sound');
  const btnView = document.getElementById('btn-view');
  function syncToolbar() {
    btnLang.textContent = WP.S.lang === 'en' ? '中文' : 'ENGLISH';
    btnSound.textContent = WP.S.sound ? 'SOUND ON' : 'SOUND OFF';
    btnView.textContent = WP.S.cockpit ? 'CHASE [C]' : 'COCKPIT [C]';
  }
  btnLang.addEventListener('click', () => {
    WP.S.lang = WP.S.lang === 'en' ? 'zh' : 'en'; WP.save(); syncToolbar(); WP.audio.click();
  });
  btnSound.addEventListener('click', () => {
    WP.S.sound = !WP.S.sound; WP.save(); syncToolbar();
  });
  btnView.addEventListener('click', () => { WP.S.cockpit = !WP.S.cockpit; syncToolbar(); });
  syncToolbar();

  // Deterministic screenshot states, built from the real game objects.
  const shot = new URLSearchParams(location.search).get('shot');
  if (shot) {
    WP.S.shot = shot;
    WP.S.lang = 'en'; WP.S.time = 12.3;
    if (shot === 'title') { WP.S.sortieIdx = 0; WP.S.screen = 'title'; }
    if (shot === 'flight' || shot === 'choice') {
      WP.S.sortieIdx = 2;
      const fly = WP.newFlight(2);
      fly.progress = shot === 'flight' ? fly.sortie.dist * 0.30 : fly.stormAt;
      fly.x = 0.18; fly.alt = shot === 'flight' ? 0.12 : 1.6;
      fly.speed = 74; fly.hull = 86;
      fly.fuel = shot === 'flight' ? 68 : 21;         // choice frame: FUEL lamp lit
      fly.ice = shot === 'flight' ? 8 : 62;           // …and the ICE lamp too
      fly.cargo = 'aboard';
      fly.cargoScore = shot === 'flight' ? 0 : 412;
      // Aim the nearest ring dead ahead so the frame shows the verb.
      const ring = fly.events.find(ev => ev.type === 'ring' && ev.at > fly.progress);
      if (ring && shot === 'flight') { ring.at = fly.progress + 300; ring.x = 0.18; ring.layer = 0; }
      WP.S.screen = shot === 'flight' ? 'flight' : 'choice';
      WP.S.cockpit = shot === 'choice';
      WP.say(shot === 'flight' ? WP.t('ring') + ' +150' : '');
      WP.S.toastT = shot === 'flight' ? 2 : 0;
    }
    if (shot === 'debrief') {
      WP.S.sortieIdx = 5;
      WP.S.owned = ['boots', 'sail', 'winch', 'gyro'];
      WP.S.medals = ['firstS', 'stormrider', 'bullseye', 'combo5'];
      WP.S.log = ['#5 Gullroost Relay → Stormwatch Post · A · 2,140 pts · storm punch',
        '#6 Stormwatch Post → Last Light Station · S · 2,860 pts · storm punch'];
      WP.S.totalScore = 11840; WP.S.bestGrade = 'S';
      WP.S.result = { grade: 'S', total: 2860, landing: 512, condition: 268, stormBonus: 640,
        ringsHit: 9, ringsTotal: 10, cargoScore: 412, ringScore: 1028, idx: 5,
        storm: 'punch', hull: 88, fuel: 41, bestCombo: 6, goArounds: 0 };
      WP.S.screen = 'debrief';
    }
    if (shot === 'refit') {
      WP.S.sortieIdx = 1; WP.S.owned = ['tank'];
      WP.rollOffers(); WP.S.screen = 'refit';
    }
  }

  function shortcuts() {
    const S = WP.S;
    if (WP.pressed.KeyP && (S.screen === 'flight')) S.paused = !S.paused;
    if (S.screen === 'title' && (WP.pressed.Enter || WP.pressed.Space)) WP.startSortie();
    if (S.screen === 'choice') {
      if (WP.pressed.Digit1) WP.chooseStorm('detour');
      if (WP.pressed.Digit2) WP.chooseStorm('punch');
    }
    if (S.screen === 'refit') {
      const n = ['Digit1', 'Digit2', 'Digit3'].findIndex(k => WP.pressed[k]);
      if (n >= 0 && S.offers[n]) WP.chooseRefit(S.offers[n].id);
    }
    if (S.screen === 'fail' && WP.pressed.Enter) WP.startSortie();
    if (S.screen === 'debrief' && WP.pressed.Enter) {
      if (S.result.idx >= 5) S.screen = 'season';
      else { WP.rollOffers(); S.screen = 'refit'; }
    }
  }

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const S = WP.S;
    if (!S.shot) {
      S.time += dt;
      if (S.toastT > 0) S.toastT -= dt;
      if (S.shake > 0) S.shake = Math.max(0, S.shake - dt * 2.4);
      shortcuts();
      if (S.screen === 'flight') WP.updateFlight(dt);
    }
    S.buttons = [];
    ctx.save();
    if (S.shake > 0) {
      ctx.translate((Math.random() - 0.5) * 14 * S.shake, (Math.random() - 0.5) * 10 * S.shake);
    }
    switch (S.screen) {
      case 'title': WP.drawTitle(ctx); break;
      case 'flight':
        WP.drawBackdrop(ctx); WP.drawWorld(ctx);
        if (S.cockpit) WP.drawCockpit(ctx); else WP.drawChasePlane(ctx);
        WP.drawHud(ctx);
        break;
      case 'choice': WP.drawChoice(ctx); break;
      case 'refit': WP.drawRefit(ctx); break;
      case 'debrief': WP.drawDebrief(ctx); break;
      case 'fail': WP.drawFail(ctx); break;
      case 'season': WP.drawSeason(ctx); break;
      default: WP.drawTitle(ctx);
    }
    ctx.restore();
    WP.pressed = {};
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
