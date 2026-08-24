import { createFileRoute } from "@tanstack/react-router";
import { HtmlPage } from "../components/HtmlPage";
import { gcPageHead } from "../components/page-head";
import { NAV_HTML } from "../lib/site-markup-parts/nav";
import { FOOTER_HTML } from "../lib/site-markup-parts/footer";
import { getTeams, getTeamProfile } from "../lib/site-database";
import { FRC_AWARD_GUIDE, getAwardGuide } from "../lib/award-data";

function esc(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]!));
}

const allAwards = getTeams().flatMap((team) =>
  getTeamProfile(team.id).awards.map((award, index) => ({
    team,
    award: typeof award === "string" ? { year: 0, event: "", name: award } : award,
    index,
  })),
).sort((a, b) => (b.award.year || 0) - (a.award.year || 0));

const years = [...new Set(allAwards.map((item) => item.award.year || 0))].sort((a, b) => b - a);
const recent = allAwards.slice(0, 12);

const latestWinnerByGuide = new Map<string, typeof allAwards[number]>();
for (const item of allAwards) {
  const guide = getAwardGuide(item.award.name);
  if (!guide) continue;
  if (/finalist/i.test(item.award.name)) continue;
  const current = latestWinnerByGuide.get(guide.id);
  if (!current || (item.award.year || 0) > (current.award.year || 0)) latestWinnerByGuide.set(guide.id, item);
}

const renderRow = (item: typeof allAwards[number]) => {
  const guide = getAwardGuide(item.award.name);
  const guideLink = guide ? `<a class="gc-award-row__award" href="#award-guide-${guide.id}"><strong>🏆 ${esc(guide.name)}</strong><small>${esc(item.award.name !== guide.name ? item.award.name : "Prêmio")}</small></a>` : `<div><strong>🏆 ${esc(item.award.name)}</strong><small>${esc(item.award.event || "Reconhecimento registrado no perfil da equipe")}</small></div>`;
  return `<article id="award-${esc(item.team.id)}-${item.index}" class="gc-award-row">
  <div class="gc-award-row__year">${item.award.year || "—"}</div>
  <div>${guideLink}<small class="gc-award-row__event">${esc(item.award.event || "Reconhecimento registrado no perfil da equipe")}</small></div>
  <div class="gc-award-row__team"><a href="/equipe/${encodeURIComponent(item.team.number || item.team.id)}">#${esc(item.team.number || "—")} · ${esc(item.team.name)}</a><small>${esc(item.team.city)} · ${esc(item.team.state)} · ${esc(item.team.competition)}</small></div>
</article>`;
};

const recentHtml = recent.map(renderRow).join("");
const yearHtml = years.map((year) => {
  if (!year) return "";
  const items = allAwards.filter((item) => item.award.year === year);
  return `<section class="gc-award-year-block">
    <div class="gc-award-year-block__title"><div class="gc-kicker">${year}</div><span class="gc-help">${items.length} registro${items.length === 1 ? "" : "s"}</span></div>
    <div class="gc-award-list">${items.map(renderRow).join("")}</div>
  </section>`;
}).join("");

const categoryLabels: Record<string, string> = { impacto: "Impacto", equipe: "Equipe", maquina: "Robô e engenharia", pessoa: "Pessoas" };
const guideHtml = FRC_AWARD_GUIDE.map((award) => {
  const latest = latestWinnerByGuide.get(award.id);
  const latestHtml = latest
    ? `<div class="gc-award-guide__latest"><span>Último vencedor registrado no RoboHub</span><a href="/equipe/${encodeURIComponent(latest.team.number || latest.team.id)}">${latest.award.year} · #${esc(latest.team.number || "—")} ${esc(latest.team.name)}</a><small>${esc(latest.award.event || "")}</small></div>`
    : `<div class="gc-award-guide__latest gc-award-guide__latest--empty"><span>Ainda sem vencedor registrado no RoboHub</span></div>`;
  return `<article id="award-guide-${award.id}" class="gc-award-guide gc-card">
    <div class="gc-award-guide__meta"><span class="gc-label">${esc(categoryLabels[award.category] || "Prêmio")}</span><span class="gc-help">FRC</span></div>
    <h3 class="gc-h3">${esc(award.name)}</h3>
    <p class="gc-body" style="margin-top:12px">${esc(award.description)}</p>
    <div class="gc-award-guide__recognizes"><strong>O que ele reconhece</strong><p>${esc(award.whatItRecognizes)}</p></div>
    ${latestHtml}
    <div class="gc-award-guide__source">Fonte da descrição: ${esc(award.sourceLabel)}</div>
  </article>`;
}).join("");

const resultAwards = allAwards.filter((item) => !getAwardGuide(item.award.name));

const HTML = String.raw`${NAV_HTML}
<main>
<section class="gc-section gc-awards-page__hero" style="min-height:60vh;display:flex;align-items:center;background:radial-gradient(72% 90% at 92% 0%,rgba(242,183,5,.20),transparent 58%),radial-gradient(65% 80% at 4% 92%,rgba(14,138,79,.14),transparent 62%),var(--gc-white)">
  <div class="gc-grid-bg"></div>
  <div class="gc-wrap" data-reveal>
    <div class="gc-badge gc-badge--gold">Prêmios e conquistas</div>
    <h1 class="gc-h1" style="max-width:980px;margin-top:18px">Entenda o que cada <span class="gc-shimmer">prêmio</span> representa.</h1>
    <p class="gc-body-lg" style="max-width:820px;margin-top:20px">Mais do que uma lista de troféus: aqui você pode descobrir o que a FIRST procura em cada reconhecimento e depois ver quais equipes brasileiras já aparecem no histórico do RoboHub.</p>
    <div class="gc-award-summary" style="margin-top:30px">
      <span><strong>${FRC_AWARD_GUIDE.length}</strong> prêmios explicados</span>
      <span><strong>${new Set(allAwards.map((item) => item.team.id)).size}</strong> equipes com histórico</span>
      <span>Histórico separado de resultados de competição</span>
    </div>
  </div>
</section>

<section class="gc-section" style="background:#f7f8f8">
  <div class="gc-wrap">
    <div data-reveal>
      <div class="gc-kicker">Guia de prêmios</div>
      <h2 class="gc-h2">O que significa cada reconhecimento?</h2>
      <p class="gc-body-lg" style="max-width:800px;margin-top:10px">Não conhece esses nomes ainda? Sem problema. Aqui cada prêmio é explicado em linguagem simples: o que ele é, o que reconhece e, quando existe esse dado na nossa base, qual foi o vencedor mais recente registrado pelo RoboHub.</p>
    </div>
    ${(() => {
      const impact = FRC_AWARD_GUIDE.find((award) => award.id === "first-impact-award")!;
      const latest = latestWinnerByGuide.get(impact.id);
      return `<article class="gc-award-feature" data-reveal style="margin-top:32px">
        <div>
          <div class="gc-award-feature__eyebrow"><span class="gc-label">Impacto</span><span class="gc-help">FRC · prêmio submetido</span></div>
          <h3 class="gc-award-feature__title">${esc(impact.name)}</h3>
          <p class="gc-award-feature__copy">${esc(impact.description)}</p>
          <div class="gc-award-guide__recognizes" style="margin-top:18px"><strong>Na prática, o que os juízes procuram?</strong><p>${esc(impact.whatItRecognizes)}</p></div>
          <a class="gc-btn gc-btn--primary gc-btn--sm" href="#award-guide-${impact.id}" style="margin-top:18px">Ver explicação completa</a>
        </div>
        <div class="gc-award-feature__facts">
          <div class="gc-award-feature__fact"><strong>História do nome</strong><span>Chairman's Award → FIRST Impact Award</span><small>O nome mudou em 2023; o reconhecimento é o mesmo prêmio de maior prestígio da FIRST.</small></div>
          <div class="gc-award-feature__fact"><strong>Último vencedor registrado no RoboHub</strong>${latest ? `<a href="/equipe/${encodeURIComponent(latest.team.number || latest.team.id)}">${latest.award.year} · #${esc(latest.team.number || "—")} ${esc(latest.team.name)}</a><small>${esc(latest.award.event || "")}</small>` : `<span>Ainda não registrado</span>`}</div>
          <div class="gc-award-feature__fact"><strong>Fonte oficial</strong><a href="https://www.firstinspires.org/resources/library/frc/fia-resources" target="_blank" rel="noreferrer">FIRST Impact Award Resources ↗</a><small>Descrição e materiais oficiais da FIRST Robotics Competition.</small></div>
        </div>
      </article>`;
    })()}
    <div class="gc-award-guide-grid" data-reveal style="margin-top:24px">${guideHtml}</div>
  </div>
</section>

<section class="gc-section">
  <div class="gc-wrap">
    <div data-reveal>
      <div class="gc-kicker">Histórico do RoboHub</div>
      <h2 class="gc-h2">Quem conquistou o quê?</h2>
      <p class="gc-body-lg" style="max-width:760px;margin-top:10px">Agora que você sabe o significado dos prêmios, veja os registros das equipes. Os nomes são organizados por temporada e cada item leva ao perfil da equipe.</p>
    </div>
    <div class="gc-award-list" data-reveal style="margin-top:34px">${recentHtml || `<div class="gc-card"><p class="gc-body">Ainda não há conquistas registradas.</p></div>`}</div>
    ${yearHtml}
  </div>
</section>

${resultAwards.length ? `<section class="gc-section" style="background:#f7f8f8"><div class="gc-wrap"><div class="gc-kicker">Resultados</div><h2 class="gc-h2">Outros resultados registrados</h2><p class="gc-body-lg" style="max-width:780px;margin-top:10px">Vitórias, finais e outros resultados de competição aparecem separados dos prêmios porque representam desempenho no evento, e não necessariamente um prêmio de julgamento.</p><div class="gc-award-list" style="margin-top:28px">${resultAwards.map(renderRow).join("")}</div></div></section>` : ""}

<section class="gc-section gc-section--dark">
  <div class="gc-wrap" data-reveal style="display:flex;justify-content:space-between;gap:28px;align-items:center;flex-wrap:wrap">
    <div><div class="gc-kicker" style="color:var(--gc-gold)">Conheça as equipes</div><h2 class="gc-h2" style="color:#fff;max-width:720px">Um prêmio conta uma parte da história. O perfil mostra o resto.</h2></div>
    <a class="gc-btn gc-btn--gold gc-btn--lg" href="/equipes">Explorar equipes</a>
  </div>
</section>
</main>${FOOTER_HTML}`;

export const Route = createFileRoute("/premios")({
  head: () => gcPageHead("Prêmios · RoboHub Brasil", "Entenda os prêmios da FIRST Robotics Competition e descubra as conquistas das equipes no Brasil."),
  component: () => <HtmlPage html={HTML} />,
});
