(function () {
  const views = document.querySelectorAll('.view');

  function showView(id) {
    views.forEach(v => v.classList.toggle('active', v.id === id));
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    if (history && history.replaceState) {
      history.replaceState(null, '', '#' + id);
    }
  }

  document.querySelectorAll('.card[data-target]').forEach(card => {
    card.addEventListener('click', () => {
      const target = card.getAttribute('data-target');
      resetView(target);
      showView(target);
    });
  });

  document.querySelectorAll('[data-back]').forEach(btn => {
    btn.addEventListener('click', () => showView('home'));
  });

  // ===== 答えを見る (共通) =====
  document.querySelectorAll('[data-reveal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const view = btn.closest('.view');
      const answer = view.querySelector('[data-answer]');
      const isHidden = answer.classList.contains('hidden');
      if (isHidden) {
        answer.classList.remove('hidden');
        btn.innerHTML = '<ruby>答<rt>こた</rt></ruby>えを<ruby>閉<rt>と</rt></ruby>じる';
        btn.classList.add('shown');
        launchConfetti();
        // カフェウォール：赤い線を表示
        const rulers = view.querySelector('[data-cw-rulers]');
        if (rulers) rulers.classList.add('show');
        setTimeout(() => {
          answer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      } else {
        answer.classList.add('hidden');
        btn.innerHTML = '<ruby>答<rt>こた</rt></ruby>えを<ruby>見<rt>み</rt></ruby>る';
        btn.classList.remove('shown');
        const rulers = view.querySelector('[data-cw-rulers]');
        if (rulers) rulers.classList.remove('show');
      }
    });
  });

  function resetView(viewId) {
    const view = document.getElementById(viewId);
    if (!view) return;
    const answer = view.querySelector('[data-answer]');
    if (answer) answer.classList.add('hidden');
    view.querySelectorAll('[data-reveal]').forEach(btn => {
      btn.innerHTML = '<ruby>答<rt>こた</rt></ruby>えを<ruby>見<rt>み</rt></ruby>る';
      btn.classList.remove('shown');
    });
    // カフェウォール：定規を隠す
    const rulers = view.querySelector('[data-cw-rulers]');
    if (rulers) rulers.classList.remove('show');
    // 残像錯視：初期状態へ
    if (viewId === 'afterimage') resetAfterimage();
    // メビウス：初期状態へ
    if (viewId === 'mobius') resetMobius();
  }

  // ===== 残像錯視 =====
  let afterimageTimer = null;
  function resetAfterimage() {
    const view = document.getElementById('afterimage');
    if (!view) return;
    clearInterval(afterimageTimer);
    view.querySelector('[data-ai-color]')?.classList.remove('hidden');
    view.querySelector('[data-ai-white]')?.classList.add('hidden');
    view.querySelector('[data-ai-countdown]')?.classList.add('hidden');
    view.querySelector('[data-ai-start]')?.classList.remove('hidden');
    view.querySelector('[data-ai-reveal]')?.classList.add('hidden');
  }

  document.querySelectorAll('[data-ai-start]').forEach(btn => {
    btn.addEventListener('click', () => {
      const view = btn.closest('.view');
      const counter = view.querySelector('[data-ai-countdown]');
      const colorScreen = view.querySelector('[data-ai-color]');
      const whiteScreen = view.querySelector('[data-ai-white]');
      const revealBtn = view.querySelector('[data-ai-reveal]');

      btn.classList.add('hidden');
      counter.classList.remove('hidden');

      let n = 10;
      counter.textContent = n;
      afterimageTimer = setInterval(() => {
        n -= 1;
        counter.textContent = n;
        if (n <= 0) {
          clearInterval(afterimageTimer);
          counter.classList.add('hidden');
          colorScreen.classList.add('hidden');
          whiteScreen.classList.remove('hidden');
          // 3秒後にこたえを見るボタンを表示
          setTimeout(() => revealBtn.classList.remove('hidden'), 2500);
        }
      }, 1000);
    });
  });

  // ===== メビウスの輪：なぞるアニメーション =====
  function resetMobius() {
    const view = document.getElementById('mobius');
    if (!view) return;
    const trace = view.querySelector('#mobius-trace');
    const finger = view.querySelector('#mobius-finger');
    const hint = view.querySelector('[data-mobius-hint]');
    const traceBtn = view.querySelector('[data-mobius-trace]');
    const revealBtn = view.querySelector('[data-mobius-reveal]');
    if (trace) {
      trace.style.transition = 'none';
      trace.style.strokeDashoffset = '100';
      trace.setAttribute('opacity', '0');
    }
    if (finger) finger.setAttribute('opacity', '0');
    hint?.classList.remove('hidden');
    traceBtn?.classList.remove('hidden');
    revealBtn?.classList.add('hidden');
  }

  document.querySelectorAll('[data-mobius-trace]').forEach(btn => {
    btn.addEventListener('click', () => {
      const view = btn.closest('.view');
      const path   = view.querySelector('#mobius-strip');
      const trace  = view.querySelector('#mobius-trace');
      const finger = view.querySelector('#mobius-finger');
      const hint   = view.querySelector('[data-mobius-hint]');
      const revealBtn = view.querySelector('[data-mobius-reveal]');
      if (!path || !trace || !finger) return;

      hint?.classList.add('hidden');
      btn.classList.add('hidden');

      // トレースを表示してストロークアニメーション
      trace.setAttribute('opacity', '0.95');
      requestAnimationFrame(() => {
        trace.style.transition = 'stroke-dashoffset 5s linear';
        trace.style.strokeDashoffset = '0';
      });

      // フィンガーアニメーション
      finger.setAttribute('opacity', '1');
      const totalLength = path.getTotalLength();
      const duration = 5000;
      const start = performance.now();
      function step(now) {
        const t = Math.min((now - start) / duration, 1);
        const pt = path.getPointAtLength(totalLength * t);
        finger.setAttribute('cx', pt.x);
        finger.setAttribute('cy', pt.y);
        if (t < 1) requestAnimationFrame(step);
        else {
          // 完了：少し待ってから「答えを見る」を表示
          setTimeout(() => revealBtn?.classList.remove('hidden'), 400);
        }
      }
      requestAnimationFrame(step);
    });
  });

  // ===== 紙吹雪 =====
  function launchConfetti() {
    const colors = ['#ff8c42', '#ff6b1a', '#ffb3d1', '#ff5fa2', '#6bc5d9', '#3a9eb8', '#ffd966', '#8fd694', '#b48aff'];
    const pieces = 36;
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < pieces; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti';
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.left = (Math.random() * 100) + 'vw';
      piece.style.animationDelay = (Math.random() * 0.4) + 's';
      piece.style.animationDuration = (2 + Math.random() * 1.2) + 's';
      const size = 8 + Math.random() * 10;
      piece.style.width  = size + 'px';
      piece.style.height = (size * 1.4) + 'px';
      if (Math.random() < 0.4) {
        piece.style.borderRadius = '50%';
        piece.style.height = size + 'px';
      }
      fragment.appendChild(piece);
      setTimeout(() => piece.remove(), 3500);
    }
    document.body.appendChild(fragment);
  }

  // ===== シェアボタン =====
  document.querySelectorAll('[data-share]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const shareData = {
        title: '錯視ラボ',
        text: '目のふしぎを たんけんしよう！パフォーマンスアーティスト K@ITO がしょうかいする 8つの錯視アプリ',
        url: location.origin + location.pathname
      };
      try {
        if (navigator.share) {
          await navigator.share(shareData);
        } else {
          await navigator.clipboard.writeText(shareData.url);
          showToast('URLをコピーしました！');
        }
      } catch (e) {
        if (e.name !== 'AbortError') {
          // フォールバック: クリップボードにコピー
          try {
            await navigator.clipboard.writeText(shareData.url);
            showToast('URLをコピーしました！');
          } catch (_) {}
        }
      }
    });
  });

  function showToast(msg) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 2200);
  }

  // ===== ヘルマン格子（5x5）を JS で生成 =====
  const grid = document.querySelector('.hermann-grid');
  if (grid) {
    for (let i = 0; i < 25; i++) {
      grid.appendChild(document.createElement('div'));
    }
  }

  // ===== ハッシュで直接開けるように =====
  const initial = (location.hash || '').replace('#', '');
  if (initial && document.getElementById(initial)) {
    showView(initial);
  }
})();
