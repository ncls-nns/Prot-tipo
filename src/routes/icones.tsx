import { createFileRoute } from "@tanstack/react-router";
import { HtmlPage } from "../components/HtmlPage";
import { gcPageHead } from "../components/page-head";
import { NAV_HTML } from "../lib/site-markup-parts/nav";
import { ÍCONES_HTML } from "../lib/site-markup-parts/icons";
import { FOOTER_HTML } from "../lib/site-markup-parts/footer";
import { MODAL___TOAST_HTML } from "../lib/site-markup-parts/modal-toast";

export const Route = createFileRoute("/icones")({
  head: () => gcPageHead("Ícones · Robótica do Brasil", "Ícones e elementos visuais da Robótica do Brasil."),
  component: () => <HtmlPage html={NAV_HTML + ÍCONES_HTML + FOOTER_HTML + MODAL___TOAST_HTML} />,
});
