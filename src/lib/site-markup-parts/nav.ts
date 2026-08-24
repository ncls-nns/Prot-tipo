export const NAV_HTML = String.raw`<!-- ============ NAV ============ -->
<nav class="gc-nav">
  <a href="/" style="display:flex;align-items:center;gap:12px">
    <svg width="40" height="40" viewBox="0 0 100 100" aria-label="Robótica do Brasil" role="img">
      <circle class="gc-logo-ring" cx="50" cy="50" r="45" fill="none" stroke="#EE7623" stroke-width="4" stroke-linecap="round" stroke-dasharray="10 12" style="transform-origin:50px 50px"/><circle class="gc-logo-flash" cx="50" cy="50" r="45" pathLength="100"/><circle class="gc-logo-flash-fill" cx="50" cy="50" r="38"/><circle cx="34" cy="42" r="17" fill="none" stroke="#0E8A4F" stroke-width="7"/><circle cx="66" cy="42" r="17" fill="none" stroke="#1B3A93" stroke-width="7"/><circle cx="50" cy="66" r="17" fill="none" stroke="#F2B705" stroke-width="7"/><rect x="45" y="45" width="10" height="10" rx="3" fill="#EE7623"/>
    </svg>
    <span style="font-family:var(--gc-display);font-weight:900;font-style:italic;letter-spacing:-.02em;font-size:16px;text-transform:uppercase;transform:skewX(-6deg);display:inline-block">Robo<span style="color:var(--gc-green)">Hub</span></span>
  </a>
  <div class="gc-nav__search">
    <label class="gc-search-field" aria-label="Buscar no RoboHub">
      <span aria-hidden="true">⌕</span>
      <input type="search" data-global-search-input placeholder="Buscar equipe, competição ou prêmio..." autocomplete="off" />
      <kbd>/</kbd>
    </label>
    <div class="gc-search-panel" data-global-search-panel aria-hidden="true">
      <div class="gc-search-panel__head"><span>Buscar no RoboHub</span><button type="button" data-global-search-close aria-label="Fechar busca">Esc</button></div>
      <div data-global-search-results class="gc-search-results"></div>
    </div>
  </div>
  <div class="gc-nav__links">
    <a class="gc-nav__link" href="/">Início</a>
    <a class="gc-nav__link" href="/competicoes">Competições</a>
    <a class="gc-nav__link" href="/equipes">Equipes</a>
    <a class="gc-nav__link" href="/mapa">Mapa</a>
    <a class="gc-nav__link" href="/premios">Prêmios</a>
    <a class="gc-nav__link" href="/sobre">Sobre</a>
    <button class="gc-theme-toggle" type="button" data-theme-toggle aria-label="Ativar modo escuro" title="Modo escuro"><span aria-hidden="true">☾</span><span class="gc-theme-toggle__label">Modo</span></button>
  </div>
  <details class="gc-nav__mobile">
    <summary aria-label="Abrir menu">Menu <span aria-hidden="true">☰</span></summary>
    <div class="gc-nav__mobile-panel">
      <label class="gc-search-field gc-search-field--mobile" aria-label="Buscar no RoboHub">
        <span aria-hidden="true">⌕</span>
        <input type="search" data-global-search-input placeholder="Buscar no RoboHub..." autocomplete="off" />
      </label>
      <a href="/">Início</a>
      <a href="/competicoes">Competições</a>
      <a href="/equipes">Equipes</a>
      <a href="/mapa">Mapa</a>
      <a href="/premios">Prêmios</a>
      <a href="/sobre">Sobre</a>
      <a href="/inscricao">Cadastrar equipe</a>
      <button class="gc-theme-toggle gc-theme-toggle--mobile" type="button" data-theme-toggle aria-label="Ativar modo escuro" title="Modo escuro"><span aria-hidden="true">☾</span> Modo escuro</button>
    </div>
  </details>
</nav>
<div class="gc-ribbon"></div>
`;
