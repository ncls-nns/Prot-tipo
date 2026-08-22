import { createFileRoute } from "@tanstack/react-router";
import { HtmlPage } from "../components/HtmlPage";
import { gcPageHead } from "../components/page-head";
import { NAV_HTML } from "../lib/site-markup-parts/nav";
import { ANIMAÇÕES_HTML } from "../lib/site-markup-parts/animations";
import { FOOTER_HTML } from "../lib/site-markup-parts/footer";
import { MODAL___TOAST_HTML } from "../lib/site-markup-parts/modal-toast";

export const Route = createFileRoute("/animacoes")({
  head: () => gcPageHead("Animações · Robótica do Brasil", "Sistema de movimento e animações da Robótica do Brasil."),
  component: () => <HtmlPage html={NAV_HTML + ANIMAÇÕES_HTML + FOOTER_HTML + MODAL___TOAST_HTML} />,
});
