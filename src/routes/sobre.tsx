import { createFileRoute } from "@tanstack/react-router";
import { HtmlPage } from "../components/HtmlPage";
import { gcPageHead } from "../components/page-head";
import { NAV_HTML } from "../lib/site-markup-parts/nav";
import { FOOTER_HTML } from "../lib/site-markup-parts/footer";

const HTML = String.raw`${NAV_HTML}
<main>
<section class="gc-section gc-page-hero gc-page-hero--sobre" style="position:relative;overflow:hidden;background:radial-gradient(65% 70% at 88% 8%,rgba(27,58,147,.13),transparent 60%),var(--gc-white);min-height:62vh;display:flex;align-items:center"><div class="gc-page-lines" aria-hidden="true"><span></span><span></span><span></span></div><div class="gc-wrap" data-reveal><div class="gc-kicker">Sobre o projeto</div><h1 class="gc-h1">Conectar a robótica <span class="gc-shimmer">brasileira.</span></h1><p class="gc-body-lg" style="max-width:800px;margin-top:20px">O Robótica do Brasil nasce como uma experiência digital para organizar, apresentar e aproximar a comunidade de robótica do país.</p></div></section>
<section class="gc-section" style="background:var(--gc-ink);color:#fff"><div class="gc-grid-bg gc-grid-bg--dark"></div><div class="gc-wrap" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px"><div class="gc-card" data-reveal style="padding:32px;background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.12);color:#fff"><div class="gc-kicker" style="color:var(--gc-gold)">01 · Descobrir</div><h2 class="gc-h3" style="margin-top:12px;color:#fff">Encontrar informação sem se perder.</h2><p class="gc-body" style="margin-top:10px;color:rgba(255,255,255,.65)">A arquitetura separa grandes áreas em páginas próprias, mantendo a Home como porta de entrada.</p></div><div class="gc-card" data-reveal style="padding:32px;background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.12);color:#fff"><div class="gc-kicker" style="color:var(--gc-green-300)">02 · Conectar</div><h2 class="gc-h3" style="margin-top:12px;color:#fff">Dar visibilidade para quem faz.</h2><p class="gc-body" style="margin-top:10px;color:rgba(255,255,255,.65)">Equipes, competições, resultados e histórias podem crescer dentro da mesma plataforma.</p></div></div></section>
</main>${FOOTER_HTML}`;

export const Route = createFileRoute("/sobre")({
  head: () => gcPageHead("Sobre · Robótica do Brasil", "Conheça o projeto Robótica do Brasil."),
  component: () => <HtmlPage html={HTML} />,
});
