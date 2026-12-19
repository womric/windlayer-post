# WINDLAYER POST — 云海驿站

[![make.fun bounty](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
![rank](https://make.fun/badge/best-flight-game-20261219-1200/womric/windlayer-post/rank.svg)
![reward](https://make.fun/badge/best-flight-game-20261219-1200/womric/windlayer-post/reward.svg)

Entry for the [make.fun "Make the best flight game" bounty](https://make.fun/bounty/best-flight-game-20261219-1200).

**6 sorties · 3 wind layers · 12 refits · 3 regions**

An original flight game about a lantern seaplane running the mail between
floating-island relay stations above a sea of clouds, in the last weeks
before storm season seals the passes.

## The core verb: choose your wind layer

Altitude is not scenery here, it is the decision you make every few seconds:

- **LOW** — a genuine tailwind, but rock spires crowd the lane.
- **MID** — calm and safe, and it burns fuel the whole way.
- **HIGH** — the storm tailwind, fastest of all, while ice creeps over the wings.

Hold **SPACE** to dive and store momentum; let go and the plane surges up
into the next layer. Good flying is mostly timing that trade.

## The season

Six sorties across three regions — Dawn Terraces, Mist Narrows, Storm
Season. Every sortie runs the same honest loop: thread the lantern rings,
drop the cargo over the station dock, meet the storm front and choose
(detour safe, or punch through for double score), then put her down on the
lit runway for an S/A/B/C grade. Between sorties the station crew fits one
of three offered refits from a pool of twelve — de-ice boots, a wind sail,
a magnet winch, a second cargo pod and more, each changing a real number
in the flight model. A flight log and six medals track the season; a lost
sortie can simply be flown again.

## Controls

- Mouse or WASD / arrow keys — steer, climb, sink
- Hold SPACE — dive and store momentum · release — surge up a layer
- F or click — drop cargo inside the drop zone
- C — chase view / cockpit view with lit ALT·SPD·HDG·ICE gauges
- P — pause · toolbar switches English/中文 (English default) and sound

The HUD always shows ALT / SPD / HDG in large type, fuel, hull and ice
bars, a three-layer wind indicator, the current objective and route
progress with drop, storm and runway markers.

## Running it

Open `game/index.html` in a desktop browser. Plain static files, no build
step, no network requests, procedural WebAudio sound (no audio files),
progress in localStorage. Backdrops and sprites are generated paintings
applied as images; the code is split one job per file under `game/js/`
(i18n, data, state, input, wind and flight physics, world events, scoring,
renderers, screens). `main.ts` (Node 22, standard library only) copies
`game/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library in `vendor/`.

MIT licensed. Built for make.fun "Make the best flight game" (2026-12-19).
