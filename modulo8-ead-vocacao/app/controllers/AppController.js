// app/controllers/AppController.js
window.VocacaoMVC = window.VocacaoMVC || { Models: {}, Views: {}, Controllers: {} };

window.VocacaoMVC.Controllers.AppController = (function() {
  let currentRoute = 'overview';
  let currentStep = 0;
  let currentSlide = 0;
  let currentGame = 'race';
  let toastTimeout = null;

  function showToast(msg) {
    const el = document.getElementById('app-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => el.classList.remove('show'), 2800);
  }

  function updateHUD() {
    const Mod = window.VocacaoMVC.Models.ModuleModel.getModule();
    const Prog = window.VocacaoMVC.Models.ProgressModel;
    const st = Prog.getState();
    const pct = Prog.getPercent(Mod.lessons.length);
    const lvl = Prog.getLevel(st.xp);

    const header = document.getElementById('app-header');
    const topNav = document.getElementById('app-nav');
    if (header) header.innerHTML = window.VocacaoMVC.Views.LayoutView.renderHeader(Mod, st, pct, lvl);
    if (topNav) topNav.innerHTML = window.VocacaoMVC.Views.LayoutView.renderTopNav(Mod, st, currentRoute);
    bindNavigation();
  }

  function renderMain() {
    window.VocacaoMVC.Controllers.GameController.clearTimers();
    const Mod = window.VocacaoMVC.Models.ModuleModel.getModule();
    const Prog = window.VocacaoMVC.Models.ProgressModel;
    const st = Prog.getState();
    const main = document.getElementById('app-main');

    if (currentRoute === 'overview') {
      main.innerHTML = window.VocacaoMVC.Views.OverviewView.render(Mod, st);
    } else if (currentRoute === 'gamezone') {
      main.innerHTML = window.VocacaoMVC.Views.GameZoneView.render(currentGame);
      bindGameTabs();
      window.VocacaoMVC.Controllers.GameController.mount(
        currentGame,
        (pts) => { Prog.addXP(pts); updateHUD(); },
        showToast
      );
    } else {
      const lesson = window.VocacaoMVC.Models.ModuleModel.getLessonById(currentRoute);
      main.innerHTML = window.VocacaoMVC.Views.LessonView.render(lesson, currentStep, currentSlide, st, Mod);
      bindLessonNav(lesson);
      window.VocacaoMVC.Controllers.LessonController.mount(
        lesson,
        (rerenderMain) => {
          updateHUD();
          if (rerenderMain) renderMain();
        },
        showToast
      );
    }
    bindNavigation();
  }

  function bindNavigation() {
    document.querySelectorAll('[data-route]').forEach(el => {
      el.onclick = (e) => {
        e.preventDefault();
        const next = el.dataset.route;
        if (next !== currentRoute) {
          currentRoute = next;
          currentStep = 0;
          currentSlide = 0;
        }
        updateHUD();
        renderMain();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    });

    const muteBtn = document.getElementById('btn-toggle-mute');
    if (muteBtn) {
      muteBtn.onclick = () => {
        const muted = window.VocacaoMVC.Models.ProgressModel.toggleMute();
        showToast(muted ? '🔇 Sons dos jogos silenciados' : '🔊 Sons dos jogos ativados');
        updateHUD();
      };
    }

    const resetBtn = document.getElementById('btn-reset-progress');
    if (resetBtn) {
      resetBtn.onclick = () => {
        window.VocacaoMVC.Models.ProgressModel.reset();
        showToast('↺ Progresso local zerado!');
        updateHUD();
        renderMain();
      };
    }
  }

  function bindLessonNav(lesson) {
    document.querySelectorAll('.step-tab[data-step]').forEach(tab => {
      tab.onclick = () => {
        currentStep = Number(tab.dataset.step);
        renderMain();
      };
    });

    const prevStep = document.getElementById('btn-prev-step');
    const nextStep = document.getElementById('btn-next-step');
    if (prevStep) prevStep.onclick = () => { if (currentStep > 0) { currentStep--; renderMain(); } };
    if (nextStep) nextStep.onclick = () => { if (currentStep < 4) { currentStep++; renderMain(); } };

    const prevSlide = document.getElementById('btn-slide-prev');
    const nextSlide = document.getElementById('btn-slide-next');
    if (prevSlide) prevSlide.onclick = () => { if (currentSlide > 0) { currentSlide--; renderMain(); } };
    if (nextSlide) nextSlide.onclick = () => { if (currentSlide < lesson.slides.length - 1) { currentSlide++; renderMain(); } };
  }

  function bindGameTabs() {
    document.querySelectorAll('.step-tab[data-game]').forEach(tab => {
      tab.onclick = () => {
        currentGame = tab.dataset.game;
        renderMain();
      };
    });
  }

  function init() {
    updateHUD();
    renderMain();
  }

  return { init };
})();

document.addEventListener('DOMContentLoaded', () => {
  window.VocacaoMVC.Controllers.AppController.init();
});
