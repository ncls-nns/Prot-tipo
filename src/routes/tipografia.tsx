import { createFileRoute } from "@tanstack/react-router";
import { HtmlPage } from "../components/HtmlPage";
import { gcPageHead } from "../components/page-head";
import { NAV_HTML } from "../lib/site-markup-parts/nav";
import { TIPOGRAFIA_HTML } from "../lib/site-markup-parts/typography";
import { FOOTER_HTML } from "../lib/site-markup-parts/footer";
import { MODAL___TOAST_HTML } from "../lib/site-markup-parts/modal-toast";

export const Route = createFileRoute("/tipografia")({
  head: () => gcPageHead("Tipografia · Robótica do Brasil", "Sistema tipográfico da Robótica do Brasil."),
  component: () => <HtmlPage html={NAV_HTML + TIPOGRAFIA_HTML + FOOTER_HTML + MODAL___TOAST_HTML} />,
});
