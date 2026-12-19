// Campaign persistence in localStorage; silently no-ops where unavailable
// (file:// in some browsers, private mode, the headless screenshot run).
WP.save = function () {
  try {
    const S = WP.S;
    localStorage.setItem('windlayer-post', JSON.stringify({
      sortieIdx: S.sortieIdx, owned: S.owned, log: S.log, medals: S.medals,
      totalScore: S.totalScore, bestGrade: S.bestGrade, lang: S.lang, sound: S.sound
    }));
  } catch (e) { /* offline static game: saving is a bonus, never a blocker */ }
};
WP.load = function () {
  try {
    const raw = localStorage.getItem('windlayer-post');
    if (!raw) return;
    const d = JSON.parse(raw), S = WP.S;
    if (typeof d.sortieIdx === 'number') S.sortieIdx = Math.min(5, Math.max(0, d.sortieIdx));
    if (Array.isArray(d.owned)) S.owned = d.owned.filter(id => WP.refitById(id));
    if (Array.isArray(d.log)) S.log = d.log.slice(-12);
    if (Array.isArray(d.medals)) S.medals = d.medals;
    if (typeof d.totalScore === 'number') S.totalScore = d.totalScore;
    S.bestGrade = d.bestGrade || null;
    if (d.lang === 'zh' || d.lang === 'en') S.lang = d.lang;
    if (typeof d.sound === 'boolean') S.sound = d.sound;
  } catch (e) { /* fresh season */ }
};
WP.resetSeason = function () {
  const S = WP.S;
  S.sortieIdx = 0; S.owned = []; S.log = []; S.medals = [];
  S.totalScore = 0; S.bestGrade = null; S.result = null;
  WP.save();
};
