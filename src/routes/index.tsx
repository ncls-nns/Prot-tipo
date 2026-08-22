import { createFileRoute } from "@tanstack/react-router";
import { HtmlPage } from "../components/HtmlPage";
import { gcPageHead } from "../components/page-head";
import { NAV_HTML } from "../lib/site-markup-parts/nav";
import { HERO_HTML } from "../lib/site-markup-parts/hero";
import { FOOTER_HTML } from "../lib/site-markup-parts/footer";
import { MODAL___TOAST_HTML } from "../lib/site-markup-parts/modal-toast";
import { HOME_SECTIONS_HTML } from "../lib/site-markup-parts/home-sections";

export const Route = createFileRoute("/")({
  head: () => gcPageHead("Robótica do Brasil", "Robótica feita no Brasil."),
  component: () => <HtmlPage html={NAV_HTML + HERO_HTML + HOME_SECTIONS_HTML + FOOTER_HTML + MODAL___TOAST_HTML} />,
});
