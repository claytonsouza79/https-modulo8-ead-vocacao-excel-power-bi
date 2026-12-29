// app/views/LessonView.js
window.VocacaoMVC = window.VocacaoMVC || { Models: {}, Views: {}, Controllers: {} };

window.VocacaoMVC.Views.LessonView = {
  render(lesson, stepIndex, slideIndex, progressState, mod) {
    const steps = [
      { id: 0, label: '🔥 1. Ativação' },
      { id: 1, label: '🃏 2. Cards & Slides' },
      { id: 2, label: '🧪 3. Simulador ao Vivo' },
      { id: 3, label: '❓ 4. Quiz Prático' },
      { id: 4, label: '🛠️ 5. Mão na Massa & Entrega' }
    ];

    const tabsHtml = steps.map(s => `
      <button class="step-tab ${stepIndex === s.id ? 'active' : ''}" data-step="${s.id}">${s.label}</button>
    `).join('');

    const isDone = progressState.completedLessons.includes(lesson.id);
    const partIndex = lesson.id === 'aula-44' ? 1 : 2;
    const prevRoute = lesson.id === 'aula-44' ? 'overview' : 'aula-44';
    const nextRoute = lesson.id === 'aula-44' ? 'aula-47' : 'gamezone';
    const pagerHtml = window.VocacaoMVC.Views.LayoutView.renderModulePager(partIndex, 4, prevRoute, nextRoute, `Aula ${lesson.number} • EAD`);

    let bodyHtml = '';
    if (stepIndex === 0) bodyHtml = this.renderActivation(lesson);
    if (stepIndex === 1) bodyHtml = this.renderCardsSlides(lesson, slideIndex);
    if (stepIndex === 2) bodyHtml = this.renderSimulator(lesson);
    if (stepIndex === 3) bodyHtml = this.renderQuiz(lesson, progressState);
    if (stepIndex === 4) bodyHtml = this.renderPractice(lesson, isDone);

    return `
      ${pagerHtml}
      <section class="section-card">
        <div class="lesson-header">
          <div>
            <div class="pill-row">
              <span class="pill pill-azul">Módulo 8 • Aula ${lesson.number}</span>
              <span class="pill pill-amarelo">${lesson.modality} • ${lesson.hours}</span>
              <span class="pill pill-rosa">Bloom: ${lesson.bloom}</span>
              ${isDone ? '<span class="pill pill-verde">✓ Concluída</span>' : ''}
            </div>
            <h2>${lesson.title}</h2>
            <p style="margin:0; color:var(--voc-texto-suave);"><strong>Objetivo:</strong> ${lesson.objective}</p>
          </div>
          <button class="btn btn-outline btn-sm" data-route="overview">← Início do Módulo</button>
        </div>

        <div class="step-tabs" role="tablist">${tabsHtml}</div>
        <div id="lesson-step-content">${bodyHtml}</div>

        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:22px; padding-top:16px; border-top:1px solid var(--voc-borda);">
          <button class="btn btn-outline btn-sm" id="btn-prev-step" ${stepIndex === 0 ? 'disabled' : ''}>← Etapa anterior</button>
          <span style="font-size:0.84rem; font-weight:700; color:var(--voc-texto-suave);">Etapa ${stepIndex + 1} de ${steps.length}</span>
          <button class="btn btn-dark btn-sm" id="btn-next-step" ${stepIndex === steps.length - 1 ? 'disabled' : ''}>Próxima etapa →</button>
        </div>
      </section>
    `;
  },

  renderActivation(lesson) {
    const topicsHtml = lesson.topics.map(t => `<li>${t}</li>`).join('');
    return `
      <div class="activation-hero">
        <div>
          <span class="pill pill-turquesa" style="margin-bottom:8px;">Mapa Rápido da Aula ${lesson.number}</span>
          <h3 style="margin:0 0 10px; color:var(--voc-branco);">O que você vai dominar agora</h3>
          <ul style="margin:0; padding-left:18px; color:var(--voc-azul-claro); font-size:0.93rem; line-height:1.6;">
            ${topicsHtml}
          </ul>
        </div>
        <div class="activation-callout">
          <span class="pill pill-amarelo">⚡ Dica da Trilha EAD</span>
          <p style="margin:8px 0 0; font-size:0.88rem; color:var(--voc-azul-claro);">
            Tente pensar na solução do desafio abaixo antes de revelar a resposta. Ao completar as 5 abas, você desbloqueia a conquista da Aula ${lesson.number}!
          </p>
        </div>
      </div>

      <div class="card" style="margin-top:18px; border-left:5px solid var(--voc-amarelo);">
        <span class="pill pill-amarelo">🔥 Ativação & Realidade Jovem</span>
        <h3>${lesson.activation.title}</h3>
        <p style="color:var(--voc-texto);">${lesson.activation.scenario}</p>
        <div style="background:#eef8fc; padding:14px; border-radius:10px; margin-top:12px;">
          <strong>Pergunta disparadora:</strong> ${lesson.activation.challengeQuestion}
          <div style="margin-top:10px;">
            <button class="btn btn-dark btn-sm" id="btn-reveal-activation">💡 Ver resposta explicada (+25 XP)</button>
          </div>
          <div id="activation-answer" style="display:none;" class="feedback-box feedback-ok">
            ${lesson.activation.challengeAnswer}
          </div>
        </div>
      </div>
    `;
  },

  renderCardsSlides(lesson, slideIndex) {
    const cardsHtml = lesson.cards.map(c => `
      <div class="card">
        <span class="pill pill-azul">${c.tag}</span>
        <h3>${c.title}</h3>
        <p>${c.body}</p>
      </div>
    `).join('');

    const slide = lesson.slides[slideIndex] || lesson.slides[0];
    return `
      <h3 style="margin:0 0 12px; color:var(--voc-azul-profundo);">🃏 Cards de Conceitos-Chave</h3>
      <div class="cards-grid" style="margin-bottom:22px;">${cardsHtml}</div>

      <h3 style="margin:0 0 12px; color:var(--voc-azul-profundo);">📽️ Slides Didáticos (POWER BI DESKTOP (GRATUITO) — Docs Microsoft)</h3>
      <div class="slide-deck">
        <div class="slide-topbar">
          <span>Aula ${lesson.number} — ${lesson.title}</span>
          <span>Slide ${slideIndex + 1} / ${lesson.slides.length}</span>
        </div>
        <div class="slide-body">
          <h4>${slide.title}</h4>
          <p>${slide.text}</p>
          <div class="slide-formula-box">${slide.formula}</div>
          <p style="margin:0; font-size:0.88rem; color:var(--voc-texto-suave);"><strong>💡 Olho clínico:</strong> ${slide.tip}</p>
        </div>
        <div class="slide-controls">
          <button class="btn btn-outline btn-sm" id="btn-slide-prev" ${slideIndex === 0 ? 'disabled' : ''}>← Slide anterior</button>
          <button class="btn btn-dark btn-sm" id="btn-slide-next" ${slideIndex === lesson.slides.length - 1 ? 'disabled' : ''}>Próximo slide →</button>
        </div>
      </div>
    `;
  },

  renderSimulator(lesson) {
    if (lesson.simType === 'storytelling') {
      return `
        <h3 style="margin:0 0 8px; color:var(--voc-azul-profundo);">🧪 Estúdio de Storytelling: Relatório Genérico vs. Destaque Seletivo</h3>
        <p style="margin:0 0 14px; color:var(--voc-texto-suave); font-size:0.92rem;">
          Alterne entre o <strong>Relatório Comum</strong> e a versão com <strong>Storytelling (Título de Insight + Destaque Seletivo + Recomendação)</strong>!
        </p>
        <div class="excel-sim">
          <div class="excel-toolbar">
            <button class="btn btn-sm btn-ghost" id="m8-st-old">📄 Relatório Genérico</button>
            <button class="btn btn-sm btn-primary" id="m8-st-new">✨ Aplicar Storytelling com Dados</button>
          </div>
          <div style="padding:16px; background:#fff;" id="m8-st-stage"></div>
        </div>
      `;
    }
    return `
      <h3 style="margin:0 0 8px; color:var(--voc-azul-profundo);">🧪 Rubrica de Qualidade + Montador de Pitch (4 Minutos)</h3>
      <p style="margin:0 0 14px; color:var(--voc-texto-suave); font-size:0.92rem;">
        Ajuste as notas da <strong>Rubrica Oficial (0 a 10)</strong> para avaliar um dashboard e visualize a estrutura cronometrada do seu <strong>Pitch de 4 minutos</strong>!
      </p>
      <div class="excel-sim" style="padding:16px; background:#fff;" id="m8-pitch-stage"></div>
    `;
  },

  renderQuiz(lesson, progressState) {
    const items = lesson.quiz.map((q, idx) => {
      const opts = q.opts.map((opt, oIdx) => `
        <button class="quiz-opt" data-qidx="${idx}" data-oidx="${oIdx}">${String.fromCharCode(65 + oIdx)}) ${opt}</button>
      `).join('');
      return `
        <div class="quiz-card">
          <div class="pill-row"><span class="pill pill-azul">Questão ${idx + 1}</span></div>
          <strong style="display:block; margin-bottom:6px;">${q.q}</strong>
          <div class="quiz-opts">${opts}</div>
          <div id="quiz-fb-${idx}"></div>
        </div>
      `;
    }).join('');
    return `
      <h3 style="margin:0 0 12px; color:var(--voc-azul-profundo);">❓ Quiz Prático da Aula ${lesson.number} (+30 XP por acerto)</h3>
      ${items}
    `;
  },

  renderPractice(lesson, isDone) {
    const stepsHtml = lesson.practice.steps.map((s, i) => `
      <label class="check-item">
        <input type="checkbox" class="practice-chk" data-pidx="${i}" />
        <span>${s}</span>
      </label>
    `).join('');

    const docsHtml = lesson.docs.map(d => `
      <li><a href="${d.url}" target="_blank" rel="noopener noreferrer" style="color:var(--voc-azul-profundo); font-weight:700;">${d.label} ↗</a></li>
    `).join('');

    return `
      <h3 style="margin:0 0 10px; color:var(--voc-azul-profundo);">🛠️ Atividade Prática Guiada — <code>${lesson.practice.fileName}</code></h3>
      <p style="margin:0 0 14px; color:var(--voc-texto-suave); font-size:0.92rem;">Marque cada etapa conforme for executando no POWER BI DESKTOP (GRATUITO):</p>
      <div>${stepsHtml}</div>

      <div class="card" style="margin-top:16px; border-left:5px solid var(--voc-turquesa);">
        <span class="pill pill-turquesa">💬 Socializar no Fórum da Turma</span>
        <p style="margin-top:8px; color:var(--voc-texto);">${lesson.practice.forumPrompt}</p>
      </div>

      <div class="card" style="margin-top:16px;">
        <span class="pill pill-azul">📚 Documentação Oficial Microsoft (POWER BI DESKTOP (GRATUITO))</span>
        <ul style="margin:10px 0 0; padding-left:18px; font-size:0.9rem;">${docsHtml}</ul>
      </div>

      <div style="margin-top:18px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; background:#e6fbff; padding:16px; border-radius:14px; border:1.5px solid var(--voc-turquesa);">
        <div>
          <strong style="color:var(--voc-azul-profundo);">Pronto para concluir a Aula ${lesson.number}?</strong>
          <div style="font-size:0.86rem; color:var(--voc-texto-suave);">Ao concluir, você ganha +120 XP e desbloqueia a conquista oficial desta aula.</div>
        </div>
        <button class="btn btn-primary" id="btn-complete-lesson">${isDone ? '✓ Aula Concluída!' : '🏆 Concluir Aula (+120 XP)'}</button>
      </div>
    `;
  }
};
