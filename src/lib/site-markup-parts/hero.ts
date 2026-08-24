export const HERO_HTML = String.raw`<!-- ============ HERO ============ -->
<header id="topo" style="position:relative;min-height:94vh;display:flex;align-items:center;overflow:hidden;background:radial-gradient(90% 70% at 88% 4%,rgba(242,183,5,.20),transparent 55%),radial-gradient(70% 60% at 6% 92%,rgba(14,138,79,.16),transparent 60%),var(--gc-white)">
  <div class="gc-grid-bg"></div>
  <div class="gc-aurora" style="width:560px;height:560px;background:#57C68A;opacity:.34;top:-260px;right:-160px"></div>
  <div class="gc-aurora" style="width:420px;height:420px;background:#F2B705;opacity:.3;bottom:-220px;left:-160px;animation-delay:-6s"></div>
  <div class="gc-aurora" style="width:340px;height:340px;background:#5C79D6;opacity:.18;top:40%;left:44%;animation-delay:-11s"></div>
  <div class="gc-scan"></div>
  <div class="gc-noise"></div>

  <svg class="gc-waves" viewBox="0 0 1200 360" preserveAspectRatio="none" style="bottom:0;height:360px;opacity:.85" aria-hidden="true">
    <path d="M-760 90C-260 210 40 -20 420 105S1030 250 1430 75s520 -20 940 110" stroke="#F2B705"/>
    <path d="M-760 145C-260 265 80 35 450 160S1040 305 1450 130s520 -5 940 125" stroke="#0E8A4F"/>
    <path d="M-760 205C-250 325 90 95 470 220S1060 365 1470 190s520 5 940 135" stroke="#1B3A93"/>
    <path d="M-760 265C-230 385 120 155 500 280S1080 425 1490 250s520 15 940 145" stroke="#EE7623"/>
    <path d="M-760 325C-210 445 150 215 530 340S1100 485 1510 310s520 25 940 155" stroke="#B8503C"/>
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
      <div class="gc-home-quicklinks" aria-label="Explore o RoboHub">
        <a href="/equipes"><span>73</span><small>equipes no diretório</small></a>
        <a href="/mapa"><span>22</span><small>estados representados</small></a>
        <a href="/premios"><span>2003</span><small>primeira temporada registrada</small></a>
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
    </div>
  </div>

  <div class="gc-marquee" style="position:absolute;bottom:0;left:0;right:0;padding:14px 0;border-top:1px solid var(--gc-line);background:rgba(255,255,255,.6);backdrop-filter:blur(8px)">
    <div class="gc-marquee__track gc-caption">
      <span>Equipes</span><span>·</span><span>Competições</span><span>·</span><span>Prêmios</span><span>·</span><span>Projetos</span><span>·</span><span>Robótica brasileira</span><span>·</span>
      <span>Equipes</span><span>·</span><span>Competições</span><span>·</span><span>Prêmios</span><span>·</span><span>Projetos</span><span>·</span><span>Robótica brasileira</span><span>·</span>
    </div>
  </div>
</header>

`;
