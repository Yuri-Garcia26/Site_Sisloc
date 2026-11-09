// Ilustrações animadas de cada card (decorativas, aria-hidden). Geradas a partir do protótipo aprovado.
// Os IDs/classes começam com sx- e são usados por solutionsEngine.ts — não renomear.

export const STAGE_ERP = `<span class="sx-glow"></span>
<div class="sx-laptop" aria-label="Simulação: uma locação passando por orçamento, contrato, remessa, faturamento e recebimento no Sisloc ERP" role="img">
<div class="sx-lid"><div class="sx-screen">
<div class="sx-app">
<div class="sx-app-top">
<span class="sx-lg"><b></b>Sisloc</span>
<span class="sx-crumb">Locação / <b id="sx-crumb">Orçamento</b></span>
<span class="sx-live">ao vivo</span>
</div>
<nav class="sx-side" id="sx-side">
<span data-m="0"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h10M4 18h7"/></svg>Comercial</span>
<span data-m="1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>Locação</span>
<span data-m="2"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 16V6h11v10M13 9h5l3 4v3h-8"/><circle cx="6" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>Transporte</span>
<span data-m="3"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h5"/></svg>Fiscal</span>
<span data-m="4"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3"/></svg>Financeiro</span>
</nav>
<div class="sx-main">
<div class="sx-kpis">
<div class="sx-kpi" id="sx-k1"><small>Ocupação da frota</small><strong id="sx-occ">87%</strong><span class="sx-bar"><i id="sx-occBar" style="--w:87%"></i></span></div>
<div class="sx-kpi" id="sx-k2"><small>Contratos ativos</small><strong id="sx-ctr">1.248</strong><span class="sx-d" id="sx-ctrD">+32 no mês</span></div>
<div class="sx-kpi" id="sx-k3"><small>A receber hoje</small><strong id="sx-rcv">R$ 41,2 mil</strong><span class="sx-d">↗ 94% em dia</span></div>
</div>
<div class="sx-stepper" id="sx-stepper">
<span><i>1</i>Orçamento</span><span><i>2</i>Contrato</span><span><i>3</i>Remessa</span><span><i>4</i>Faturamento</span><span><i>5</i>Recebimento</span>
</div>
<div class="sx-views">
<!-- 1 orçamento -->
<div class="sx-view" data-v="0">
<h5>Novo orçamento <span class="sx-pill">ORC-7731</span></h5>
<div class="sx-fld"><label>Cliente</label><div class="sx-in" id="sx-fCli"></div></div>
<div class="sx-fld"><label>Equipamento</label><div class="sx-in" id="sx-fEq"></div></div>
<div class="sx-fld"><label>Período</label><div class="sx-in" id="sx-fPer"></div></div>
<div class="sx-row-end"><div class="sx-total"><small>Total da locação</small><strong id="sx-tot">R$ 0,00</strong></div><span class="sx-btn-s" id="sx-bGer">Gerar contrato</span></div>
</div>
<!-- 2 contrato -->
<div class="sx-view" data-v="1">
<h5>Contrato de locação <span class="sx-pill">#4821</span></h5>
<div class="sx-doc">
<div class="sx-lines"><i style="--w:92%"></i><i style="--w:78%"></i><i style="--w:86%"></i><i style="--w:60%"></i><i style="--w:72%"></i></div>
<div class="sx-stamp" id="sx-stamp">Assinado<br>digitalmente</div>
</div>
<div class="sx-sig" id="sx-sig"><svg viewBox="0 0 180 40"><path d="M4 30c10-18 18-22 22-12s-6 16 2 8 14-22 20-14-2 18 8 10 10-16 18-10 4 10 14 6 20-8 30-6 22 2 34-2"/></svg></div>
<div class="sx-row-end"><span style="font-size:calc(1.35cqw*var(--s));color:var(--ink-3);font-weight:600">Construtora Alfa · 2 equipamentos · 30 dias</span><span class="sx-chip-ok" id="sx-okC">✓ Contrato ativo</span></div>
</div>
<!-- 3 remessa -->
<div class="sx-view" data-v="2">
<h5>Remessa de entrega <span class="sx-pill">REM-10482</span></h5>
<div class="sx-route">
<span class="sx-track"></span><span class="sx-fill" id="sx-rFill"></span>
<span class="sx-pt sx-a"></span><span class="sx-pt sx-b"></span>
<span class="sx-lbl" style="left:calc(3cqw*var(--s))">Pátio</span><span class="sx-lbl" style="left:calc(100% - 3cqw*var(--s))">Obra · Alfa</span>
<svg class="sx-truck" id="sx-truck" viewBox="0 0 60 34"><rect x="2" y="4" width="34" height="20" rx="3" fill="#f26b1d"/><path d="M36 10h12l8 8v6H36z" fill="#0f172a"/><rect x="40" y="12" width="7" height="5" rx="1" fill="#9fd4ff"/><circle cx="12" cy="27" r="5" fill="#0f172a"/><circle cx="12" cy="27" r="2" fill="#fff"/><circle cx="46" cy="27" r="5" fill="#0f172a"/><circle cx="46" cy="27" r="2" fill="#fff"/></svg>
</div>
<div class="sx-row-end"><span style="font-size:calc(1.4cqw*var(--s));font-weight:600;color:var(--ink-2)">Motorista: Carlos · Placa RTA-4E21</span><span class="sx-chip-ok" id="sx-okR">✓ Entregue e conferido</span></div>
</div>
<!-- 4 faturamento -->
<div class="sx-view" data-v="3">
<h5>Faturamento <span class="sx-pill">NF-e 3.214</span></h5>
<div class="sx-nf">
<div class="sx-paper" id="sx-paper"><i style="--w:60%"></i><i style="--w:90%"></i><i style="--w:75%"></i><i style="--w:85%"></i><div class="sx-qr"></div><span class="sx-scan"></span></div>
<ul id="sx-nfList"><li><b></b>Itens e impostos calculados</li><li><b></b>Enviada à SEFAZ</li><li><b></b>NF-e autorizada</li><li><b></b>Boleto gerado</li></ul>
</div>
</div>
<!-- 5 recebimento -->
<div class="sx-view" data-v="4">
<h5>Recebimento <span class="sx-pill">Contas a receber</span></h5>
<div class="sx-fin">
<div class="sx-wa">
<div class="sx-m" id="sx-wa1">Olá, Construtora Alfa! Segue o boleto da locação #4821.<div class="sx-boleto"><i>PDF</i>R$ 7.980,00 · vence 10/12</div><span class="sx-tm">08:02 ✓✓</span></div>
<div class="sx-m" id="sx-wa2" style="background:#fff;align-self:flex-start;border-radius:calc(1cqw*var(--s)) calc(1cqw*var(--s)) calc(1cqw*var(--s)) calc(.3cqw*var(--s))">Pago! Obrigado 👍<span class="sx-tm" style="color:#8a96a8">08:41</span></div>
</div>
<div class="sx-rec">
<small>Recebido hoje</small><strong id="sx-recv">R$ 41,2 mil</strong>
<svg class="sx-spark" viewBox="0 0 120 40" preserveAspectRatio="none"><defs><linearGradient id="sx-sparkG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f26b1d" stop-opacity=".25"/><stop offset="1" stop-color="#f26b1d" stop-opacity="0"/></linearGradient></defs><path class="sx-area" d="M0 34 L15 30 L30 31 L45 24 L60 26 L75 18 L90 20 L105 10 L120 6 L120 40 L0 40Z"/><path d="M0 34 L15 30 L30 31 L45 24 L60 26 L75 18 L90 20 L105 10 L120 6"/></svg>
<span class="sx-chip-ok" id="sx-okF">✓ Baixa automática</span>
</div>
</div>
</div>
</div>
<svg class="sx-cursor" id="sx-cursor" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z" fill="#0f172a" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>
</div>
</div>
</div></div>
<div class="sx-base"></div>
</div>`;

export const STAGE_GE = `<span class="sx-glow" style="top:45%"></span>
<div class="sx-dash" id="sx-dash">
<div class="sx-dh"><span><small>Faturamento · novembro</small><b id="sx-geV">R$ 1,28 mi</b></span><span class="sx-up">↗ 12%</span></div>
<svg class="sx-area" viewBox="0 0 300 80" preserveAspectRatio="none">
<defs><linearGradient id="sx-geG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f26b1d" stop-opacity=".28"/><stop offset="1" stop-color="#f26b1d" stop-opacity="0"/></linearGradient>
<clipPath id="sx-geClip"><rect id="sx-geClipR" x="0" y="0" width="300" height="80"/></clipPath></defs>
<g clip-path="url(#sx-geClip)"><path class="sx-fillA" d="M0 66 C25 62 40 50 60 54 S100 40 120 44 S160 26 180 32 S220 16 240 20 S280 8 300 6 L300 80 L0 80Z"/>
<path class="sx-ln" d="M0 66 C25 62 40 50 60 54 S100 40 120 44 S160 26 180 32 S220 16 240 20 S280 8 300 6"/></g>
<path class="sx-prev" d="M0 70 C30 66 50 62 70 64 S110 54 130 56 S170 46 190 48 S230 40 250 40 S285 34 300 32"/>
</svg>
<div class="sx-days"><span>Jun</span><span>Jul</span><span>Ago</span><span>Set</span><span>Out</span><span>Nov</span></div>
</div>
<div class="sx-gmini sx-gauge"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" class="sx-tr"/><circle cx="20" cy="20" r="15" class="sx-gv" id="sx-geRing"/></svg><span><small>Ocupação</small><b id="sx-geOcc">87%</b></span></div>
<div class="sx-gmini sx-appr-k"><span class="sx-ico">✓</span><span><small>Aprovações hoje</small><b id="sx-geAp">16</b></span></div>`;

export const STAGE_RT = `<div class="sx-map" id="sx-map">
<svg viewBox="0 0 400 230" preserveAspectRatio="xMidYMid slice">
<rect width="400" height="230" fill="#f1eee9"/>
<path class="sx-water" d="M300 0 C320 60 290 90 330 140 C360 180 350 210 380 230 L400 230 L400 0Z"/>
<rect class="sx-park" x="40" y="130" width="70" height="60" rx="8"/>
<g class="sx-blk"><rect x="20" y="20" width="70" height="45" rx="5"/><rect x="110" y="20" width="80" height="45" rx="5"/><rect x="210" y="20" width="70" height="45" rx="5"/><rect x="20" y="85" width="70" height="30" rx="5"/><rect x="130" y="85" width="60" height="70" rx="5"/><rect x="210" y="85" width="70" height="30" rx="5"/><rect x="210" y="135" width="70" height="55" rx="5"/><rect x="130" y="175" width="60" height="45" rx="5"/></g>
<path class="sx-roadE" d="M0 75 H300 M100 0 V230 M200 0 V230 M0 122 H300 M0 200 H300 M300 0 V230"/>
<path class="sx-road" d="M0 75 H300 M100 0 V230 M200 0 V230 M0 122 H300 M0 200 H300 M300 0 V230"/>
<path class="sx-rt-bg" d="M40 200 H100 V122 H200 V75 H300 V40"/>
<path class="sx-rt" id="sx-rtPath" d="M40 200 H100 V122 H200 V75 H300 V40"/>
</svg>
<svg class="sx-pin" id="sx-pinA" viewBox="0 0 24 24" style="left:10%;top:87%"><path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12Z" fill="#0f172a"/><circle cx="12" cy="10" r="3" fill="#fff"/></svg>
<svg class="sx-pin" id="sx-pinB" viewBox="0 0 24 24" style="left:75%;top:17.4%"><path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12Z" fill="#f26b1d"/><circle cx="12" cy="10" r="3" fill="#fff"/></svg>
<span class="sx-truckDot" id="sx-tDot"><svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><path d="M2 16V6h11v10H2Zm11-7h5l3 4v3h-8Z"/><circle cx="6" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/></svg></span>
</div>
<div class="sx-eta" id="sx-eta"><small>REMESSA #10482</small><b id="sx-etaV">6 min</b><span class="sx-st"><i></i><span id="sx-etaS">Motorista a caminho</span></span></div>`;

export const STAGE_ISA = `<span class="sx-glow" style="background:rgba(242,107,29,.3)"></span>
<div class="sx-chat" id="sx-chat">
<div class="sx-m sx-u sx-on">Quanto faturei com plataformas este mês?</div>
<div class="sx-m sx-a"><span class="sx-who"><i></i>ISA</span><span class="sx-ans"></span></div>
</div>`;

