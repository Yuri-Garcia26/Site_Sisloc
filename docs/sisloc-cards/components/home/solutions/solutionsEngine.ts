// @ts-nocheck
// Motor das animações da seção "Soluções integradas" (Home).
// ERP: notebook simulando uma locação (orçamento → contrato → remessa → faturamento → recebimento).
// Força de Vendas: kanban · Gestão Estratégica: aprovação no celular · Services: checklist ·
// Rotas: caminhão no mapa · ISA: chat. Cada card só anima enquanto está visível; respeita "reduzir movimento".

export function createSolutions(root: HTMLElement) {
  var dead = false, ALL = [], OBS = [];
  function T0(f, ms) { ALL.push(setTimeout(function () { if (!dead) f(); }, ms)); }

  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function(s,c){return (c||root).querySelector(s)}, $$ = function(s,c){return [].slice.call((c||root).querySelectorAll(s))};

  /* spotlight */
  $$(".sx-card").forEach(function(c){c.addEventListener("pointermove",function(e){var r=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-r.left+"px");c.style.setProperty("--my",e.clientY-r.top+"px")})});

  /* utilitário: laço que só roda com o card visível */
  function loop(el, run){
    var vis=false, busy=false, timers=[];
    function T(f,ms){var t=setTimeout(function(){if(!dead)f()},ms);ALL.push(t);return t}
    function go(){ if(!vis){busy=false;return} busy=true; run(T, function(){ T(go, 0) }); }
    var o=new IntersectionObserver(function(es){vis=es[0].isIntersecting; if(vis&&!busy) go();},{threshold:.3}); o.observe(el); OBS.push(o);
  }
  function brl(v){return "R$ "+v.toFixed(2).replace(".",",").replace(/\B(?=(\d{3})+(?!\d))/g,".")}
  function count(el,from,to,ms,fmt){var t0=performance.now();(function s(n){var p=Math.min(1,(n-t0)/ms),e=1-Math.pow(1-p,3);el.textContent=fmt(from+(to-from)*e);if(p<1)(dead||requestAnimationFrame(s))})(t0)}
  function typeIn(el,txt,T,speed,done){el.textContent="";el.classList.add("sx-caret");var i=0;(function k(){i++;el.textContent=txt.slice(0,i);if(i<txt.length)T(k,speed);else{el.classList.remove("sx-caret");done&&done()}})()}

  /* ================= ERP ================= */
  (function(){
    var card=$("#sx-erp"), views=$$(".sx-view",card), steps=$$("#sx-stepper span"), side=$$("#sx-side span"), mods=$$("#sx-mods span[data-m]"), cur=$("#sx-cursor"), main=$(".sx-main",card);
    var crumbs=["Orçamento","Contrato","Remessa","Faturamento","Recebimento"];
    var ctr=1248, rcv=41.2;
    function setStep(i){
      views.forEach(function(v,k){v.classList.toggle("sx-on",k===i)});
      steps.forEach(function(s,k){s.classList.toggle("sx-on",k===i);s.classList.toggle("sx-done",k<i)});
      side.forEach(function(s,k){s.classList.toggle("sx-on",k===i)});
      mods.forEach(function(s){s.classList.toggle("sx-on",+s.dataset.m===i)});
      $("#sx-crumb").textContent=crumbs[i];
    }
    function moveCursor(el){ if(!el) return; var a=main.getBoundingClientRect(), b=el.getBoundingClientRect();
      cur.style.left=((b.left-a.left+b.width*.6)/a.width*100)+"%"; cur.style.top=((b.top-a.top+b.height*.55)/a.height*100)+"%"; }
    function click(T,el,cb){ moveCursor(el); T(function(){cur.classList.remove("sx-click");void cur.offsetWidth;cur.classList.add("sx-click"); el.classList.add("sx-press"); T(function(){el.classList.remove("sx-press");cb&&cb()},220)},850) }
    function flash(id){var k=$(id);k.classList.remove("sx-flash");void k.offsetWidth;k.classList.add("sx-flash")}

    if(reduced){ setStep(0); $("#sx-fCli").textContent="Construtora Alfa"; $("#sx-fEq").textContent="2× Plataforma tesoura 12 m"; $("#sx-fPer").textContent="30 dias"; $("#sx-tot").textContent="R$ 7.980,00"; cur.style.display="none"; return; }

    loop(card,function(T,next){
      var t=0;
      /* 1 orçamento */
      setStep(0); ["#sx-fCli","#sx-fEq","#sx-fPer"].forEach(function(s){$(s).textContent="";$(s).classList.remove("sx-focus")}); $("#sx-tot").textContent="R$ 0,00";
      moveCursor($("#sx-fCli"));
      T(function(){ $("#sx-fCli").classList.add("sx-focus"); typeIn($("#sx-fCli"),"Construtora Alfa",T,45,function(){
        $("#sx-fCli").classList.remove("sx-focus"); $("#sx-fEq").classList.add("sx-focus"); moveCursor($("#sx-fEq"));
        typeIn($("#sx-fEq"),"2× Plataforma tesoura 12 m",T,32,function(){
          $("#sx-fEq").classList.remove("sx-focus"); $("#sx-fPer").classList.add("sx-focus"); moveCursor($("#sx-fPer"));
          typeIn($("#sx-fPer"),"30 dias · 02/11 a 01/12",T,30,function(){
            $("#sx-fPer").classList.remove("sx-focus"); count($("#sx-tot"),0,7980,900,brl);
            T(function(){ click(T,$("#sx-bGer"),step2) },1000);
          });
        });
      })},500);
      /* 2 contrato */
      function step2(){
        setStep(1); $("#sx-stamp").classList.remove("sx-on"); $("#sx-sig").classList.remove("sx-on"); $("#sx-okC").classList.remove("sx-on");
        moveCursor($("#sx-sig"));
        T(function(){ $("#sx-sig").classList.add("sx-on") },600);
        T(function(){ $("#sx-stamp").classList.add("sx-on") },1700);
        T(function(){ $("#sx-okC").classList.add("sx-on"); ctr++; var c=$("#sx-ctr"); count(c,ctr-1,ctr,600,function(v){return Math.round(v).toLocaleString("pt-BR")}); $("#sx-ctrD").textContent="+33 no mês"; flash("#sx-k2"); },2200);
        T(step3,3600);
      }
      /* 3 remessa */
      function step3(){
        setStep(2); var tr=$("#sx-truck"), f=$("#sx-rFill"); $("#sx-okR").classList.remove("sx-on");
        tr.style.transition="none"; f.style.transition="none"; tr.style.left="calc(3cqw*var(--s))"; f.style.width="0"; void tr.offsetWidth;
        moveCursor($("#sx-okR"));
        T(function(){ tr.style.transition="left 2s cubic-bezier(.5,0,.3,1)"; f.style.transition="width 2s cubic-bezier(.5,0,.3,1)"; tr.style.left="calc(100% - 3cqw*var(--s))"; f.style.width="calc(100% - 6cqw*var(--s))"; },300);
        T(function(){ $("#sx-okR").classList.add("sx-on"); $("#sx-occ").textContent="88%"; $("#sx-occBar").style.setProperty("--w","88%"); flash("#sx-k1"); },2500);
        T(step4,3700);
      }
      /* 4 faturamento */
      function step4(){
        setStep(3); var li=$$("#sx-nfList li"); li.forEach(function(l){l.classList.remove("sx-ok")}); var p=$("#sx-paper"); p.classList.remove("sx-go"); void p.offsetWidth; p.classList.add("sx-go");
        moveCursor($("#sx-nfList"));
        li.forEach(function(l,k){T(function(){l.classList.add("sx-ok")},500+k*600)});
        T(step5,3500);
      }
      /* 5 recebimento */
      function step5(){
        setStep(4); $("#sx-wa1").classList.remove("sx-on"); $("#sx-wa2").classList.remove("sx-on"); $("#sx-okF").classList.remove("sx-on"); $("#sx-recv").textContent="R$ "+rcv.toFixed(1).replace(".",",")+" mil";
        moveCursor($(".sx-wa"));
        T(function(){$("#sx-wa1").classList.add("sx-on")},400);
        T(function(){$("#sx-wa2").classList.add("sx-on")},1500);
        T(function(){ $("#sx-okF").classList.add("sx-on"); var from=rcv; rcv=+(rcv+8).toFixed(1); count($("#sx-recv"),from,rcv,800,function(v){return "R$ "+v.toFixed(1).replace(".",",")+" mil"}); $("#sx-rcv").textContent="R$ "+rcv.toFixed(1).replace(".",",")+" mil"; flash("#sx-k3"); },2100);
        T(function(){ if(rcv>80){rcv=41.2;ctr=1248;} next(); },4200);
      }
    });
  })();

  /* ================= Força de Vendas ================= */
  (function(){
    var f=$("#sx-funnel");
    if(reduced){f.classList.add("sx-on");return}
    var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){f.classList.add("sx-on");o.disconnect()}},{threshold:.4}); o.observe(f); OBS.push(o);
  })();

  /* ================= Gestão Estratégica (uma vez, ao rolar) ================= */
  (function(){
    var card=$("#sx-ge"), clip=$("#sx-geClipR"), ring=$("#sx-geRing"), C=94.25;
    function setOcc(p){ring.style.setProperty("--o",(C*(1-p/100)).toFixed(2))}
    if(reduced){setOcc(87);return}
    clip.setAttribute("width","0"); setOcc(0); $("#sx-geOcc").textContent="0%"; $("#sx-geV").textContent="R$ 0,90 mi"; $("#sx-geAp").textContent="0";
    var o=new IntersectionObserver(function(es){ if(!es[0].isIntersecting) return; o.disconnect();
      var t0=performance.now();
      (function s(n){var p=Math.min(1,(n-t0)/1600),e=1-Math.pow(1-p,3);clip.setAttribute("width",(300*e).toFixed(1));if(p<1)(dead||requestAnimationFrame(s))})(t0);
      count($("#sx-geV"),0.9,1.28,1600,function(v){return "R$ "+v.toFixed(2).replace(".",",")+" mi"});
      T0(function(){setOcc(87);count($("#sx-geOcc"),0,87,1200,function(v){return Math.round(v)+"%"});count($("#sx-geAp"),0,16,1200,function(v){return Math.round(v)})},300);
    },{threshold:.4}); o.observe(card); OBS.push(o);
  })();

  /* ================= Services (uma vez, ao rolar) ================= */
  (function(){
    var w=$("#sx-svImg");
    if(reduced){w.classList.add("sx-on");return}
    var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){w.classList.add("sx-on");o.disconnect()}},{threshold:.35}); o.observe(w); OBS.push(o);
  })();

  /* ================= Rotas ================= */
  (function(){
    var card=$("#sx-rt"), map=$("#sx-map"), path=$("#sx-rtPath"), dot=$("#sx-tDot"), svg=map.querySelector("svg"), eta=$("#sx-eta"), ev=$("#sx-etaV"), es=$("#sx-etaS");
    var L=path.getTotalLength(); path.style.setProperty("--L",L);
    function place(len){ var pt=path.getPointAtLength(len), m=svg.getScreenCTM(), r=map.getBoundingClientRect(); var x=pt.x*m.a+m.e-r.left, y=pt.y*m.d+m.f-r.top; dot.style.transform="translate("+x+"px,"+y+"px)"; }
    place(0);$("#sx-pinA").classList.add("sx-on");$("#sx-pinB").classList.add("sx-on");
    if(reduced){path.style.strokeDashoffset=0;place(L*.7);$("#sx-pinA").classList.add("sx-on");$("#sx-pinB").classList.add("sx-on");return}
    loop(card,function(T,next){
      var a=$("#sx-pinA"), b=$("#sx-pinB"); a.classList.remove("sx-on"); b.classList.remove("sx-on"); eta.classList.remove("sx-arrived"); ev.textContent="6 min"; es.textContent="Motorista a caminho"; path.style.strokeDashoffset=L; place(0);
      T(function(){a.classList.add("sx-on")},200); T(function(){b.classList.add("sx-on")},450);
      T(function(){
        var t0=performance.now(), D=4200;
        (function s(n){ var p=Math.min(1,(n-t0)/D), e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2; path.style.strokeDashoffset=L*(1-e); place(L*e);
          var m=Math.max(0,Math.ceil(6*(1-e))); ev.textContent=m>0?m+" min":"Chegou";
          if(p<1) (dead||requestAnimationFrame(s)); else { eta.classList.add("sx-arrived"); es.textContent="Cliente avisado no WhatsApp"; }
        })(t0);
      },900);
      T(next,8000);
    });
  })();

  /* ================= ISA ================= */
  (function(){
    var card=$("#sx-isa"), m=$$("#sx-chat .sx-m"), ans=$("#sx-chat .sx-ans");
    var txt="Em novembro, plataformas faturaram R$ 186 mil, 14% acima de outubro. A tesoura 12 m lidera, com 92% de ocupação.";
    if(reduced){m.forEach(function(x){x.classList.add("sx-on")});ans.textContent=txt;return}
    loop(card,function(T,next){
      m.forEach(function(x){x.classList.remove("sx-on")}); ans.innerHTML="";
      T(function(){m[0].classList.add("sx-on")},300);
      T(function(){m[1].classList.add("sx-on"); ans.innerHTML='<span class="sx-typing"><i></i><i></i><i></i></span>'},1100);
      T(function(){ var i=0; (function k(){ i+=2; ans.textContent=txt.slice(0,i); if(i<txt.length) T(k,28); })() },2300);
      T(next,9000);
    });
  })();

  return function () { dead = true; ALL.forEach(clearTimeout); OBS.forEach(function (o) { o.disconnect(); }); };
}
