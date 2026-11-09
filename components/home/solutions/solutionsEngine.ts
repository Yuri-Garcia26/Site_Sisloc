// Motor das animações dos cards ERP, Gestão Estratégica e Gestão de Rotas (Home).
// ERP: notebook simulando uma locação (orçamento → contrato → remessa → faturamento → recebimento).
// Gestão Estratégica: painel de BI que anima uma vez, ao rolar. Rotas: caminhão percorrendo o mapa.
// ERP e Rotas só animam enquanto visíveis; com "reduzir movimento" mostram o estado final.
// Os IDs e classes (sx-) vêm de stages.ts e de Solutions.tsx.

type Timer = (fn: () => void, ms: number) => void;

export function createSolutions(root: HTMLElement): () => void {
  let dead = false;
  const timers: number[] = [];
  const observers: IntersectionObserver[] = [];
  const later: Timer = (fn, ms) => {
    timers.push(window.setTimeout(() => !dead && fn(), ms));
  };
  const frame = (fn: FrameRequestCallback) => {
    if (!dead) requestAnimationFrame(fn);
  };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = root) =>
    c.querySelector<T>(s);
  const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = root) => [
    ...c.querySelectorAll<T>(s),
  ];
  const watch = (
    el: Element,
    cb: (on: boolean, o: IntersectionObserver) => void,
    threshold: number,
  ) => {
    const o = new IntersectionObserver((es) => cb(es[0].isIntersecting, o), { threshold });
    o.observe(el);
    observers.push(o);
  };

  // Luz que segue o cursor no card.
  $$('.sx-card').forEach((c) =>
    c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', `${e.clientX - r.left}px`);
      c.style.setProperty('--my', `${e.clientY - r.top}px`);
    }),
  );

  // Laço que só roda com o card visível: run recebe o timer e chama next() ao terminar a volta.
  function loop(el: Element, run: (t: Timer, next: () => void) => void) {
    let vis = false;
    let busy = false;
    const go = () => {
      if (!vis) {
        busy = false;
        return;
      }
      busy = true;
      run(later, () => later(go, 0));
    };
    watch(
      el,
      (on) => {
        vis = on;
        if (vis && !busy) go();
      },
      0.3,
    );
  }

  const brl = (v: number) =>
    'R$ ' +
    v
      .toFixed(2)
      .replace('.', ',')
      .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const mil = (v: number) => `R$ ${v.toFixed(1).replace('.', ',')} mil`;
  function count(el: Element, from: number, to: number, ms: number, fmt: (v: number) => string) {
    const t0 = performance.now();
    const step = (n: number) => {
      const p = Math.min(1, (n - t0) / ms);
      el.textContent = fmt(from + (to - from) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) frame(step);
    };
    step(t0);
  }
  function typeIn(el: HTMLElement, txt: string, speed: number, done: () => void) {
    el.textContent = '';
    el.classList.add('sx-caret');
    let i = 0;
    const k = () => {
      i++;
      el.textContent = txt.slice(0, i);
      if (i < txt.length) later(k, speed);
      else {
        el.classList.remove('sx-caret');
        done();
      }
    };
    k();
  }
  const restart = (el: Element, cls: string) => {
    el.classList.remove(cls);
    void (el as HTMLElement).offsetWidth;
    el.classList.add(cls);
  };

  /* ================= ERP ================= */
  const erp = $('#sx-erp');
  if (erp) {
    const card: HTMLElement = erp;
    const views = $$('.sx-view', erp);
    const steps = $$('#sx-stepper span', erp);
    const side = $$('#sx-side span', erp);
    const mods = $$('#sx-mods span[data-m]', erp);
    const cur = $('#sx-cursor', erp)!;
    const main = $('.sx-main', erp)!;
    const el = (id: string) => $(id, erp)!;
    const crumbs = ['Orçamento', 'Contrato', 'Remessa', 'Faturamento', 'Recebimento'];
    let ctr = 1248;
    let rcv = 41.2;

    const setStep = (i: number) => {
      views.forEach((v, k) => v.classList.toggle('sx-on', k === i));
      steps.forEach((s, k) => {
        s.classList.toggle('sx-on', k === i);
        s.classList.toggle('sx-done', k < i);
      });
      side.forEach((s, k) => s.classList.toggle('sx-on', k === i));
      mods.forEach((s) => s.classList.toggle('sx-on', Number(s.dataset.m) === i));
      el('#sx-crumb').textContent = crumbs[i];
    };
    const moveCursor = (target: Element | null) => {
      if (!target) return;
      const a = main.getBoundingClientRect();
      const b = target.getBoundingClientRect();
      cur.style.left = `${((b.left - a.left + b.width * 0.6) / a.width) * 100}%`;
      cur.style.top = `${((b.top - a.top + b.height * 0.55) / a.height) * 100}%`;
    };
    const click = (target: HTMLElement, cb: () => void) => {
      moveCursor(target);
      later(() => {
        restart(cur, 'sx-click');
        target.classList.add('sx-press');
        later(() => {
          target.classList.remove('sx-press');
          cb();
        }, 220);
      }, 850);
    };

    if (reduced) {
      setStep(0);
      el('#sx-fCli').textContent = 'Construtora Alfa';
      el('#sx-fEq').textContent = '2× Plataforma tesoura 12 m';
      el('#sx-fPer').textContent = '30 dias';
      el('#sx-tot').textContent = 'R$ 7.980,00';
      cur.style.display = 'none';
    } else {
      loop(erp, (T, next) => {
        const fields = ['#sx-fCli', '#sx-fEq', '#sx-fPer'].map(el);
        const [cli, eq, per] = fields;

        // 1 orçamento
        setStep(0);
        fields.forEach((f) => {
          f.textContent = '';
          f.classList.remove('sx-focus');
        });
        el('#sx-tot').textContent = 'R$ 0,00';
        moveCursor(cli);
        T(() => {
          cli.classList.add('sx-focus');
          typeIn(cli, 'Construtora Alfa', 45, () => {
            cli.classList.remove('sx-focus');
            eq.classList.add('sx-focus');
            moveCursor(eq);
            typeIn(eq, '2× Plataforma tesoura 12 m', 32, () => {
              eq.classList.remove('sx-focus');
              per.classList.add('sx-focus');
              moveCursor(per);
              typeIn(per, '30 dias · 02/11 a 01/12', 30, () => {
                per.classList.remove('sx-focus');
                count(el('#sx-tot'), 0, 7980, 900, brl);
                T(() => click(el('#sx-bGer'), contract), 1000);
              });
            });
          });
        }, 500);

        // 2 contrato
        function contract() {
          setStep(1);
          ['#sx-stamp', '#sx-sig', '#sx-okC'].forEach((s) => el(s).classList.remove('sx-on'));
          moveCursor(el('#sx-sig'));
          T(() => el('#sx-sig').classList.add('sx-on'), 600);
          T(() => el('#sx-stamp').classList.add('sx-on'), 1700);
          T(() => {
            el('#sx-okC').classList.add('sx-on');
            ctr++;
            count(el('#sx-ctr'), ctr - 1, ctr, 600, (v) => Math.round(v).toLocaleString('pt-BR'));
            el('#sx-ctrD').textContent = '+33 no mês';
            restart(el('#sx-k2'), 'sx-flash');
          }, 2200);
          T(shipment, 3600);
        }

        // 3 remessa
        function shipment() {
          setStep(2);
          const tr = el('#sx-truck');
          const fill = el('#sx-rFill');
          el('#sx-okR').classList.remove('sx-on');
          tr.style.transition = 'none';
          fill.style.transition = 'none';
          tr.style.left = 'calc(3cqw*var(--s))';
          fill.style.width = '0';
          void tr.offsetWidth;
          moveCursor(el('#sx-okR'));
          T(() => {
            const ease = '2s cubic-bezier(.5,0,.3,1)';
            tr.style.transition = `left ${ease}`;
            fill.style.transition = `width ${ease}`;
            tr.style.left = 'calc(100% - 3cqw*var(--s))';
            fill.style.width = 'calc(100% - 6cqw*var(--s))';
          }, 300);
          T(() => {
            el('#sx-okR').classList.add('sx-on');
            el('#sx-occ').textContent = '88%';
            el('#sx-occBar').style.setProperty('--w', '88%');
            restart(el('#sx-k1'), 'sx-flash');
          }, 2500);
          T(billing, 3700);
        }

        // 4 faturamento
        function billing() {
          setStep(3);
          const items = $$('#sx-nfList li', card);
          items.forEach((l) => l.classList.remove('sx-ok'));
          restart(el('#sx-paper'), 'sx-go');
          moveCursor(el('#sx-nfList'));
          items.forEach((l, k) => T(() => l.classList.add('sx-ok'), 500 + k * 600));
          T(receipt, 3500);
        }

        // 5 recebimento
        function receipt() {
          setStep(4);
          ['#sx-wa1', '#sx-wa2', '#sx-okF'].forEach((s) => el(s).classList.remove('sx-on'));
          el('#sx-recv').textContent = mil(rcv);
          moveCursor($('.sx-wa', card));
          T(() => el('#sx-wa1').classList.add('sx-on'), 400);
          T(() => el('#sx-wa2').classList.add('sx-on'), 1500);
          T(() => {
            el('#sx-okF').classList.add('sx-on');
            const from = rcv;
            rcv = Number((rcv + 8).toFixed(1));
            count(el('#sx-recv'), from, rcv, 800, mil);
            el('#sx-rcv').textContent = mil(rcv);
            restart(el('#sx-k3'), 'sx-flash');
          }, 2100);
          T(() => {
            if (rcv > 80) {
              rcv = 41.2;
              ctr = 1248;
            }
            next();
          }, 4200);
        }
      });
    }
  }

  /* ================= Gestão Estratégica (uma vez, ao rolar) ================= */
  const ge = $('#sx-ge');
  if (ge) {
    const clip = $<SVGRectElement>('#sx-geClipR', ge)!;
    const ring = $<SVGCircleElement>('#sx-geRing', ge)!;
    const C = 94.25;
    const setOcc = (p: number) => ring.style.setProperty('--o', (C * (1 - p / 100)).toFixed(2));
    if (reduced) setOcc(87);
    else {
      clip.setAttribute('width', '0');
      setOcc(0);
      $('#sx-geOcc', ge)!.textContent = '0%';
      $('#sx-geV', ge)!.textContent = 'R$ 0,90 mi';
      $('#sx-geAp', ge)!.textContent = '0';
      watch(
        ge,
        (on, o) => {
          if (!on) return;
          o.disconnect();
          const t0 = performance.now();
          const draw = (n: number) => {
            const p = Math.min(1, (n - t0) / 1600);
            clip.setAttribute('width', (300 * (1 - Math.pow(1 - p, 3))).toFixed(1));
            if (p < 1) frame(draw);
          };
          draw(t0);
          count(
            $('#sx-geV', ge)!,
            0.9,
            1.28,
            1600,
            (v) => `R$ ${v.toFixed(2).replace('.', ',')} mi`,
          );
          later(() => {
            setOcc(87);
            count($('#sx-geOcc', ge)!, 0, 87, 1200, (v) => `${Math.round(v)}%`);
            count($('#sx-geAp', ge)!, 0, 16, 1200, (v) => String(Math.round(v)));
          }, 300);
        },
        0.4,
      );
    }
  }

  /* ================= Gestão de Rotas ================= */
  const rt = $('#sx-rt');
  if (rt) {
    const map = $('#sx-map', rt)!;
    const path = $<SVGPathElement>('#sx-rtPath', rt)!;
    const dot = $('#sx-tDot', rt)!;
    const svg = map.querySelector('svg')!;
    const eta = $('#sx-eta', rt)!;
    const etaV = $('#sx-etaV', rt)!;
    const etaS = $('#sx-etaS', rt)!;
    const pinA = $('#sx-pinA', rt)!;
    const pinB = $('#sx-pinB', rt)!;
    const L = path.getTotalLength();
    path.style.setProperty('--L', String(L));
    const place = (len: number) => {
      const pt = path.getPointAtLength(len);
      const m = svg.getScreenCTM();
      if (!m) return;
      const r = map.getBoundingClientRect();
      dot.style.transform = `translate(${pt.x * m.a + m.e - r.left}px,${pt.y * m.d + m.f - r.top}px)`;
    };
    place(0);
    pinA.classList.add('sx-on');
    pinB.classList.add('sx-on');
    if (reduced) {
      path.style.strokeDashoffset = '0';
      place(L * 0.7);
    } else {
      loop(rt, (T, next) => {
        pinA.classList.remove('sx-on');
        pinB.classList.remove('sx-on');
        eta.classList.remove('sx-arrived');
        etaV.textContent = '6 min';
        etaS.textContent = 'Motorista a caminho';
        path.style.strokeDashoffset = String(L);
        place(0);
        T(() => pinA.classList.add('sx-on'), 200);
        T(() => pinB.classList.add('sx-on'), 450);
        T(() => {
          const t0 = performance.now();
          const D = 4200;
          const drive = (n: number) => {
            const p = Math.min(1, (n - t0) / D);
            const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
            path.style.strokeDashoffset = String(L * (1 - e));
            place(L * e);
            const min = Math.max(0, Math.ceil(6 * (1 - e)));
            etaV.textContent = min > 0 ? `${min} min` : 'Chegou';
            if (p < 1) frame(drive);
            else {
              eta.classList.add('sx-arrived');
              etaS.textContent = 'Cliente avisado no WhatsApp';
            }
          };
          drive(t0);
        }, 900);
        T(next, 8000);
      });
    }
  }

  return () => {
    dead = true;
    timers.forEach(clearTimeout);
    observers.forEach((o) => o.disconnect());
  };
}
