import { createFileRoute } from "@tanstack/react-router";
import { HtmlPage } from "../components/HtmlPage";
import { gcPageHead } from "../components/page-head";
import { NAV_HTML } from "../lib/site-markup-parts/nav";
import { CORES_HTML } from "../lib/site-markup-parts/colors";
import { FOOTER_HTML } from "../lib/site-markup-parts/footer";
import { MODAL___TOAST_HTML } from "../lib/site-markup-parts/modal-toast";

export const Route = createFileRoute("/cores")({
  head: () => gcPageHead("Cores · Robótica do Brasil", "Paleta visual da Robótica do Brasil."),
  component: () => <HtmlPage html={NAV_HTML + CORES_HTML + FOOTER_HTML + MODAL___TOAST_HTML} />,
});
