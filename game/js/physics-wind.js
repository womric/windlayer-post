// The three wind layers — the game's core verb. Altitude is continuous
// (0 = LOW centre, 1 = MID, 2 = HIGH); layer effects blend between centres,
// so crossing a boundary is a decision, not a teleport.
WP.LAYERS = [
  { key: 'low',  tailwind: 16, fuelBurn: 0.45, iceDelta: -7,  turbulence: 0.25 },
  { key: 'mid',  tailwind: 2,  fuelBurn: 1.25, iceDelta: -3,  turbulence: 0.05 },
  { key: 'high', tailwind: 26, fuelBurn: 0.7,  iceDelta: 6.5, turbulence: 0.8 }
];
WP.layerOf = function (alt) { return Math.max(0, Math.min(2, Math.round(alt))); };

// Blend the two nearest layer definitions by altitude.
WP.windAt = function (alt) {
  const a = Math.max(0, Math.min(2, alt));
  const lo = Math.floor(a), hi = Math.min(2, lo + 1), f = a - lo;
  const A = WP.LAYERS[lo], B = WP.LAYERS[hi], out = {};
  for (const k of ['tailwind', 'fuelBurn', 'iceDelta', 'turbulence']) out[k] = A[k] + (B[k] - A[k]) * f;
  return out;
};
WP.altFeet = function (alt) { return Math.round(600 + alt * 950); };
WP.heading = function (fly) {
  const base = 38 + fly.idx * 24;
  return ((Math.round(base + fly.vx * 26) % 360) + 360) % 360;
};
