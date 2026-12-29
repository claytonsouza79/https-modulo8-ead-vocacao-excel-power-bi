// app/models/ProgressModel.js
window.VocacaoMVC = window.VocacaoMVC || { Models: {}, Views: {}, Controllers: {} };

window.VocacaoMVC.Models.ProgressModel = (function() {
  const STORAGE_KEY = 'vocacao_ead_mod8_only_v1';
  const defaultState = {
    xp: 0,
    completedLessons: [],
    badges: [],
    doneKeys: {},
    muted: false
  };

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      return Object.assign(JSON.parse(JSON.stringify(defaultState)), JSON.parse(raw));
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function getState() { return state; }

  function addXP(pts) {
    state.xp += pts;
    save();
  }

  function markOnce(key, pts) {
    if (state.doneKeys[key]) return false;
    state.doneKeys[key] = true;
    if (pts) state.xp += pts;
    save();
    return true;
  }

  function unlockBadge(badgeId) {
    if (!state.badges.includes(badgeId)) {
      state.badges.push(badgeId);
      save();
      return true;
    }
    return false;
  }

  function completeLesson(lessonId, badgeId) {
    let newly = false;
    if (!state.completedLessons.includes(lessonId)) {
      state.completedLessons.push(lessonId);
      state.xp += 120;
      newly = true;
    }
    if (badgeId) unlockBadge(badgeId);
    save();
    return newly;
  }

  function toggleMute() {
    state.muted = !state.muted;
    save();
    return state.muted;
  }

  function reset() {
    state = JSON.parse(JSON.stringify(defaultState));
    save();
  }

  function getPercent(totalLessons) {
    const lessonPart = (state.completedLessons.length / totalLessons) * 60;
    const badgePart = Math.min(40, (state.badges.length / 6) * 40);
    return Math.min(100, Math.round(lessonPart + badgePart));
  }

  function getLevel(xp) {
    if (xp >= 800) return '🏆 Mestre Excel';
    if (xp >= 450) return '🚀 Analista Jr.';
    if (xp >= 200) return '⚡ Praticante';
    return '🧭 Explorador(a)';
  }

  return { getState, addXP, markOnce, unlockBadge, completeLesson, toggleMute, reset, getPercent, getLevel };
})();
