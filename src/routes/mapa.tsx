import { createFileRoute } from "@tanstack/react-router";
import { HtmlPage } from "../components/HtmlPage";
import { gcPageHead } from "../components/page-head";
import { NAV_HTML } from "../lib/site-markup-parts/nav";
import { MAPA_HTML } from "../lib/site-markup-parts/map";
import { FOOTER_HTML } from "../lib/site-markup-parts/footer";
import { MODAL___TOAST_HTML } from "../lib/site-markup-parts/modal-toast";

export const Route = createFileRoute("/mapa")({
  head: () => gcPageHead("Mapa interativo do Brasil · Robótica do Brasil", "Mapa interativo das equipes de robótica no Brasil."),
  component: () => <HtmlPage html={NAV_HTML + MAPA_HTML + FOOTER_HTML + MODAL___TOAST_HTML} />,
});
