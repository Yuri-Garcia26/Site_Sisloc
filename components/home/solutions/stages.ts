// Ilustrações animadas dos cards ERP, Gestão Estratégica e Gestão de Rotas (decorativas, aria-hidden).
// Os IDs/classes começam com sx- e são usados por solutionsEngine.ts — não renomear.

export const STAGE_GE = `<span class="sx-glow" style="top:45%"></span>
<div class="sx-dash" id="sx-dash">
<div class="sx-dh"><span><small>Faturamento · novembro</small><b id="sx-geV">R$ 1,28 mi</b></span><span class="sx-up">↗ 12%</span></div>
<svg class="sx-area" viewBox="0 0 300 80" preserveAspectRatio="none">
<defs><linearGradient id="sx-geG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7200" stop-opacity=".28"/><stop offset="1" stop-color="#ff7200" stop-opacity="0"/></linearGradient>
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
<svg class="sx-pin" id="sx-pinA" viewBox="0 0 24 24" style="left:10%;top:87%"><path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12Z" fill="#322b2a"/><circle cx="12" cy="10" r="3" fill="#fff"/></svg>
<svg class="sx-pin" id="sx-pinB" viewBox="0 0 24 24" style="left:75%;top:17.4%"><path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12Z" fill="#ff7200"/><circle cx="12" cy="10" r="3" fill="#fff"/></svg>
<span class="sx-truckDot" id="sx-tDot"><svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><path d="M2 16V6h11v10H2Zm11-7h5l3 4v3h-8Z"/><circle cx="6" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/></svg></span>
</div>
<div class="sx-eta" id="sx-eta"><small>REMESSA #10482</small><b id="sx-etaV">6 min</b><span class="sx-st"><i></i><span id="sx-etaS">Motorista a caminho</span></span></div>`;
