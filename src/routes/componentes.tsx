import { createFileRoute } from "@tanstack/react-router";
import { HtmlPage } from "../components/HtmlPage";
import { gcPageHead } from "../components/page-head";
import { NAV_HTML } from "../lib/site-markup-parts/nav";
import { COMPONENTES_HTML } from "../lib/site-markup-parts/components";
import { FOOTER_HTML } from "../lib/site-markup-parts/footer";
import { MODAL___TOAST_HTML } from "../lib/site-markup-parts/modal-toast";

export const Route = createFileRoute("/componentes")({
  head: () => gcPageHead("Componentes · Robótica do Brasil", "Componentes da interface da Robótica do Brasil."),
  component: () => <HtmlPage html={NAV_HTML + COMPONENTES_HTML + FOOTER_HTML + MODAL___TOAST_HTML} />,
});
