export const HERO_HTML = String.raw`<!-- ============ HERO ============ -->
<header id="topo" style="position:relative;min-height:94vh;display:flex;align-items:center;overflow:hidden;background:radial-gradient(90% 70% at 88% 4%,rgba(242,183,5,.20),transparent 55%),radial-gradient(70% 60% at 6% 92%,rgba(14,138,79,.16),transparent 60%),var(--gc-white)">
  <div class="gc-grid-bg"></div>
  <div class="gc-aurora" style="width:560px;height:560px;background:#57C68A;opacity:.34;top:-260px;right:-160px"></div>
  <div class="gc-aurora" style="width:420px;height:420px;background:#F2B705;opacity:.3;bottom:-220px;left:-160px;animation-delay:-6s"></div>
  <div class="gc-aurora" style="width:340px;height:340px;background:#5C79D6;opacity:.18;top:40%;left:44%;animation-delay:-11s"></div>
  <div class="gc-scan"></div>
  <div class="gc-noise"></div>

  <svg class="gc-waves" viewBox="0 0 1200 360" preserveAspectRatio="none" style="bottom:0;height:360px;opacity:.85" aria-hidden="true">
    <path d="M-100 120C60 40 220 200 400 130S740 20 900 110s280 40 420-20" stroke="#F2B705"/>
    <path d="M-100 170C60 90 220 250 400 180S740 70 900 160s280 40 420-20" stroke="#0E8A4F"/>
    <path d="M-100 220C60 140 220 300 400 230S740 120 900 210s280 40 420-20" stroke="#1B3A93"/>
    <path d="M-100 270C60 190 220 350 400 280S740 170 900 260s280 40 420-20" stroke="#EE7623"/>
    <path d="M-100 318C60 238 220 398 400 328S740 218 900 308s280 40 420-20" stroke="#B8503C"/>
  </svg>

  <div aria-hidden="true" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">
    <div class="gc-ghost gc-ghost--green" style="font-size:min(26vw,340px)">BRASIL</div>
  </div>

  <div class="gc-wrap gc-hero__grid" style="z-index:2;display:grid;grid-template-columns:1.05fr .95fr;gap:48px;align-items:center;padding:110px 0 90px">
    <div class="gc-stagger" data-reveal>
      <div class="gc-badge gc-badge--green gc-badge--live">Ecossistema da robótica brasileira</div>
      <h1 class="gc-display" style="font-size:clamp(50px,7vw,104px);margin:22px 0 0">
        <span style="display:block">Robótica feita</span>
        <span class="gc-shimmer" style="display:block">no Brasil</span>
      </h1>
      <p class="gc-body-lg" style="max-width:530px;margin:22px 0 0;text-wrap:pretty">
        Descubra as equipes, competições, prêmios e a presença da robótica em cada região do Brasil.
      </p>
      <div style="display:flex;flex-wrap:wrap;gap:14px;margin-top:34px">
        <a class="gc-btn gc-btn--primary gc-btn--lg" href="/competicoes" data-magnetic>Explorar competições</a>
        <a class="gc-btn gc-btn--ghost gc-btn--lg" href="/mapa" data-magnetic>Ver o mapa</a>
      </div>
      <div style="display:flex;gap:44px;margin-top:52px;flex-wrap:wrap">
        <div><div class="gc-display" style="font-size:44px" data-count="27">0</div><div class="gc-caption">Estados</div></div>
        <div><div class="gc-display" style="font-size:44px" data-count="64">0</div><div class="gc-caption">Tokens</div></div>
        <div><div class="gc-display" style="font-size:44px" data-count="12">0</div><div class="gc-caption">Animações</div></div>
      </div>
    </div>

    <div class="gc-hero__art" style="position:relative;display:flex;align-items:center;justify-content:center;min-height:480px">
      <div class="gc-conic gc-anim-spin" style="width:420px;height:420px;opacity:.75"></div>
      <div class="gc-anim-spin" style="position:absolute;width:360px;height:360px;border-radius:50%;border:1px dashed rgba(20,24,26,.18)"></div>
      <div class="gc-anim-spin" style="position:absolute;width:260px;height:260px;border-radius:50%;border:1px solid rgba(242,183,5,.5);animation-duration:22s;animation-direction:reverse"></div>
      <svg class="gc-anim-bob" viewBox="0 0 300 300" style="position:relative;width:min(400px,80%);filter:drop-shadow(0 22px 30px rgba(20,24,26,.20))" role="img" aria-label="Marca Robótica do Brasil">
        <defs>
          <linearGradient id="rb-g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#57C68A"/><stop offset="1" stop-color="#0B7042"/></linearGradient>
          <linearGradient id="rb-g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F2B705"/><stop offset="1" stop-color="#EE7623"/></linearGradient>
          <linearGradient id="rb-g3" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#1B3A93"/><stop offset="1" stop-color="#5C79D6"/></linearGradient>
        </defs>
        <circle class="gc-anim-spin" cx="150" cy="150" r="136" fill="none" stroke="#EE7623" stroke-width="7" stroke-linecap="round" stroke-dasharray="26 34" style="transform-origin:150px 150px"/><circle class="gc-logo-flash" cx="150" cy="150" r="136" pathLength="100"/><circle class="gc-logo-flash-fill" cx="150" cy="150" r="108"/>
        <circle class="gc-anim-spin" cx="150" cy="150" r="118" fill="none" stroke="rgba(20,24,26,.14)" stroke-width="2" stroke-dasharray="4 10" style="transform-origin:150px 150px;animation-duration:26s;animation-direction:reverse"/>
        <circle cx="106" cy="128" r="50" fill="none" stroke="url(#rb-g1)" stroke-width="20"/>
        <circle cx="194" cy="128" r="50" fill="none" stroke="url(#rb-g3)" stroke-width="20"/>
        <circle cx="150" cy="196" r="50" fill="none" stroke="url(#rb-g2)" stroke-width="20"/>
        <rect x="134" y="134" width="32" height="32" rx="10" fill="#EE7623"/>
        <circle cx="143" cy="150" r="4" fill="#fff"/><circle cx="157" cy="150" r="4" fill="#fff"/>
      </svg>
      <div class="gc-badge gc-badge--gold gc-badge--live" style="position:absolute;top:16px;right:0;animation:gc-float 7s var(--gc-ease) infinite">Poppins 900 italic</div>
      <div class="gc-badge gc-badge--blue" style="position:absolute;bottom:24px;left:0;animation:gc-float 9s var(--gc-ease) infinite;animation-delay:-2s">#0E8A4F · #F2B705 · #1B3A93</div>
    </div>
  </div>

  <div class="gc-marquee" style="position:absolute;bottom:0;left:0;right:0;padding:14px 0;border-top:1px solid var(--gc-line);background:rgba(255,255,255,.6);backdrop-filter:blur(8px)">
    <div class="gc-marquee__track gc-caption">
      <span>Tipografia</span><span>·</span><span>Cor</span><span>·</span><span>Componentes</span><span>·</span><span>Ícones</span><span>·</span><span>Movimento</span><span>·</span><span>Mapa interativo</span><span>·</span>
      <span>Tipografia</span><span>·</span><span>Cor</span><span>·</span><span>Componentes</span><span>·</span><span>Ícones</span><span>·</span><span>Movimento</span><span>·</span><span>Mapa interativo</span><span>·</span>
    </div>
  </div>
</header>

`;
