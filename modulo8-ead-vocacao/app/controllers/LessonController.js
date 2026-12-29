// app/controllers/LessonController.js — Módulo 8 EAD
window.VocacaoMVC = window.VocacaoMVC || { Models: {}, Views: {}, Controllers: {} };

window.VocacaoMVC.Controllers.LessonController = (function() {
  const simHelper = {
  bindSimulator(container, lesson, onStateChange, showToast) {
    if (lesson.simType === 'storytelling') {
      const stage = container.querySelector('#m8-st-stage');
      const bars = [
        { name: 'Robótica (Alerta)', val: 42, critical: true },
        { name: 'Música', val: 21, critical: false },
        { name: 'Teatro', val: 19, critical: false },
        { name: 'Fotografia', val: 18, critical: false }
      ];
      const render = (story) => {
        const title = story
          ? 'Robótica concentra 42% da evasão nas oficinas — ação urgente no turno noturno'
          : 'Evasão por Oficina (%)';
        const barsHtml = bars.map((b, i) => {
          const colors = ['#004a6d', '#00e3e6', '#edcd01', '#00e04b'];
          const bg = story ? (b.critical ? '#fd3168' : '#cbd7df') : colors[i];
          return `
            <div style="display:grid; grid-template-columns:130px 1fr 48px; align-items:center; gap:10px; margin-bottom:8px;">
              <span style="font-size:0.84rem; font-weight:${story && b.critical ? '900' : '600'};">${b.name}</span>
              <div style="background:#f1f5f8; border-radius:8px; height:22px; overflow:hidden;">
                <div style="width:${b.val * 2}%; height:100%; background:${bg}; border-radius:8px; transition:all 0.3s;"></div>
              </div>
              <strong style="font-size:0.85rem;">${b.val}%</strong>
            </div>`;
        }).join('');
        const rec = story
          ? '<div class="feedback-box feedback-ok" style="margin-top:12px;">💡 <strong>Recomendação de Ação:</strong> Abrir monitoria de reforço às quintas-feiras na oficina de Robótica (meta: reduzir KRI de evasão de 42% para abaixo de 20% em 60 dias).</div>'
          : '<div class="feedback-box feedback-err" style="margin-top:12px;">⚠️ Título genérico e muitas cores competindo pela atenção — o gestor demora para saber onde agir.</div>';
        stage.innerHTML = `<h4 style="margin:0 0 12px; color:var(--voc-azul-profundo);">${title}</h4>${barsHtml}${rec}`;
      };
      container.querySelector('#m8-st-old').addEventListener('click', () => render(false));
      container.querySelector('#m8-st-new').addEventListener('click', () => {
        render(true);
        window.VocacaoMVC.Models.ProgressModel.addXP(15);
        if (onStateChange) onStateChange(false);
      });
      render(false);
    } else {
      const stage = container.querySelector('#m8-pitch-stage');
      const criteria = [
        { id: 'c1', label: 'Precisão dos Indicadores (0–10)', val: 9 },
        { id: 'c2', label: 'Clareza Visual & Destaque (0–10)', val: 8 },
        { id: 'c3', label: 'Interatividade dos Filtros (0–10)', val: 9 },
        { id: 'c4', label: 'Narrativa & Pitch 4 min (0–10)', val: 8 }
      ];
      const render = () => {
        const total = criteria.reduce((s, c) => s + c.val, 0);
        const media = (total / 4).toFixed(1);
        stage.innerHTML = `
          <div style="display:grid; gap:10px; margin-bottom:14px;">
            ${criteria.map(c => `
              <label style="display:grid; grid-template-columns:1fr 140px 44px; align-items:center; gap:10px; font-size:0.86rem; font-weight:700;">
                <span>${c.label}</span>
                <input type="range" min="0" max="10" value="${c.val}" data-rub="${c.id}" />
                <span class="pill pill-azul" style="text-align:center;">${c.val}</span>
              </label>`).join('')}
          </div>
          <div class="feedback-box ${total >= 32 ? 'feedback-ok' : 'feedback-err'}" style="margin-bottom:12px;">
            <strong>Nota Geral da Rubrica:</strong> ${total}/40 (Média ${media}) — ${total >= 32 ? 'Excelente! Dashboard pronto para o Pitch da Aula 48 ✓' : 'Revise os critérios abaixo de 8 antes da entrega final.'}
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(160px,1fr)); gap:8px; font-size:0.8rem;">
            <div style="padding:8px; background:#f4fafc; border-radius:8px;"><strong>1. Contexto (30s)</strong><br/>Qual dor de negócio estamos resolvendo?</div>
            <div style="padding:8px; background:#f4fafc; border-radius:8px;"><strong>2. Insight (1 min)</strong><br/>Mostrar KPIs e KRI principal.</div>
            <div style="padding:8px; background:#f4fafc; border-radius:8px;"><strong>3. Demo (1m30)</strong><br/>Clicar em 2 filtros provando a causa.</div>
            <div style="padding:8px; background:#f4fafc; border-radius:8px;"><strong>4. Ação (1 min)</strong><br/>Sugerimos fazer X para ganhar Y.</div>
          </div>`;
        stage.querySelectorAll('input[data-rub]').forEach(inp => {
          inp.addEventListener('change', () => {
            const c = criteria.find(x => x.id === inp.dataset.rub);
            if (c) c.val = Number(inp.value);
            render();
            window.VocacaoMVC.Models.ProgressModel.addXP(10);
            if (onStateChange) onStateChange(false);
          });
        });
      };
      render();
    }
  }
  };

  function mount(lesson, onStateChange, showToast) {
    const Prog = window.VocacaoMVC.Models.ProgressModel;

    const btnReveal = document.getElementById('btn-reveal-activation');
    if (btnReveal) {
      btnReveal.onclick = () => {
        const ans = document.getElementById('activation-answer');
        if (ans) ans.style.display = 'block';
        if (Prog.markOnce(`${lesson.id}_act`, 25)) {
          showToast('💡 Boa reflexão! +25 XP');
          onStateChange(false);
        }
      };
    }

    // Slides
    let slideIdx = 0;
    const slides = lesson.slides || [];
    const slideStage = document.getElementById('slide-stage');
    const slideCounter = document.getElementById('slide-counter');
    const renderSlide = () => {
      if (!slideStage || !slides.length) return;
      const s = slides[slideIdx];
      slideStage.innerHTML = `
        <h4 style="margin:0 0 8px; color:var(--voc-azul-profundo);">${s.title}</h4>
        <p style="margin:0 0 10px;">${s.text}</p>
        <div class="formula-pill">${s.formula}</div>
        <p style="margin:10px 0 0; font-size:0.84rem; color:var(--voc-texto-suave);">💡 ${s.tip}</p>
      `;
      if (slideCounter) slideCounter.textContent = `Slide ${slideIdx + 1} / ${slides.length}`;
    };
    const prevS = document.getElementById('btn-prev-slide');
    const nextS = document.getElementById('btn-next-slide');
    if (prevS) prevS.onclick = () => { slideIdx = (slideIdx - 1 + slides.length) % slides.length; renderSlide(); };
    if (nextS) nextS.onclick = () => { slideIdx = (slideIdx + 1) % slides.length; renderSlide(); };
    renderSlide();

    // Custom module simulator
    try {
      if (document.querySelector('.excel-sim')) simHelper.bindSimulator(document, lesson, onStateChange, showToast);
    } catch (e) {
      console.error('Simulator error:', e);
    }

    // Quiz
    document.querySelectorAll('.quiz-opt').forEach(btn => {
      btn.onclick = () => {
        const qi = Number(btn.dataset.qidx);
        const oi = Number(btn.dataset.oidx);
        const q = lesson.quiz[qi];
        const fb = document.getElementById(`quiz-fb-${qi}`);
        if (oi === q.correct) {
          btn.classList.add('correct');
          if (fb) fb.innerHTML = `<div class="feedback-box feedback-ok">✓ ${q.exp}</div>`;
          if (Prog.markOnce(`${lesson.id}_q${qi}`, 30)) {
            showToast('🎯 Acertou! +30 XP');
            onStateChange(false);
          }
        } else {
          btn.classList.add('wrong');
          if (fb) fb.innerHTML = `<div class="feedback-box feedback-err">✗ Quase! Releia a dica de POWER BI DESKTOP (GRATUITO) e tente novamente.</div>`;
        }
      };
    });

    // Complete lesson button
    const btnDone = document.getElementById('btn-complete-lesson');
    if (btnDone) {
      btnDone.onclick = () => {
        const newly = Prog.completeLesson(lesson.id, lesson.badgeId, 120);
        showToast(newly ? `🏆 Aula ${lesson.number} concluída! +120 XP e conquista desbloqueada!` : `✓ Aula ${lesson.number} já concluída!`);
        onStateChange(true);
      };
    }
  }

  return { mount };
})();
