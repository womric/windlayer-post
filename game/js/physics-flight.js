// Flight model: steering, the dive-and-surge layer change, wind/fuel/ice
// bookkeeping, event resolution (rings, spires, cargo, storm, landing).
WP.dropCargo = function () {
  const fly = WP.S.fly; if (!fly || fly.cargo !== 'aboard') return;
  const m = WP.mods();
  const windowM = 150 * m.dropZone;
  const off = Math.abs(fly.progress - fly.dropAt);
  fly.cargo = 'dropped';
  if (off <= windowM) {
    const acc = 1 - off / windowM;                       // 1 = dead over the station
    const centre = 1 - Math.min(1, Math.abs(fly.x));     // lined up with the dock
    fly.cargoScore = Math.round((140 + 300 * acc * (0.45 + 0.55 * centre)) * m.cargoScore);
    WP.say(WP.t('cargoHit') + ' +' + fly.cargoScore);
    WP.audio.drop();
  } else {
    fly.cargoScore = 0; WP.say(WP.t('cargoMiss')); WP.audio.miss();
  }
};

WP.chooseStorm = function (choice) {
  const fly = WP.S.fly; if (!fly) return;
  fly.storm = choice;
  if (choice === 'detour') {
    fly.fuel = Math.max(0, fly.fuel - 14);
    fly.progress = Math.max(0, fly.progress - 260);   // the long way round
    fly.ice = Math.max(0, fly.ice - 25);
  } else {
    fly.stormMult = 2;                                  // double score from here
    fly.ice = Math.min(100, fly.ice + 18);
    WP.audio.storm();
  }
  WP.S.screen = 'flight';
};

WP.failSortie = function (reason) {
  WP.S.result = { failed: true, reason, idx: WP.S.fly ? WP.S.fly.idx : WP.S.sortieIdx };
  WP.S.screen = 'fail';
  WP.audio.fail();
};

WP.updateFlight = function (dt) {
  const S = WP.S, fly = S.fly; if (!fly || S.paused) return;
  const m = WP.mods(), wind = WP.windAt(fly.alt);
  fly.elapsed += dt;

  // Steering: keys push, mouse pulls toward its column; ice dulls the controls.
  const grip = 1 - (fly.ice / 100) * 0.55 * (1 - m.iceSteady);
  let steer = WP.axis();
  if (WP.mouse.seen && steer === 0) steer = Math.max(-1, Math.min(1, (WP.mouse.x / WP.W - 0.5) * 2.6 - fly.x));
  fly.vx += steer * 2.6 * grip * dt;
  fly.vx *= Math.pow(0.12, dt);
  fly.x = Math.max(-1.15, Math.min(1.15, fly.x + fly.vx * dt));
  fly.bank += ((steer * 0.38 + fly.vx * 0.22) - fly.bank) * Math.min(1, dt * 6);

  // Altitude: gentle climb/sink, or the signature dive-and-surge.
  const diving = !!WP.keys.Space;
  if (diving) {
    fly.diving = true;
    fly.charge = Math.min(1, fly.charge + dt * 0.85);
    fly.valt = -1.5;
  } else {
    if (fly.diving && fly.charge > 0.12) {              // release: spend momentum upward
      fly.valt = (0.9 + fly.charge * 1.5) * m.surge;
      WP.audio.surge();
    }
    fly.diving = false;
    fly.charge = Math.max(0, fly.charge - dt * 2.2);
    fly.valt += WP.climbAxis() * 1.7 * grip * dt;
    fly.valt *= Math.pow(0.25, dt);
  }
  fly.alt = Math.max(0, Math.min(2, fly.alt + fly.valt * dt));
  if (fly.alt === 0 || fly.alt === 2) fly.valt *= 0.4;

  // Speed = airframe + layer tailwind + dive bonus − ice drag.
  const target = 50 + wind.tailwind * fly.sortie.wind * m.tailwind
    + (diving ? 14 : 0) - fly.ice * 0.14;
  fly.speed += (target - fly.speed) * Math.min(1, dt * 1.4);
  fly.progress += fly.speed * dt;

  // Fuel and ice are the price of the layer you chose.
  fly.fuel -= wind.fuelBurn * m.fuelBurn * dt;
  const iceDelta = wind.iceDelta > 0 ? wind.iceDelta * m.iceRate : wind.iceDelta;
  fly.ice = Math.max(0, Math.min(100, fly.ice + iceDelta * dt));
  if (fly.ice > 82) fly.hull -= dt * 2.2;               // ice sheds into the prop arc
  if (wind.turbulence > 0.5 && fly.storm === 'punch') fly.x += Math.sin(S.time * 7.3) * dt * 0.12;

  if (WP.pressed.KeyF || WP.pressed.Click) WP.dropCargo();
  if (WP.pressed.KeyC) S.cockpit = !S.cockpit;

  // Route events resolve as the plane crosses them.
  for (const ev of fly.events) {
    if (ev.done || fly.progress < ev.at) continue;
    ev.done = true;
    if (ev.type === 'ring') {
      fly.ringsSeen++;
      if (Math.abs(fly.x - ev.x) < 0.34 && WP.layerOf(fly.alt) === ev.layer) {
        ev.hit = true; fly.ringsHit++; fly.combo++;
        fly.bestCombo = Math.max(fly.bestCombo, fly.combo);
        const pts = Math.round((100 + fly.combo * 25) * m.ringScore * fly.stormMult);
        fly.score += pts; WP.say(WP.t('ring') + ' +' + pts); WP.audio.ring(fly.combo);
      } else { fly.combo = 0; WP.audio.miss(); }
    } else if (ev.type === 'spire') {
      if (fly.alt < 0.55 && Math.abs(fly.x - ev.x) < 0.3) {
        ev.hit = true;
        fly.hull -= 17 * (1 - m.spireSoft);
        S.shake = 1; WP.say(WP.t('spireHit')); WP.audio.thud();
      }
    }
  }

  // Cargo left aboard past the station is simply lost.
  if (fly.cargo === 'aboard' && fly.progress > fly.dropAt + 170 * m.dropZone) {
    fly.cargo = 'missed'; fly.cargoScore = 0; WP.say(WP.t('cargoMiss'));
  }
  // Storm front: hand over to the choice screen once.
  if (!fly.storm && fly.progress >= fly.stormAt) { S.screen = 'choice'; WP.audio.storm(); return; }

  // Landing: cross the threshold low, centred and not too hot, or go around.
  if (fly.progress >= fly.sortie.dist) {
    const line = 1 - Math.min(1, Math.abs(fly.x));
    if (fly.alt > 0.85 || Math.abs(fly.x) > 0.8) {
      fly.goArounds++; fly.progress = fly.sortie.dist - 620;
      fly.fuel = Math.max(0, fly.fuel - 7); WP.say(WP.t('goAround')); WP.audio.miss();
    } else {
      const softness = 1 - Math.min(1, Math.abs(fly.speed - 58) / 46);
      fly.landed = Math.round(160 + 340 * line * (0.4 + 0.6 * softness) + (fly.alt < 0.3 ? 60 : 0));
      fly.done = true;
      WP.finishSortie(fly);
      S.screen = 'debrief'; WP.audio.grade();
      return;
    }
  }
  if (fly.hull <= 0) WP.failSortie('hull');
  else if (fly.fuel <= 0) WP.failSortie('fuel');
};
