// app/views/GameZoneView.js
window.VocacaoMVC = window.VocacaoMVC || { Models: {}, Views: {}, Controllers: {} };

window.VocacaoMVC.Views.GameZoneView = {
  render(activeGame) {
    const games = [
      { id: 'race', label: '🏎️ Corrida do Storytelling' },
      { id: 'crossword', label: '🧩 Palavra Cruzada' },
      { id: 'memory', label: '🃏 Jogo da Memória' },
      { id: 'checkers', label: '♟️ Dama do Pitch Executivo' }
    ];

    const tabs = games.map(g => `
      <button class="step-tab ${activeGame === g.id ? 'active' : ''}" data-game="${g.id}">${g.label}</button>
    `).join('');

    const pagerHtml = window.VocacaoMVC.Views.LayoutView.renderModulePager(3, 4, 'aula-47', null, 'Game Zone • 4 Jogos');

    return `
      ${pagerHtml}
      <section class="section-card">
        <div class="lesson-header">
          <div>
            <div class="pill-row">
              <span class="pill pill-amarelo">Arena Gamificada • Módulo 8 EAD</span>
              <span class="pill pill-rosa">POWER BI DESKTOP (GRATUITO)</span>
            </div>
            <h2>🎮 Game Zone — Aprenda Jogando!</h2>
            <p style="margin:0; color:var(--voc-texto-suave);">Escolha um dos 4 jogos criativos abaixo para treinar fórmulas, referências ($) e funções divertindo-se e acumulando XP.</p>
          </div>
          <button class="btn btn-outline btn-sm" data-route="overview">← Início do Módulo</button>
        </div>

        <div class="step-tabs">${tabs}</div>
        <div class="game-arena" id="game-stage"></div>
      </section>
    `;
  }
};
