/* eslint-disable no-var, @typescript-eslint/ban-ts-comment -- motor copiado do protótipo aprovado, em JS sem tipos */
// @ts-nocheck
// Motor da cena "ISA no escritório": câmera que aproxima cada ISA, anel de ativação,
// conectores luminosos e cards entrando/saindo em sequência (Vendas → Analista → AVISA).
// Entre uma ISA e outra a cena fica limpa por ~1,5 s. Pausa fora da tela; respeita prefers-reduced-motion.

export function createIsaScene(root: HTMLElement) {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var box = root.querySelector('#sceneBox');
  if (!box) return function () {};
  var stage = root.querySelector('#sceneStage'),
    links = root.querySelector('#sLinks'),
    ring = root.querySelector('#sRing');
  var tabs = [].slice.call(root.querySelectorAll('.scene-tabs button'));
  var groups = [0, 1, 2].map(function (g) {
    return [].slice.call(stage.querySelectorAll('.sc[data-g="' + g + '"]'));
  });
  var FOCUS = [
    { x: 300, y: 420, ring: [440, 400] },
    { x: 880, y: 330, ring: [850, 360] },
    { x: 1440, y: 430, ring: [1320, 420] },
  ];
  var IW = 1672,
    IH = 941,
    NS = 'http://www.w3.org/2000/svg';
  var cur = -1,
    run = 0,
    visible = false,
    started = false,
    stalled = false,
    timers = [];
  var waTxt =
    'Bom dia! Conforme planejado, aqui está o seu resumo de faturamento e pendências de hoje.';
  function T(fn, ms) {
    var t = setTimeout(fn, ms);
    timers.push(t);
    return t;
  }
  function clearT() {
    timers.forEach(clearTimeout);
    timers = [];
  }
  function isMobile() {
    return box.clientWidth < 760;
  }

  /* câmera: enquadra o ponto de foco */
  function camera(f, z) {
    var cw = box.clientWidth,
      ch = box.clientHeight,
      base = Math.max(cw / IW, ch / IH),
      S = base * z;
    var tx = cw / 2 - f.x * S,
      ty = ch / 2 - f.y * S;
    tx = Math.min(0, Math.max(cw - IW * S, tx));
    ty = Math.min(0, Math.max(ch - IH * S, ty));
    stage.style.transform =
      'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) scale(' + S.toFixed(4) + ')';
    if (f.ring) {
      box.style.setProperty('--fx', (((f.ring[0] * S + tx) / cw) * 100).toFixed(1) + '%');
      box.style.setProperty('--fy', (((f.ring[1] * S + ty) / ch) * 100).toFixed(1) + '%');
    }
  }
  function idle() {
    camera({ x: IW / 2, y: IH / 2 }, 1);
    box.classList.remove('focus');
  }
  function zoomFor() {
    return isMobile() ? 1.2 : 1.05;
  }

  /* números contando */
  function countUp(el) {
    var to = parseFloat(el.dataset.count),
      f = el.dataset.fmt,
      t0 = performance.now();
    (function st(n) {
      var p = Math.min(1, (n - t0) / 1100),
        e = 1 - Math.pow(1 - p, 3),
        v = to * e;
      el.textContent =
        f === 'M' ? 'R$ ' + v.toFixed(2).replace('.', ',') + 'M' : 'R$ ' + Math.round(v) + ' mil';
      if (p < 1) requestAnimationFrame(st);
    })(t0);
  }
  /* conectores ISA → card */
  function connectors(g) {
    [].slice.call(links.querySelectorAll('path,circle')).forEach(function (e) {
      e.remove();
    });
    var a = FOCUS[g].ring;
    groups[g].forEach(function (el, i) {
      if (!el.dataset.link) return;
      var x = el.offsetLeft + el.offsetWidth / 2,
        y = el.offsetTop + el.offsetHeight / 2;
      var mx = (a[0] + x) / 2 + (y - a[1]) * 0.25,
        my = (a[1] + y) / 2 - Math.abs(x - a[0]) * 0.18;
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('d', 'M' + a[0] + ' ' + a[1] + ' Q' + mx + ' ' + my + ' ' + x + ' ' + y);
      links.appendChild(p);
      var L = p.getTotalLength();
      p.style.strokeDasharray = L;
      var dl = parseFloat(getComputedStyle(el).getPropertyValue('--dl')) * 1000 || 0;
      p.animate(
        [
          { strokeDashoffset: L, opacity: 1 },
          { strokeDashoffset: 0, opacity: 1, offset: 0.55 },
          { strokeDashoffset: -L, opacity: 0 },
        ],
        {
          duration: 1100,
          delay: Math.max(0, dl - 250),
          easing: 'cubic-bezier(.4,0,.2,1)',
          fill: 'both',
        },
      );
      var c = document.createElementNS(NS, 'circle');
      c.setAttribute('r', 6);
      links.appendChild(c);
      c.animate(
        Array.from({ length: 11 }, function (_, k) {
          var pt = p.getPointAtLength((L * k) / 10);
          return {
            transform: 'translate(' + pt.x + 'px,' + pt.y + 'px)',
            opacity: k === 0 || k === 10 ? 0 : 1,
          };
        }),
        { duration: 650, delay: Math.max(0, dl - 250), easing: 'ease-in', fill: 'both' },
      );
    });
  }
  function typeWA(id) {
    var el = root.querySelector('#waType');
    el.textContent = '';
    el.className = 't caret2';
    var i = 0;
    T(function tick() {
      if (id !== run) return;
      i += 2;
      el.textContent = waTxt.slice(0, i);
      if (i < waTxt.length) T(tick, 30);
      else el.className = 't';
    }, 1100);
  }
  function showGroup(g, id) {
    groups[g].forEach(function (el) {
      el.classList.remove('out');
      void el.offsetWidth;
      el.classList.add('in');
    });
    ring.style.left = FOCUS[g].ring[0] + 'px';
    ring.style.top = FOCUS[g].ring[1] + 'px';
    ring.classList.remove('go');
    void ring.offsetWidth;
    ring.classList.add('go');
    connectors(g);
    [].forEach.call(stage.querySelectorAll('.sc[data-g="' + g + '"] [data-count]'), function (el) {
      var dl = parseFloat(getComputedStyle(el.closest('.sc')).getPropertyValue('--dl')) * 1000 || 0;
      T(function () {
        if (id === run) countUp(el);
      }, dl + 400);
    });
    if (g === 2) typeWA(id);
  }
  function hideGroup(g) {
    groups[g].forEach(function (el) {
      if (el.classList.contains('in')) {
        el.classList.remove('in');
        el.classList.add('out');
      }
    });
  }
  function setTab(g, dur) {
    tabs.forEach(function (b, i) {
      b.setAttribute('aria-selected', String(i === g));
      var pg = b.querySelector('.pg');
      pg.getAnimations &&
        pg.getAnimations().forEach(function (a) {
          a.cancel();
        });
      pg.style.width = '0';
      if (i === g && dur && pg.animate)
        pg.animate([{ width: '0%' }, { width: '100%' }], {
          duration: dur,
          fill: 'forwards',
          easing: 'linear',
        });
    });
  }
  var HOLD = 6200,
    GAP = 1500;
  function play(g, auto) {
    clearT();
    var id = ++run;
    if (cur >= 0) hideGroup(cur);
    var prev = cur;
    cur = g;
    setTab(g, auto ? HOLD + 900 : 0);
    var delay = prev >= 0 ? 600 : 0;
    T(function () {
      if (id !== run) return;
      box.classList.add('focus');
      camera(FOCUS[g], zoomFor());
      T(function () {
        if (id === run) showGroup(g, id);
      }, 700);
      if (!auto) return;
      T(function () {
        if (id !== run) return;
        hideGroup(g);
        T(function () {
          if (id !== run) return;
          if (!isMobile()) idle();
          box.classList.remove('focus');
        }, 500);
        T(function () {
          if (id !== run) return;
          if (visible) play((g + 1) % 3, true);
          else stalled = true;
        }, 500 + GAP);
      }, 700 + HOLD);
    }, delay);
  }
  idle();
  if (reduced) {
    groups[0].forEach(function (el) {
      el.classList.add('in');
    });
    cur = 0;
    setTab(0, 0);
    root.querySelector('#waType').textContent = waTxt;
    tabs.forEach(function (b, i) {
      b.addEventListener('click', function () {
        groups.forEach(function (gr) {
          gr.forEach(function (el) {
            el.classList.remove('in');
          });
        });
        groups[i].forEach(function (el) {
          el.classList.add('in');
        });
        setTab(i, 0);
      });
    });
    return function () {};
  }
  tabs.forEach(function (b, i) {
    b.addEventListener('click', function () {
      play(i, false);
      var id = run;
      T(
        function () {
          if (id === run) play((i + 1) % 3, true);
        },
        700 + HOLD + 1400,
      );
    });
  });
  var io = new IntersectionObserver(
    function (es) {
      visible = es[0].isIntersecting;
      if (visible && !started) {
        started = true;
        T(function () {
          play(0, true);
        }, 900);
      } else if (visible && stalled) {
        stalled = false;
        play((cur + 1) % 3, true);
      }
    },
    { threshold: 0.35 },
  );
  io.observe(box);
  var onResize = function () {
    if (cur >= 0 && box.classList.contains('focus')) camera(FOCUS[cur], zoomFor());
    else idle();
  };
  window.addEventListener('resize', onResize);
  return function destroy() {
    run++;
    clearT();
    io.disconnect();
    window.removeEventListener('resize', onResize);
  };
}
