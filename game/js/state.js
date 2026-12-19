// Central game state plus the refit modifier aggregation.
WP.W = 1280; WP.H = 720;
WP.S = {
  screen: 'title',        // title | flight | choice | debrief | refit | fail | season
  lang: 'en', sound: true, paused: false, cockpit: false, shot: null,
  time: 0, sortieIdx: 0, owned: [], log: [], medals: [], totalScore: 0,
  bestGrade: null, fly: null, result: null, offers: [], toast: '', toastT: 0,
  buttons: [], shake: 0
};

// Sum every owned refit's fx into one modifier bag with sane defaults.
WP.mods = function () {
  const m = { fuelMax: 100, hullMax: 100, iceRate: 1, tailwind: 1, dropZone: 1,
    cargoScore: 1, spireSoft: 0, ringScore: 1, iceSteady: 0, fuelBurn: 1,
    surge: 1, landingScore: 1, repair: 0, stormBonus: 1 };
  for (const id of WP.S.owned) {
    const r = WP.refitById(id); if (!r) continue;
    for (const k in r.fx) {
      if (k === 'fuelMax' || k === 'hullMax' || k === 'repair') m[k] += r.fx[k];
      else if (k === 'spireSoft' || k === 'iceSteady') m[k] = Math.min(0.85, m[k] + r.fx[k]);
      else m[k] *= (1 + r.fx[k]);
    }
  }
  return m;
};

WP.say = function (msg) { WP.S.toast = msg; WP.S.toastT = 2.4; };

// Fresh flight state for sortie idx. Events are laid out by world-events.
WP.newFlight = function (idx) {
  const sortie = WP.SORTIES[idx], m = WP.mods();
  WP.S.fly = {
    sortie, idx, x: 0, vx: 0, alt: 1, valt: 0, speed: 52, progress: 0,
    fuel: m.fuelMax, hull: m.hullMax, ice: 0, charge: 0, diving: false,
    ringsHit: 0, ringsSeen: 0, combo: 0, bestCombo: 0, score: 0,
    cargo: 'aboard', cargoScore: 0, storm: null, stormMult: 1,
    landed: null, goArounds: 0, elapsed: 0, bank: 0, events: WP.buildEvents(sortie, idx),
    dropAt: sortie.dist * 0.38, stormAt: sortie.dist * 0.58, done: false
  };
  WP.S.cockpit = false; WP.S.paused = false;
  return WP.S.fly;
};
