/* eslint-disable @typescript-eslint/ban-ts-comment -- motor copiado do protótipo aprovado, em JS sem tipos */
// @ts-nocheck
// Motor da demonstração da ISA (conversas simuladas no celular).
// Código DOM imperativo de propósito: controla tempos, digitação e animações de cada cenário.
// DADOS FICTÍCIOS — apenas para demonstração.

export function createIsaDemo(root: HTMLElement, scenarios?) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const timers = [];
  function later(fn, ms) {
    const t = setTimeout(fn, ms);
    timers.push(t);
    return t;
  }
  const chat = root.querySelector('.chat-body'),
    status = root.querySelector('.chat-status'),
    steps = [].slice.call(root.querySelectorAll('.step')),
    detail = root.querySelector('.step-detail');
  function now() {
    const d = new Date();
    return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
  }
  const SC = scenarios;
  let cur = -1,
    runId = 0,
    demoStarted = false,
    autoplay = true;
  function bubble(html, who, extra) {
    const d = document.createElement('div');
    d.className = (who === 'u' ? 'msg-u' : 'msg-i') + (extra || '');
    d.innerHTML = html + '<span class="msg-time">' + now() + '</span>';
    chat.appendChild(d);
    while (chat.children.length > 6) chat.removeChild(chat.firstChild);
    return d;
  }
  function typing(on) {
    let t = chat.querySelector('.typing2');
    if (on && !t) {
      t = document.createElement('div');
      t.className = 'typing2';
      t.innerHTML = '<i></i><i></i><i></i>';
      chat.appendChild(t);
      status.textContent = 'digitando…';
    }
    if (!on && t) {
      t.remove();
      status.textContent = 'online';
    }
  }
  function play(s, user) {
    if (user) autoplay = false;
    cur = s;
    const id = ++runId;
    steps.forEach(function (b, i) {
      b.setAttribute('aria-selected', String(i === s));
      const bar = b.querySelector('.bar');
      bar.getAnimations &&
        bar.getAnimations().forEach(function (a) {
          a.cancel();
        });
      bar.style.transform = 'scaleX(0)';
    });
    detail.textContent = steps[s].querySelector('p').textContent;
    chat.innerHTML = '';
    const seq = SC[s],
      total = 0;
    const bar = steps[s].querySelector('.bar');
    const dur = seq.length * 2600 + 2000;
    if (!reduced && bar.animate)
      bar.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], {
        duration: dur,
        fill: 'forwards',
        easing: 'linear',
      });
    function step(k) {
      if (id !== runId) return;
      if (k >= seq.length) {
        if (autoplay && !reduced)
          later(function () {
            if (id === runId) play((s + 1) % SC.length);
          }, 2400);
        return;
      }
      const m = seq[k];
      if (m.u) {
        const b = bubble(m.u, 'u');
        if (m.scan && !reduced) {
          const pl = b.querySelector('.placa');
          const sw = document.createElement('div');
          sw.className = 'scan-sweep';
          pl.appendChild(sw);
          const boxes = [
            [13, 26, 74, 10, 'EMPRESA'],
            [13, 37, 74, 9, 'CNPJ'],
            [13, 46, 74, 9, 'ENDEREÇO'],
            [13, 55, 74, 9, 'CONTATO'],
          ];
          boxes.forEach(function (bx, j) {
            later(
              function () {
                if (id !== runId) return;
                const e = document.createElement('span');
                e.className = 'scanbox';
                e.dataset.l = bx[4];
                e.style.left = bx[0] + '%';
                e.style.top = bx[1] + '%';
                e.style.width = bx[2] + '%';
                e.style.height = bx[3] + '%';
                pl.appendChild(e);
              },
              500 + j * 380,
            );
          });
          later(function () {
            sw.remove();
          }, 2300);
        }
        later(
          function () {
            step(k + 1);
          },
          m.scan ? 2500 : 1100,
        );
      } else {
        typing(true);
        later(
          function () {
            if (id !== runId) return;
            typing(false);
            const b = bubble(m.i, 'i', m.card ? ' card' : '');
            if (m.map) {
              const mm = b.querySelector('.minimap'),
                P = [
                  [30, 30, 'cl'],
                  [70, 28, 'ob'],
                  [62, 70, 'cl'],
                  [24, 66, 'pr'],
                  [80, 60, 'pr'],
                  [44, 22, 'pr'],
                  [36, 82, 'ob'],
                  [74, 84, 'cl'],
                  [86, 40, 'pr'],
                ];
              P.forEach(function (p, j) {
                const e = document.createElement('span');
                e.className = 'mpin ' + p[2];
                e.style.left = p[0] + '%';
                e.style.top = p[1] + '%';
                e.style.animationDelay = 0.25 + j * 0.18 + 's';
                mm.appendChild(e);
              });
            }
            if (m.prog) {
              const pg = b.querySelector('.prog'),
                L = [
                  'Disponibilidade confirmada no Sisloc ERP',
                  'Tabela de preços aplicada',
                  'Proposta registrada no CRM',
                  'Gerando PDF',
                ];
              L.forEach(function (t, j) {
                later(function () {
                  if (id !== runId) return;
                  const d = document.createElement('div');
                  d.innerHTML =
                    '<span class="ck"><svg width="8" height="8" viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 7" stroke="#4ade80" stroke-width="4" fill="none"/></svg></span>' +
                    t;
                  pg.appendChild(d);
                }, j * 420);
              });
            }
            later(
              function () {
                step(k + 1);
              },
              m.prog ? 2300 : 1500,
            );
          },
          reduced ? 0 : 1100,
        );
      }
    }
    step(0);
  }
  const listeners = new AbortController();
  steps.forEach(function (b, i) {
    b.addEventListener(
      'click',
      function () {
        play(i, true);
      },
      { signal: listeners.signal },
    );
    b.addEventListener(
      'keydown',
      function (e) {
        if (
          e.key === 'ArrowDown' ||
          e.key === 'ArrowRight' ||
          e.key === 'ArrowUp' ||
          e.key === 'ArrowLeft'
        ) {
          e.preventDefault();
          const n =
            (i + (e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : steps.length - 1)) %
            steps.length;
          steps[n].focus();
          play(n, true);
        }
      },
      { signal: listeners.signal },
    );
  });
  function demoStart() {
    if (demoStarted) return;
    demoStarted = true;
    play(0);
  }
  detail.textContent = steps[0].querySelector('p').textContent;

  const io = new IntersectionObserver(
    function (es) {
      if (es[0].isIntersecting) {
        io.disconnect();
        demoStart();
      }
    },
    { threshold: 0.25 },
  );
  io.observe(root);
  return function destroy() {
    runId++;
    listeners.abort();
    io.disconnect();
    timers.forEach(clearTimeout);
  };
}
