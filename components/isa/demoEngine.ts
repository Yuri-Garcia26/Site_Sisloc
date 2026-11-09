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
  const waveHTML = (function () {
    let s = '';
    for (let i = 0; i < 26; i++)
      s +=
        '<span style="--h:' +
        (6 + Math.round(Math.abs(Math.sin(i * 1.7)) * 16)) +
        'px;--dl:' +
        (i * 0.05).toFixed(2) +
        's"></span>';
    return s;
  })();
  function now() {
    const d = new Date();
    return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
  }
  const SC = scenarios ?? [
    [
      {
        u:
          '<div class="audio"><span class="play"><svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 1l7 4-7 4z" fill="#fff"/></svg></span><span class="wave">' +
          waveHTML +
          '</span><span style="font-family:var(--mono);font-size:10px">0:07</span></div><span class="transcript">"ISA, me passa a visão 360 da Construtora Alfa"</span>',
      },
      {
        i: '<div class="c-head">Construtora Alfa · Visão 360º <small>SISLOC ERP</small></div><div class="c-grid"><div><small>Faturamento 12 meses</small><strong data-c="486">R$ 486 mil</strong></div><div><small>Contratos ativos</small><strong>14</strong></div><div><small>Equipamentos locados</small><strong>38</strong></div><div><small>Situação financeira</small><strong class="okc">Em dia</strong></div></div><div class="c-foot">Última proposta: <b>#2318</b> · aberta 3 vezes</div>',
        card: true,
      },
      { i: 'Dica: 6 plataformas da Alfa vencem em 9 dias. Quer que eu prepare a renovação?' },
    ],
    [
      {
        u: '<div style="display:flex;gap:8px;align-items:center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg><b>Localização atual</b></div>Tem cliente ou obra perto de mim?',
      },
      {
        i: '<div class="c-head">Num raio de 10 km <small>GEOLOCALIZAÇÃO</small></div><div class="minimap" id="mm"><svg viewBox="0 0 300 150" preserveAspectRatio="none"><g stroke="#2a3144" stroke-width="5" fill="none"><path d="M0 40 L300 55"/><path d="M0 110 L300 95"/><path d="M70 0 L90 150"/><path d="M210 0 L190 150"/><path d="M0 0 L300 150" stroke-width="3"/></g><circle cx="150" cy="75" r="62" fill="none" stroke="rgba(255,114,0,.35)" stroke-dasharray="4 4"/></svg><div class="radar"></div><span class="me-dot"></span></div><div class="legend-m"><span><i style="background:#4ade80"></i>3 clientes</span><span><i style="background:#ff7200"></i>2 obras novas</span><span><i style="background:#7dd3fc"></i>4 prospects</span></div><div class="list-m"><div><span>Obra Residencial Ipê</span><span>1,8 km</span></div><div><span>Cliente Andaimes Norte</span><span>3,2 km</span></div></div><a class="c-btn" href="#demo">Abrir rota no GPS →</a>',
        card: true,
        map: true,
      },
    ],
    [
      {
        u: '<div class="placa" id="placa"><div class="board"><b>EDIFÍCIO AURORA</b>Construtora Horizonte Ltda.<br>CNPJ 12.345.678/0001-00<br>Av. Afonso Pena, 3200 · BH<br>Resp. técnica: Eng. Carla Mendes</div><span class="post l"></span><span class="post r"></span></div>Cadastra essa obra pra mim',
        scan: true,
      },
      {
        i: '<div class="c-head">Prospect cadastrado <small>VISÃO COMPUTACIONAL</small></div><div class="fields"><div><span>Empresa</span>Construtora Horizonte</div><div><span>CNPJ</span>12.345.678/0001-00</div><div><span>Obra</span>Edifício Aurora</div><div><span>Endereço</span>Av. Afonso Pena, 3200</div><div><span>Contato</span>Eng. Carla Mendes</div></div><div class="c-foot"><b>✓</b> Salvo no Sisloc e no CRM Força de Vendas</div>',
        card: true,
      },
    ],
    [
      { u: 'Monta uma proposta: 2 plataformas tesoura 12 m por 30 dias para a Construtora Alfa' },
      {
        i: '<div class="c-head">Proposta #2341 <small>SISLOC ERP + CRM</small></div><div class="prog" id="prog"></div>',
        card: true,
        prog: true,
      },
      {
        i: '<div class="pdf"><span class="ic"></span><div><b>Proposta_2341_ConstrutoraAlfa.pdf</b><small>2 páginas · total R$ 7.980,00</small></div></div><div class="c-foot"><b>✓</b> Enviada ao cliente e registrada no CRM</div>',
        card: true,
      },
    ],
  ];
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
