export const FOOTER_HTML = String.raw`<!-- ============ FOOTER ============ -->
<footer class="gc-footer">
  <div class="gc-grid-bg gc-grid-bg--dark"></div>
  <div class="gc-footer__aurora" aria-hidden="true"></div>
  <svg class="gc-footer__waves" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true">
    <path d="M-220 130C40 40 170 220 430 125S820 35 1080 135s430 80 700 -30" stroke="#F2B705"/>
    <path d="M-220 175C50 90 190 260 450 170S830 80 1100 180s430 80 700 -30" stroke="#0E8A4F"/>
    <path d="M-220 220C60 135 210 305 470 215S840 125 1120 225s430 80 700 -30" stroke="#1B3A93"/>
  </svg>
  <div class="gc-wrap gc-footer__inner">
    <div class="gc-footer__brand">
      <div class="gc-footer__brandmark">
        <svg width="48" height="48" viewBox="0 0 100 100" aria-hidden="true">
          <circle class="gc-anim-spin" cx="50" cy="50" r="45" fill="none" stroke="#EE7623" stroke-width="4" stroke-linecap="round" stroke-dasharray="10 12" style="transform-origin:50px 50px"/>
          <circle class="gc-logo-flash" cx="50" cy="50" r="45" pathLength="100"/>
          <circle class="gc-logo-flash-fill" cx="50" cy="50" r="38"/>
          <circle cx="34" cy="42" r="17" fill="none" stroke="#0E8A4F" stroke-width="7"/><circle cx="66" cy="42" r="17" fill="none" stroke="#1B3A93" stroke-width="7"/><circle cx="50" cy="66" r="17" fill="none" stroke="#F2B705" stroke-width="7"/><rect x="45" y="45" width="10" height="10" rx="3" fill="#EE7623"/>
        </svg>
        <div><div class="gc-footer__title">RoboHub Brasil</div><p>Conectando pessoas à robótica brasileira.</p></div>
      </div>
      <p class="gc-footer__intro">Encontre equipes, entenda as competições, descubra prêmios e explore onde a robótica acontece no país.</p>
      <a class="gc-btn gc-btn--gold gc-btn--sm" href="/equipes">Explorar equipes</a>
    </div>
    <div class="gc-footer__columns">
      <div><div class="gc-footer__heading">Explorar</div><a href="/equipes">Equipes</a><a href="/mapa">Mapa da robótica</a><a href="/competicoes">Competições</a><a href="/premios">Prêmios</a><a href="/sobre">Sobre o RoboHub</a></div>
      <div><div class="gc-footer__heading">Para equipes</div><a href="/inscricao">Inscrever equipe</a><a href="/equipes">Sugerir uma alteração</a><a href="/equipes">Divulgar processo seletivo</a><a href="/sobre">Como funciona</a></div>
      <div><div class="gc-footer__heading">Informações</div><a href="/competicoes">Entenda as categorias</a><a href="/premios">Histórico de prêmios</a><a href="/mapa">Explorar por estado</a><a href="/sobre">Fontes e dados</a></div>
    </div>
  </div>
  <div class="gc-wrap gc-footer__bottom"><span>RoboHub Brasil · um diretório em construção para a comunidade de robótica.</span><span>Dados públicos podem ser corrigidos mediante revisão.</span></div>
</footer>
`;