import { createFileRoute } from "@tanstack/react-router";
import { HtmlPage } from "../components/HtmlPage";
import { gcPageHead } from "../components/page-head";
import { NAV_HTML } from "../lib/site-markup-parts/nav";
import { FOOTER_HTML } from "../lib/site-markup-parts/footer";

const HTML = String.raw`${NAV_HTML}
<main>
<section class="gc-section" style="background:radial-gradient(65% 70% at 8% 10%,rgba(14,138,79,.16),transparent 60%),var(--gc-white);min-height:58vh;display:flex;align-items:center"><div class="gc-wrap" data-reveal><div class="gc-kicker">Comunidade</div><h1 class="gc-h1">Conheça as <span class="gc-shimmer">equipes.</span></h1><p class="gc-body-lg" style="max-width:760px;margin-top:18px">Uma área dedicada para encontrar equipes, descobrir onde elas estão e acompanhar o crescimento da robótica no Brasil.</p><div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:30px"><a class="gc-btn gc-btn--primary gc-btn--lg" href="/mapa" data-magnetic>Explorar no mapa</a><a class="gc-btn gc-btn--ghost gc-btn--lg" href="/inscricao" data-magnetic>Adicionar equipe</a></div></div></section>
<section class="gc-section" style="background:#f7f8f8"><div class="gc-wrap"><div class="gc-stagger" data-reveal style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px"><div class="gc-card" style="padding:28px"><div class="gc-display" style="font-size:46px">27</div><div class="gc-caption">Estados no mapa</div></div><div class="gc-card" style="padding:28px"><div class="gc-display" style="font-size:46px">Brasil</div><div class="gc-caption">Uma comunidade para conectar</div></div><div class="gc-card" style="padding:28px"><div class="gc-display" style="font-size:46px">∞</div><div class="gc-caption">Histórias para descobrir</div></div></div><div class="gc-card" data-reveal style="margin-top:28px;padding:34px"><div class="gc-kicker">Próxima camada</div><h2 class="gc-h2" style="margin-top:10px">Busca e filtros de equipes.</h2><p class="gc-body-lg" style="max-width:720px;margin-top:10px">A estrutura está pronta para receber pesquisa por nome, estado, competição e categoria sem misturar essa lógica com a Home.</p></div></div></section>
</main>${FOOTER_HTML}`;

export const Route = createFileRoute("/equipes")({
  head: () => gcPageHead("Equipes · Robótica do Brasil", "Explore as equipes de robótica do Brasil."),
  component: () => <HtmlPage html={HTML} />,
});
