import { createFileRoute } from "@tanstack/react-router";
import { HtmlPage } from "../components/HtmlPage";
import { gcPageHead } from "../components/page-head";
import { NAV_HTML } from "../lib/site-markup-parts/nav";
import { INSCRIÇÃO_HTML } from "../lib/site-markup-parts/registration";
import { FOOTER_HTML } from "../lib/site-markup-parts/footer";
import { MODAL___TOAST_HTML } from "../lib/site-markup-parts/modal-toast";

export const Route = createFileRoute("/inscricao")({
  head: () => gcPageHead("Inscrição · Robótica do Brasil", "Inscrição de equipes de robótica."),
  component: () => <HtmlPage html={NAV_HTML + INSCRIÇÃO_HTML + FOOTER_HTML + MODAL___TOAST_HTML} />,
});
