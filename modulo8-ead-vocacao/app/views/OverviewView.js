// app/views/OverviewView.js
window.VocacaoMVC = window.VocacaoMVC || { Models: {}, Views: {}, Controllers: {} };

window.VocacaoMVC.Views.OverviewView = {
  render(mod, progressState) {
    const cardsHtml = mod.lessons.map(l => {
      const done = progressState.completedLessons.includes(l.id);
      return `
        <article class="card card-interactive">
          <div class="pill-row">
            <span class="pill pill-azul">Aula ${l.number}</span>
            <span class="pill pill-amarelo">${l.modality} • ${l.hours}</span>
            ${done ? '<span class="pill pill-verde">✓ Concluída</span>' : ''}
          </div>
          <h3>${l.title}</h3>
          <p>${l.objective}</p>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-top:14px;">
            <span style="font-size:0.78rem; font-weight:700; color:var(--voc-texto-suave);">Bloom: ${l.bloom}</span>
            <button class="btn btn-dark btn-sm" data-route="${l.id}">${done ? 'Revisar aula' : 'Abrir aula →'}</button>
          </div>
        </article>
      `;
    }).join('');

    const badgesHtml = mod.badges.map(b => {
      const unlocked = progressState.badges.includes(b.id) ? 'unlocked' : '';
      return `<span class="badge-chip ${unlocked}" title="${b.desc}">${b.icon} ${b.name}</span>`;
    }).join('');

    const pagerHtml = window.VocacaoMVC.Views.LayoutView.renderModulePager(0, 4, null, 'aula-44', 'Módulo 8 • EAD');

    return `
      <section class="hero-card">
        <div>
          <div class="pill-row">
            <span class="pill pill-turquesa">MÓDULO 8 • SOMENTE EAD</span>
            <span class="pill pill-amarelo">GAMIFICADA • META ${mod.xpGoal} XP</span>
            <span class="pill pill-rosa">POWER BI DESKTOP (GRATUITO)</span>
          </div>
          <h1>${mod.title}</h1>
          <p>${mod.subtitle}</p>
          <div class="slogan-bar">
            <span>Onde</span>
            <span class="slogan-box-potencial">potencial</span>
            <span>encontra</span>
            <span class="slogan-box-caminho">caminho</span>
          </div>
          <div class="hero-meta">
            <span>🎯 ${mod.audience}</span>
            <span>⏱️ ${mod.totalHours} (${mod.totalLessons} missões EAD)</span>
            <span>🎮 4 jogos interativos</span>
          </div>
          <div class="hero-actions">
            <button class="btn btn-primary" data-route="aula-44">🚀 Começar pela Aula 44 (EAD)</button>
            <button class="btn btn-ghost" data-route="gamezone">🎮 Jogar na Game Zone</button>
          </div>
        </div>
        <div class="character-card">
          <img src="${mod.assets.theo}" alt="Théo Vocação incentivando a turma no Módulo 8 EAD" />
          <div class="speech-bubble">
            <strong>Théo Vocação diz:</strong> “Reta final épica! No Módulo 8 EAD você vai transformar seus dados em Storytelling visual de impacto, destacar KPIs e KRIs e montar um Pitch de 4 minutos digno de diretoria e entrevista de emprego!”
          </div>
        </div>
      </section>

      ${pagerHtml}

      <section class="section-card">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px; margin-bottom:16px;">
          <div>
            <h2 style="margin:0; color:var(--voc-azul-profundo);">Missões EAD do Módulo 8 (Conforme Ementa)</h2>
            <p style="margin:4px 0 0; color:var(--voc-texto-suave); font-size:0.92rem;">Conteúdo exclusivo da trilha EAD: Ativação do dia a dia → Cards &amp; Slides → Simulador ao vivo → Quiz → Mão na Massa.</p>
          </div>
          <button class="btn btn-amarelo btn-sm" data-route="gamezone">🏎️ Abrir 4 Jogos Interativos</button>
        </div>
        <div class="cards-grid">${cardsHtml}</div>
      </section>

      <section class="section-card">
        <h2 style="margin:0 0 8px; color:var(--voc-azul-profundo);">🖥️ Tela Real do Power BI Desktop (Gratuito): Relatório, Filtros e Visualizações</h2>
        <p style="margin:0 0 14px; color:var(--voc-texto-suave); font-size:0.92rem;">É nessa tela do <strong>Power BI Desktop gratuito</strong> que combinamos <strong>Cartões (KPI/KRI)</strong>, gráficos limpos, <strong>Segmentadores</strong> e <strong>Destaque Seletivo de Cor</strong> para contar histórias com dados nas Aulas 44 e 47.</p>
        <div style="border:2px solid var(--voc-borda); border-radius:14px; overflow:hidden; background:#fff;">
          <img src="${mod.assets.mainScreen}" alt="Tela Real do Power BI Desktop (Gratuito): Relatório, Filtros e Visualizações" style="width:100%; height:auto; display:block;" />
        </div>
      </section>

      <section class="section-card">
        <h2 style="margin:0 0 12px; color:var(--voc-azul-profundo);">💾 Salvamento Profissional, Licenças e Primeiro Emprego</h2>
        <div class="cards-grid">
          <article class="card">
            <span class="pill pill-azul" style="margin-bottom:8px;">Como salvar e entregar seu projeto</span>
            <h3>Salve em .pbix e Exporte PDF para Portfólio</h3>
            <p>No <strong>Power BI Desktop gratuito</strong>, salve seu dashboard em <code>.pbix</code> (<code>Arquivo → Salvar Como</code>) e você também pode usar <strong>Arquivo → Exportar → Exportar para PDF</strong> para mostrar seu portfólio em entrevistas sem depender de nuvem!</p>
          </article>
          <article class="card">
            <span class="pill pill-turquesa" style="margin-bottom:8px;">Licença, Custos e Publicação Corporativa</span>
            <h3>Quando Publicar na Nuvem no Trabalho (Pro / PPU)</h3>
            <p>Aqui no curso não publicamos online: entregamos o <code>.pbix</code>. Quando você estiver em uma empresa que possui licença <strong>Power BI Pro</strong> ou <strong>PPU</strong>, bastará clicar em <strong>Publicar</strong> no Power BI Desktop para enviar ao <em>Workspace</em> corporativo com segurança (nunca use 'Publicar na Web' público para dados confidenciais!).</p>
          </article>
        </div>
      </section>

      <section class="section-card">
        <h2 style="margin:0 0 10px; color:var(--voc-azul-profundo);">🏅 Suas Conquistas no Módulo 8 (${progressState.badges.length}/${mod.badges.length})</h2>
        <div class="badges-mini">${badgesHtml}</div>
      </section>
    `;
  }
};
