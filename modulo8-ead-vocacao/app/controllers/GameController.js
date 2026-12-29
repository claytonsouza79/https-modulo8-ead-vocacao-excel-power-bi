// app/controllers/GameController.js — 4 Jogos Criativos (Corrida, Palavra Cruzada, Memória, Dama)
window.VocacaoMVC = window.VocacaoMVC || { Models: {}, Views: {}, Controllers: {} };

window.VocacaoMVC.Controllers.GameController = (function() {
  let rafId = null;
  let timerId = null;
  let keyHandler = null;
  let audioCtx = null;

  function beep(freq, dur, type) {
    if (window.VocacaoMVC.Models.ProgressModel.getState().muted) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type || 'sine';
      osc.frequency.value = freq;
      gain.gain.value = 0.08;
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + (dur || 0.12));
    } catch (e) {}
  }

  function clearTimers() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    if (timerId) { clearInterval(timerId); timerId = null; }
    if (keyHandler) { window.removeEventListener('keydown', keyHandler); keyHandler = null; }
  }

  // ==================== JOGO 1: CORRIDA DAS FÓRMULAS ====================
  function mountRace(stage, onXP, showToast) {
    const gates = window.VocacaoMVC.Models.GameModel.raceGates;
    let running = false;
    let carLane = 1;
    let gateIdx = 0;
    let gateY = -60;
    let score = 0;
    let lives = 3;
    let roadOffset = 0;

    stage.innerHTML = `
      <div class="game-hud">
        <span>🏎️ Corrida do Storytelling — Desvie dos erros e passe no portal certo!</span>
        <span id="race-status">Volta: 1/${gates.length} · ❤️❤️❤️ · Pontos: 0</span>
      </div>
      <div class="card" style="margin-bottom:12px; background:#eef8fc; text-align:center;">
        <strong style="color:var(--voc-azul-profundo); font-size:0.98rem;" id="race-prompt">Clique em "Largar!" para começar a corrida das fórmulas!</strong>
      </div>
      <div class="race-canvas-wrap">
        <canvas id="race-canvas" width="720" height="380"></canvas>
      </div>
      <div class="race-controls">
        <button class="btn btn-dark" id="race-left">⬅️ Pista Esquerda</button>
        <button class="btn btn-primary" id="race-start">🚦 Largar / Reiniciar</button>
        <button class="btn btn-dark" id="race-right">Pista Direita ➡️</button>
      </div>
    `;

    const canvas = document.getElementById('race-canvas');
    const ctx = canvas.getContext('2d');
    const promptEl = document.getElementById('race-prompt');
    const statusEl = document.getElementById('race-status');

    const laneX = [120, 360, 600];

    function draw() {
      ctx.fillStyle = '#142733';
      ctx.fillRect(0, 0, 720, 380);

      // Asphalt & lane markings
      ctx.fillStyle = '#1f3646';
      ctx.fillRect(20, 0, 680, 380);
      ctx.strokeStyle = '#edcd01';
      ctx.lineWidth = 4;
      ctx.setLineDash([22, 18]);
      ctx.lineDashOffset = -roadOffset;
      [240, 480].forEach(x => {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 380); ctx.stroke();
      });
      ctx.setLineDash([]);

      // Draw current formula gate across 3 lanes
      if (running && gateIdx < gates.length) {
        const g = gates[gateIdx];
        for (let i = 0; i < 3; i++) {
          const bx = i * 240 + 26;
          ctx.fillStyle = '#004a6d';
          ctx.strokeStyle = '#00e3e6';
          ctx.lineWidth = 2.5;
          ctx.fillRect(bx, gateY, 188, 44);
          ctx.strokeRect(bx, gateY, 188, 44);
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 13px Consolas, monospace';
          ctx.textAlign = 'center';
          ctx.fillText(g.lanes[i], bx + 94, gateY + 27);
        }
      }

      // Draw Vocação Turquoise Race Car
      const cx = laneX[carLane];
      const cy = 310;
      ctx.fillStyle = '#00e3e6';
      ctx.beginPath();
      ctx.roundRect(cx - 24, cy - 36, 48, 72, 12);
      ctx.fill();
      ctx.fillStyle = '#002a3a';
      ctx.fillRect(cx - 16, cy - 16, 32, 22);
      ctx.fillStyle = '#edcd01';
      ctx.fillRect(cx - 18, cy - 34, 10, 6);
      ctx.fillRect(cx + 8, cy - 34, 10, 6);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px Raleway, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('VOC', cx, cy + 24);
    }

    function updateHUD() {
      const hearts = '❤️'.repeat(Math.max(0, lives)) + '🖤'.repeat(Math.max(0, 3 - lives));
      statusEl.textContent = `Portal: ${Math.min(gateIdx + 1, gates.length)}/${gates.length} · ${hearts} · Pontos: ${score}`;
    }

    function step() {
      if (!running) return;
      roadOffset = (roadOffset + 5) % 40;
      gateY += 1.65;

      if (gateY >= 274) {
        const g = gates[gateIdx];
        if (carLane === g.correct) {
          score += 100;
          beep(660, 0.12, 'triangle');
          showToast('⚡ Turbo! Fórmula correta! +100 pts');
        } else {
          lives--;
          beep(180, 0.2, 'sawtooth');
          showToast(`💥 Bateu no erro! A certa era ${g.lanes[g.correct]}`);
        }
        gateIdx++;
        gateY = -55;
        updateHUD();

        if (lives <= 0) {
          running = false;
          promptEl.textContent = `🏁 Fim da corrida! Você fez ${score} pontos. Clique em Largar para tentar de novo!`;
          draw();
          return;
        }
        if (gateIdx >= gates.length) {
          running = false;
          beep(880, 0.25, 'triangle');
          promptEl.textContent = `🏆 Bandeirada final! Você completou a corrida com ${score} pontos!`;
          window.VocacaoMVC.Models.ProgressModel.unlockBadge('b_corrida');
          onXP(80);
          showToast('🏎️ Corrida concluída! +80 XP e conquista Piloto das Fórmulas!');
          draw();
          return;
        }
        promptEl.textContent = `Desafio ${gateIdx + 1}/${gates.length}: ${gates[gateIdx].prompt}`;
      }

      draw();
      rafId = requestAnimationFrame(step);
    }

    const moveLeft = () => { if (carLane > 0) { carLane--; beep(420, 0.05); draw(); } };
    const moveRight = () => { if (carLane < 2) { carLane++; beep(420, 0.05); draw(); } };

    document.getElementById('race-left').onclick = moveLeft;
    document.getElementById('race-right').onclick = moveRight;
    document.getElementById('race-start').onclick = () => {
      clearTimers();
      carLane = 1; gateIdx = 0; gateY = -55; score = 0; lives = 3; running = true;
      promptEl.textContent = `Desafio 1/${gates.length}: ${gates[0].prompt}`;
      updateHUD();
      keyHandler = (e) => {
        if (e.key === 'ArrowLeft') { e.preventDefault(); moveLeft(); }
        if (e.key === 'ArrowRight') { e.preventDefault(); moveRight(); }
      };
      window.addEventListener('keydown', keyHandler);
      beep(520, 0.1);
      step();
    };
    draw();
  }

  // ==================== JOGO 2: PALAVRA CRUZADA ====================
  function mountCrossword(stage, onXP, showToast) {
    const cw = window.VocacaoMVC.Models.GameModel.crossword;
    const grid = Array.from({ length: cw.size }, () => Array(cw.size).fill(null));
    const nums = {};

    cw.words.forEach(w => {
      nums[`${w.r},${w.c}`] = w.num;
      for (let i = 0; i < w.word.length; i++) {
        const r = w.dir === 'H' ? w.r : w.r + i;
        const c = w.dir === 'H' ? w.c + i : w.c;
        grid[r][c] = w.word[i];
      }
    });

    let cellsHtml = '';
    for (let r = 0; r < cw.size; r++) {
      for (let c = 0; c < cw.size; c++) {
        const ch = grid[r][c];
        if (!ch) {
          cellsHtml += `<div class="cw-cell"></div>`;
        } else {
          const n = nums[`${r},${c}`] ? `<span class="cw-num">${nums[`${r},${c}`]}</span>` : '';
          cellsHtml += `<div class="cw-cell active-cell">${n}<input maxlength="1" data-r="${r}" data-c="${c}" data-ans="${ch}" aria-label="Letra linha ${r+1} coluna ${c+1}" /></div>`;
        }
      }
    }

    const horiz = cw.words.filter(w => w.dir === 'H').map(w => `<li><strong>${w.num}.</strong> ${w.clue} (${w.word.length} letras)</li>`).join('');
    const vert = cw.words.filter(w => w.dir === 'V').map(w => `<li><strong>${w.num}.</strong> ${w.clue} (${w.word.length} letras)</li>`).join('');

    stage.innerHTML = `
      <div class="game-hud">
        <span>🧩 Palavra Cruzada de Dashboards — Digite sem acento!</span>
        <div style="display:flex; gap:8px;">
          <button class="btn btn-amarelo btn-sm" id="cw-hint">💡 Dica de 1 letra</button>
          <button class="btn btn-primary btn-sm" id="cw-check">✓ Conferir Grade</button>
        </div>
      </div>
      <div class="cw-layout">
        <div class="cw-grid" id="cw-grid">${cellsHtml}</div>
        <div class="cw-clues">
          <div class="card">
            <span class="pill pill-azul">Horizontais →</span>
            <ul class="cw-clue-list">${horiz}</ul>
          </div>
          <div class="card">
            <span class="pill pill-turquesa">Verticais ↓</span>
            <ul class="cw-clue-list">${vert}</ul>
          </div>
        </div>
      </div>
    `;

    const inputs = Array.from(stage.querySelectorAll('.cw-cell input'));
    inputs.forEach((inp, idx) => {
      inp.oninput = () => {
        inp.value = inp.value.toUpperCase().replace(/[^A-Z]/g, '');
        inp.classList.remove('cw-ok', 'cw-err');
        if (inp.value && inputs[idx + 1]) inputs[idx + 1].focus();
      };
    });

    document.getElementById('cw-hint').onclick = () => {
      const empty = inputs.find(i => i.value !== i.dataset.ans);
      if (empty) {
        empty.value = empty.dataset.ans;
        empty.classList.add('cw-ok');
        beep(540, 0.08);
      }
    };

    document.getElementById('cw-check').onclick = () => {
      let allOk = true;
      inputs.forEach(inp => {
        if (inp.value === inp.dataset.ans) {
          inp.classList.add('cw-ok'); inp.classList.remove('cw-err');
        } else {
          inp.classList.add('cw-err'); inp.classList.remove('cw-ok');
          allOk = false;
        }
      });
      if (allOk) {
        beep(840, 0.2, 'triangle');
        window.VocacaoMVC.Models.ProgressModel.unlockBadge('b_cruzada');
        onXP(80);
        showToast('🧩 Palavra Cruzada completa! +80 XP e conquista desbloqueada!');
      } else {
        beep(220, 0.15, 'sawtooth');
        showToast('Quase lá! Corrija as letras marcadas em vermelho.');
      }
    };
  }

  // ==================== JOGO 3: JOGO DA MEMÓRIA ====================
  function mountMemory(stage, onXP, showToast) {
    const pairs = window.VocacaoMVC.Models.GameModel.memoryPairs;
    const deck = [];
    pairs.forEach(p => {
      deck.push({ pid: p.id, text: p.a });
      deck.push({ pid: p.id, text: p.b });
    });
    deck.sort(() => Math.random() - 0.5);

    let first = null;
    let lock = false;
    let moves = 0;
    let matchedCount = 0;
    let secs = 0;

    stage.innerHTML = `
      <div class="game-hud">
        <span>🃏 Jogo da Memória — Conecte o conceito de Storytelling e Pitch ao seu significado!</span>
        <div>
          <span id="mem-stats">Jogadas: 0 · Tempo: 0s · Pares: 0/${pairs.length}</span>
          <button class="btn btn-amarelo btn-sm" id="mem-reset" style="margin-left:10px;">↺ Embaralhar</button>
        </div>
      </div>
      <div class="memory-grid" id="mem-grid"></div>
    `;

    const gridEl = document.getElementById('mem-grid');
    const statsEl = document.getElementById('mem-stats');
    timerId = setInterval(() => {
      secs++;
      statsEl.textContent = `Jogadas: ${moves} · Tempo: ${secs}s · Pares: ${matchedCount}/${pairs.length}`;
    }, 1000);

    deck.forEach((card, idx) => {
      const btn = document.createElement('button');
      btn.className = 'mem-card';
      btn.textContent = '❓ Storytelling';
      btn.onclick = () => {
        if (lock || btn.classList.contains('flipped') || btn.classList.contains('matched')) return;
        btn.classList.add('flipped');
        btn.textContent = card.text;
        beep(480, 0.06);

        if (!first) {
          first = { btn, card };
        } else {
          moves++;
          lock = true;
          if (first.card.pid === card.pid) {
            first.btn.classList.add('matched');
            btn.classList.add('matched');
            matchedCount++;
            beep(720, 0.12, 'triangle');
            first = null;
            lock = false;
            statsEl.textContent = `Jogadas: ${moves} · Tempo: ${secs}s · Pares: ${matchedCount}/${pairs.length}`;
            if (matchedCount === pairs.length) {
              clearTimers();
              window.VocacaoMVC.Models.ProgressModel.unlockBadge('b_memoria');
              onXP(70);
              showToast(`🃏 Memória concluída em ${moves} jogadas! +70 XP!`);
            }
          } else {
            const prev = first.btn;
            setTimeout(() => {
              prev.classList.remove('flipped'); prev.textContent = '❓ Storytelling';
              btn.classList.remove('flipped'); btn.textContent = '❓ Storytelling';
              first = null; lock = false;
            }, 750);
          }
        }
      };
      gridEl.appendChild(btn);
    });

    document.getElementById('mem-reset').onclick = () => {
      clearTimers();
      mountMemory(stage, onXP, showToast);
    };
  }

  // ==================== JOGO 4: DAMA DAS FÓRMULAS ====================
  function mountCheckers(stage, onXP, showToast) {
    const challenges = window.VocacaoMVC.Models.GameModel.checkersChallenges;
    let chIdx = 0;
    // 6x6 board: 0=empty, 1=player(Vocação), 2=enemy(Bug)
    let board = [
      [0, 2, 0, 2, 0, 2],
      [2, 0, 2, 0, 2, 0],
      [0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
      [0, 1, 0, 1, 0, 1],
      [1, 0, 1, 0, 1, 0]
    ];
    let selected = null;
    let captured = 0;
    let pendingMove = null;

    stage.innerHTML = `
      <div class="game-hud">
        <span>♟️ Dama do Pitch Executivo — Capture as peças de Erro (#BUG) acertando desafios de Storytelling!</span>
        <div>
          <span id="ck-score">Erros capturados: 0/6</span>
          <button class="btn btn-amarelo btn-sm" id="ck-reset" style="margin-left:10px;">↺ Reiniciar</button>
        </div>
      </div>
      <div class="checkers-layout">
        <div class="checkers-board" id="ck-board"></div>
        <div class="ck-challenge-box" id="ck-panel">
          <span class="pill pill-turquesa">Como jogar</span>
          <h3 style="margin:8px 0 6px; color:var(--voc-azul-profundo);">Sua vez no tabuleiro!</h3>
          <p style="margin:0; font-size:0.9rem; color:var(--voc-texto-suave);">
            1. Clique em uma peça <strong>Turquesa (VOC)</strong>.<br/>
            2. Clique em uma casa diagonal destacada em <strong>amarelo</strong>.<br/>
            3. Quando pular sobre uma peça rosa <strong>(#BUG)</strong>, responda ao desafio rápido de Storytelling para confirmar a captura!
          </p>
        </div>
      </div>
    `;

    const boardEl = document.getElementById('ck-board');
    const panelEl = document.getElementById('ck-panel');
    const scoreEl = document.getElementById('ck-score');

    function getMoves(r, c) {
      const moves = [];
      const dirs = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
      dirs.forEach(([dr, dc]) => {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < 6 && nc >= 0 && nc < 6) {
          if (board[nr][nc] === 0 && dr === -1) {
            moves.push({ r: nr, c: nc, cap: null });
          } else if (board[nr][nc] === 2) {
            const jr = r + 2 * dr, jc = c + 2 * dc;
            if (jr >= 0 && jr < 6 && jc >= 0 && jc < 6 && board[jr][jc] === 0) {
              moves.push({ r: jr, c: jc, cap: { r: nr, c: nc } });
            }
          }
        }
      });
      return moves;
    }

    function enemyTurn() {
      // Simple reactive move for enemy pieces
      for (let r = 5; r >= 0; r--) {
        for (let c = 0; c < 6; c++) {
          if (board[r][c] === 2) {
            const opts = [[r + 1, c - 1], [r + 1, c + 1]].filter(([nr, nc]) => nr < 6 && nc >= 0 && nc < 6 && board[nr][nc] === 0);
            if (opts.length) {
              const [nr, nc] = opts[Math.floor(Math.random() * opts.length)];
              board[nr][nc] = 2;
              board[r][c] = 0;
              return;
            }
          }
        }
      }
    }

    function renderBoard() {
      scoreEl.textContent = `Erros capturados: ${captured}/6`;
      const validTargets = selected ? getMoves(selected.r, selected.c) : [];
      boardEl.innerHTML = '';

      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 6; c++) {
          const sq = document.createElement('div');
          const isDark = (r + c) % 2 === 1;
          const target = validTargets.find(m => m.r === r && m.c === c);
          sq.className = `ck-sq ${isDark ? 'dark' : 'light'} ${target ? 'target' : ''}`;

          if (board[r][c] === 1) {
            const p = document.createElement('div');
            p.className = `ck-piece player ${selected && selected.r === r && selected.c === c ? 'selected' : ''}`;
            p.textContent = 'VOC';
            sq.appendChild(p);
          } else if (board[r][c] === 2) {
            const p = document.createElement('div');
            p.className = 'ck-piece enemy';
            p.textContent = '#BUG';
            sq.appendChild(p);
          }

          sq.onclick = () => {
            if (pendingMove) return;
            if (board[r][c] === 1) {
              selected = { r, c };
              beep(420, 0.05);
              renderBoard();
            } else if (target) {
              if (target.cap) {
                pendingMove = { from: selected, to: target };
                showCaptureChallenge();
              } else {
                board[target.r][target.c] = 1;
                board[selected.r][selected.c] = 0;
                selected = null;
                beep(500, 0.07);
                enemyTurn();
                renderBoard();
              }
            }
          };
          boardEl.appendChild(sq);
        }
      }
    }

    function showCaptureChallenge() {
      const ch = challenges[chIdx % challenges.length];
      chIdx++;
      panelEl.innerHTML = `
        <span class="pill pill-amarelo">⚡ Desafio de Captura!</span>
        <h3 style="margin:8px 0 10px; color:var(--voc-azul-profundo); font-size:1rem;">${ch.q}</h3>
        <div class="quiz-opts">
          ${ch.opts.map((o, i) => `<button class="quiz-opt ck-ans" data-i="${i}">${o}</button>`).join('')}
        </div>
      `;
      panelEl.querySelectorAll('.ck-ans').forEach(btn => {
        btn.onclick = () => {
          const ok = Number(btn.dataset.i) === ch.correct;
          if (ok) {
            board[pendingMove.to.r][pendingMove.to.c] = 1;
            board[pendingMove.from.r][pendingMove.from.c] = 0;
            board[pendingMove.to.cap.r][pendingMove.to.cap.c] = 0;
            captured++;
            beep(780, 0.14, 'triangle');
            showToast('♟️ Captura confirmada! +35 XP');
            onXP(35);
            if (captured >= 3) {
              window.VocacaoMVC.Models.ProgressModel.unlockBadge('b_dama');
            }
            panelEl.innerHTML = `<div class="feedback-box feedback-ok">✓ Boa jogada! Peça #BUG capturada! Continue avançando no tabuleiro.</div>`;
          } else {
            beep(190, 0.16, 'sawtooth');
            panelEl.innerHTML = `<div class="feedback-box feedback-err">✗ Erro na fórmula! A peça #BUG escapou desta vez. Tente outro movimento!</div>`;
          }
          selected = null;
          pendingMove = null;
          enemyTurn();
          renderBoard();
        };
      });
    }

    document.getElementById('ck-reset').onclick = () => mountCheckers(stage, onXP, showToast);
    renderBoard();
  }

  function mount(gameId, onXP, showToast) {
    clearTimers();
    const stage = document.getElementById('game-stage');
    if (!stage) return;
    if (gameId === 'race') mountRace(stage, onXP, showToast);
    if (gameId === 'crossword') mountCrossword(stage, onXP, showToast);
    if (gameId === 'memory') mountMemory(stage, onXP, showToast);
    if (gameId === 'checkers') mountCheckers(stage, onXP, showToast);
  }

  return { mount, clearTimers };
})();
