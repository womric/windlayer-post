// The 12 refits. `fx` keys are summed by WP.mods() in state.js and every one
// changes a real number in the flight model — no cosmetic upgrades.
WP.REFITS = [
  { id: 'tank',   glyph: '⛽', name: { en: 'Long-Range Tank', zh: '长航程油箱' },
    desc: { en: '+35 max fuel', zh: '燃油上限 +35' }, fx: { fuelMax: 35 } },
  { id: 'boots',  glyph: '❄', name: { en: 'De-Ice Boots', zh: '除冰套' },
    desc: { en: 'Ice builds 55% slower', zh: '结冰速度 −55%' }, fx: { iceRate: -0.55 } },
  { id: 'sail',   glyph: '⛵', name: { en: 'Wind Sail', zh: '借风帆翼' },
    desc: { en: '+22% tailwind in every layer', zh: '各风层顺风 +22%' }, fx: { tailwind: 0.22 } },
  { id: 'winch',  glyph: '◎', name: { en: 'Magnet Winch', zh: '磁力绞车' },
    desc: { en: 'Cargo drop zone 80% wider', zh: '投送区宽度 +80%' }, fx: { dropZone: 0.8 } },
  { id: 'pod',    glyph: '✉', name: { en: 'Second Cargo Pod', zh: '第二货舱' },
    desc: { en: 'Cargo score +60%', zh: '货物得分 +60%' }, fx: { cargoScore: 0.6 } },
  { id: 'ribs',   glyph: '⬢', name: { en: 'Reinforced Ribs', zh: '加强翼肋' },
    desc: { en: '+30 max hull, spire hits softer', zh: '机体上限 +30，撞击更轻' }, fx: { hullMax: 30, spireSoft: 0.4 } },
  { id: 'gyro',   glyph: '✦', name: { en: 'Lantern Gyro', zh: '灯笼陀螺仪' },
    desc: { en: 'Ring score +50%, steadier in ice', zh: '穿环得分 +50%，结冰更稳' }, fx: { ringScore: 0.5, iceSteady: 0.5 } },
  { id: 'sipper', glyph: '♨', name: { en: 'Fuel Sipper', zh: '省油化油器' },
    desc: { en: 'Fuel burn −30% in all layers', zh: '各层油耗 −30%' }, fx: { fuelBurn: -0.3 } },
  { id: 'spring', glyph: '↟', name: { en: 'Surge Springs', zh: '跃升弹簧' },
    desc: { en: 'Dive-surge climbs 45% higher', zh: '俯冲跃升高度 +45%' }, fx: { surge: 0.45 } },
  { id: 'skids',  glyph: '≋', name: { en: 'Water Skids', zh: '水上滑橇' },
    desc: { en: 'Landing score +70%', zh: '降落得分 +70%' }, fx: { landingScore: 0.7 } },
  { id: 'crew',   glyph: '⚒', name: { en: 'Station Crew', zh: '驿站机组' },
    desc: { en: 'Repair 25 hull between sorties', zh: '出击间修复机体 25' }, fx: { repair: 25 } },
  { id: 'charm',  glyph: '☀', name: { en: 'Storm Charm', zh: '镇风符' },
    desc: { en: 'Punch-through bonus +50% more', zh: '硬闯加成再 +50%' }, fx: { stormBonus: 0.5 } }
];
WP.refitById = function (id) { return WP.REFITS.find(r => r.id === id); };
