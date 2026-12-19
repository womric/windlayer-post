// Bilingual string table. English is the default; the toolbar toggles 中文.
window.WP = window.WP || {};
WP.STR = {
  en: {
    subtitle: '6 SORTIES · 3 WIND LAYERS · 12 REFITS · 3 REGIONS',
    tagline: 'Ride the wind layers. Deliver the mail before the storm season closes the sky.',
    takeoff: 'TAKE OFF', continueSortie: 'SORTIE', of: 'OF', cargo: 'CARGO', route: 'ROUTE',
    controls1: 'Steer: mouse / WASD / arrows', controls2: 'Hold SPACE to dive — release to surge up a layer',
    controls3: 'F or click: drop cargo · C: cockpit · P: pause',
    low: 'LOW', mid: 'MID', high: 'HIGH',
    lowDesc: 'tailwind · rock spires', midDesc: 'steady · burns fuel', highDesc: 'storm tailwind · icing',
    fuel: 'FUEL', hull: 'HULL', ice: 'ICE', objective: 'OBJECTIVE',
    objRings: 'Thread the lantern rings', objDrop: 'Drop cargo over the station', objStorm: 'Storm front ahead',
    objLand: 'Land on the lit runway', objDone: 'Route complete',
    promptDrop: 'DROP ZONE — press F to release cargo', promptLand: 'Descend to LOW, centre up, ease off the speed',
    promptDive: 'Diving… release SPACE to surge', ring: 'RING', spireHit: 'SPIRE STRIKE!', cargoHit: 'CARGO DELIVERED',
    cargoMiss: 'Cargo missed the station', goAround: 'Too high / off line — go around!',
    stormTitle: 'STORM FRONT', stormSub: 'The last pass is sealed in cloud. Choose your line, pilot.',
    detour: 'DETOUR', detourDesc: 'Swing wide around the front. Safe, but burns extra fuel and time.',
    punch: 'PUNCH THROUGH', punchDesc: 'Ride the storm tailwind. Double score from here — ice and turbulence included.',
    debrief: 'FLIGHT DEBRIEF', score: 'SCORE', rings: 'Rings threaded', cargoScore: 'Cargo drop',
    landing: 'Landing', condition: 'Hull & fuel left', stormBonus: 'Storm bonus', total: 'Season total',
    log: 'FLIGHT LOG', medals: 'MEDALS', next: 'TO THE REFIT BAY', finish: 'FINISH THE SEASON',
    refitTitle: 'REFIT BAY', refitSub: 'The station crew can fit one upgrade before the next sortie.',
    failed: 'SORTIE LOST', failFuel: 'The tanks ran dry above the cloud sea.', failHull: 'The airframe gave up. The station boat fished you out.',
    retry: 'FLY IT AGAIN', seasonDone: 'SEASON COMPLETE', restart: 'NEW SEASON',
    paused: 'PAUSED — P to resume', speedUnit: 'KT', altUnit: 'FT',
    seasonLog: 'Season log', bestGrade: 'Best grade'
  },
  zh: {
    subtitle: '6 次出击 · 3 层风带 · 12 种改装 · 3 大区域',
    tagline: '借风层之力赶路，在风暴季封天之前把邮件送到。',
    takeoff: '起飞', continueSortie: '出击', of: '/', cargo: '货物', route: '航线',
    controls1: '转向：鼠标 / WASD / 方向键', controls2: '按住空格俯冲蓄势——松开跃升一层风带',
    controls3: 'F 或点击：投送货物 · C：驾驶舱 · P：暂停',
    low: '低空', mid: '中空', high: '高空',
    lowDesc: '顺风 · 岩柱林立', midDesc: '平稳 · 持续耗油', highDesc: '风暴顺风 · 机翼结冰',
    fuel: '燃油', hull: '机体', ice: '结冰', objective: '当前目标',
    objRings: '穿过灯笼环', objDrop: '在驿站上空投送货物', objStorm: '前方风暴锋面',
    objLand: '降落在点亮的跑道上', objDone: '航线完成',
    promptDrop: '投送区——按 F 放下货物', promptLand: '降到低空、保持居中、放慢速度',
    promptDive: '俯冲蓄势中……松开空格跃升', ring: '穿环', spireHit: '撞上岩柱！', cargoHit: '货物送达',
    cargoMiss: '货物错过了驿站', goAround: '太高或偏线——复飞一圈！',
    stormTitle: '风暴锋面', stormSub: '最后一道山口已被云层封死。选你的航线吧，飞行员。',
    detour: '绕行', detourDesc: '绕开锋面，安全，但多烧燃油、多花时间。',
    punch: '硬闯', punchDesc: '乘风暴顺风直冲。此后得分翻倍——结冰与颠簸一并奉上。',
    debrief: '飞行简报', score: '得分', rings: '穿环', cargoScore: '货物投送',
    landing: '降落', condition: '机体与燃油余量', stormBonus: '风暴加成', total: '赛季总分',
    log: '飞行日志', medals: '勋章', next: '前往改装舱', finish: '完成本季',
    refitTitle: '改装舱', refitSub: '驿站机组能在下次出击前装上一件改装。',
    failed: '出击失败', failFuel: '油箱在云海上空见了底。', failHull: '机体撑不住了，驿站的船把你捞了起来。',
    retry: '重新出击', seasonDone: '赛季完成', restart: '新赛季',
    paused: '已暂停——按 P 继续', speedUnit: '节', altUnit: '英尺',
    seasonLog: '赛季日志', bestGrade: '最佳评级'
  }
};
WP.t = function (key) {
  const lang = (WP.S && WP.S.lang) || 'en';
  return (WP.STR[lang] && WP.STR[lang][key]) || WP.STR.en[key] || key;
};
WP.pick = function (pair) { // pair = {en, zh}
  return pair[(WP.S && WP.S.lang) || 'en'] || pair.en;
};
