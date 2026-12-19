// Deterministic route layout per sortie: lantern rings to thread, rock spires
// crowding the LOW layer, plus the cargo drop and storm-front trigger points.
// A tiny LCG keeps every retry of a sortie identical — skill, not dice.
WP.buildEvents = function (sortie, idx) {
  let seed = 1234567 + idx * 987654;
  const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  const events = [];
  for (let i = 0; i < sortie.rings; i++) {
    const frac = 0.08 + (0.84 * (i + 0.5)) / sortie.rings;
    events.push({ type: 'ring', at: sortie.dist * frac, x: rnd() * 1.5 - 0.75,
      layer: Math.floor(rnd() * 3), done: false, hit: false });
  }
  for (let i = 0; i < sortie.spires; i++) {
    const frac = 0.06 + (0.88 * (i + rnd() * 0.8)) / sortie.spires;
    events.push({ type: 'spire', at: sortie.dist * frac, x: rnd() * 1.7 - 0.85,
      h: 0.7 + rnd() * 0.6, done: false, hit: false });
  }
  events.sort((a, b) => a.at - b.at);
  return events;
};

// Objective line for the HUD, derived from how far along the route we are.
WP.objectiveKey = function (fly) {
  if (fly.cargo === 'aboard' && fly.progress < fly.dropAt + 160) return 'objDrop';
  if (!fly.storm && fly.progress < fly.stormAt + 50) return 'objStorm';
  if (fly.progress > fly.sortie.dist - 420) return 'objLand';
  return 'objRings';
};
