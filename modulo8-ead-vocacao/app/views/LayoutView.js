// app/views/LayoutView.js
window.VocacaoMVC = window.VocacaoMVC || { Models: {}, Views: {}, Controllers: {} };

window.VocacaoMVC.Views.LayoutView = {
  renderHeader(mod, progressState, percent, level) {
    return `
      <div class="header-inner">
        <div class="brand-group">
          <a href="#overview" class="brand-logo-wrap" data-route="overview" aria-label="Vocação EAD Início">
            <img src="${mod.assets.logo}" alt="Logotipo oficial da ONG Vocação" class="brand-logo-img" />
          </a>
          <span class="brand-sub">EAD • ${mod.course} • Módulo ${mod.number}</span>
        </div>

        <div class="hud-stats">
          <span class="hud-pill xp" id="hud-xp">⚡ ${progressState.xp} XP</span>
          <span class="hud-pill" id="hud-level">${level}</span>
          <div class="progress-wrap" aria-label="Progresso do módulo">
            <span id="hud-pct">Progresso: ${percent}%</span>
            <div class="progress-track">
              <div class="progress-fill" id="hud-bar" style="width:${percent}%"></div>
            </div>
          </div>
          <button class="hud-icon-btn" id="btn-toggle-mute" title="${progressState.muted ? 'Ativar sons dos jogos' : 'Silenciar sons dos jogos'}" aria-label="Som">${progressState.muted ? '🔇' : '🔊'}</button>
          <button class="hud-icon-btn" id="btn-reset-progress" title="Resetar progresso local" aria-label="Resetar progresso">↺</button>
        </div>
      </div>
    `;
  },

  renderTopNav(mod, progressState, currentRoute) {
    const lessonPills = mod.lessons.map(l => {
      const active = currentRoute === l.id ? 'active' : '';
      const completed = progressState.completedLessons.includes(l.id) ? 'completed' : '';
      return `
        <button class="top-nav-pill ${active} ${completed}" data-route="${l.id}" title="${l.title}">
          <span class="pill-dot">${completed ? '✓' : l.number}</span>
          <span>Aula ${l.number} (EAD · ${l.hours})</span>
        </button>
      `;
    }).join('');

    return `
      <div class="module-nav-inner">
        <button class="top-nav-pill ${currentRoute === 'overview' ? 'active' : ''}" data-route="overview">
          <span>🏠 Início</span>
        </button>
        ${lessonPills}
        <button class="top-nav-pill game-pill ${currentRoute === 'gamezone' ? 'active' : ''}" data-route="gamezone">
          <span>🎮 Game Zone (4 Jogos)</span>
        </button>
      </div>
    `;
  },

  renderModulePager(currentIndex, totalParts, prevRoute, nextRoute, badgeLabel) {
    return `
      <div class="module-pager">
        <div class="pager-status">
          <span class="pill pill-verde">${badgeLabel}</span>
          <span class="pager-count">Parte ${currentIndex + 1} de ${totalParts}</span>
        </div>
        <div class="pager-actions">
          <button class="btn btn-outline btn-sm" ${prevRoute ? `data-route="${prevRoute}"` : 'disabled'}>← Anterior</button>
          <button class="btn btn-dark btn-sm" ${nextRoute ? `data-route="${nextRoute}"` : 'disabled'}>Próxima →</button>
        </div>
      </div>
    `;
  }
};
