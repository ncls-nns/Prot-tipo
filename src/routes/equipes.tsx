import { createFileRoute } from "@tanstack/react-router";
import { HtmlPage } from "../components/HtmlPage";
import { gcPageHead } from "../components/page-head";
import { NAV_HTML } from "../lib/site-markup-parts/nav";
import { FOOTER_HTML } from "../lib/site-markup-parts/footer";

const HTML = String.raw`${NAV_HTML}
<main>
<section class="gc-section" style="background:radial-gradient(65% 70% at 8% 10%,rgba(14,138,79,.16),transparent 60%),var(--gc-white);min-height:46vh;display:flex;align-items:center">
  <div class="gc-wrap" data-reveal>
    <div class="gc-kicker">Base de equipes</div>
    <h1 class="gc-h1">Encontre as <span class="gc-shimmer">equipes.</span></h1>
    <p class="gc-body-lg" style="max-width:760px;margin-top:18px">Uma base nacional organizada por competição e estado. Os dados públicos ajudam a localizar as equipes, enquanto cada perfil pode ganhar informações próprias da equipe — história, projetos, processos seletivos e formas de contato.</p>
  </div>
</section>
<section class="gc-section" style="background:#f7f8f8;padding-top:64px">
  <div class="gc-wrap">
    <div class="gc-card" data-reveal style="padding:22px">
      <div class="gc-team-filters">
        <input class="gc-input" id="teams-search" placeholder="Buscar por nome ou número..." aria-label="Buscar equipe">
        <select class="gc-input" id="teams-state" aria-label="Filtrar por estado"><option value="">Todos os estados</option></select>
        <select class="gc-input" id="teams-competition" aria-label="Filtrar por competição"><option value="">Todas as competições</option></select>
      </div>
    </div>
    <div id="teams-grid" class="gc-team-grid" style="margin-top:24px" aria-live="polite"></div>
    <div class="gc-card" data-reveal style="margin-top:28px;padding:28px;display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap">
      <div><div class="gc-kicker">Sua equipe não está aqui?</div><h2 class="gc-h4" style="margin-top:8px">Coloque sua equipe no RoboHub.</h2><p class="gc-help" style="margin-top:6px">O requisito é participar de pelo menos uma das competições listadas na plataforma. O cadastro passa por revisão antes da publicação.</p></div>
      <a class="gc-btn gc-btn--primary" href="/inscricao" data-magnetic>Cadastrar equipe</a>
    </div>
  </div>
</section>
</main>${FOOTER_HTML}`;

export const Route = createFileRoute("/equipes")({
  head: () => gcPageHead("Equipes · RoboHub Brasil", "Encontre equipes de robótica no Brasil."),
  component: () => <HtmlPage html={HTML} />,
});
