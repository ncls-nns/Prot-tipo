import { createFileRoute } from "@tanstack/react-router";
import { HtmlPage } from "../components/HtmlPage";
import { gcPageHead } from "../components/page-head";
import { NAV_HTML } from "../lib/site-markup-parts/nav";
import { FOOTER_HTML } from "../lib/site-markup-parts/footer";
import { MODAL___TOAST_HTML } from "../lib/site-markup-parts/modal-toast";
import { getTeams, getTeamProfile } from "../lib/site-database";

function esc(value: string) { return value.replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]!)); }

export const Route = createFileRoute("/equipe/$teamId")({
  head: () => gcPageHead("Perfil da equipe · RoboHub Brasil", "Conheça uma equipe de robótica e descubra como participar."),
  component: TeamProfilePage,
});

function TeamProfilePage() {
  const { teamId } = Route.useParams();
  const team = getTeams().find((t) => t.number === teamId || t.id === teamId);
  if (!team) return <HtmlPage html={`${NAV_HTML}<main><section class="gc-section"><div class="gc-wrap"><div class="gc-kicker">Equipe</div><h1 class="gc-h1">Equipe não encontrada.</h1><p class="gc-body-lg">Volte para a base e procure por outra equipe.</p><a class="gc-btn gc-btn--primary" href="/equipes" style="margin-top:24px">Ver equipes</a></div></section></main>${FOOTER_HTML}`} />;
  const profile = getTeamProfile(team.id);
  const logo = team.logoUrl || "";
  const verified = profile.verified;
  const html = `${NAV_HTML}
  <main data-team-profile data-team-id="${esc(team.id)}">
    <section class="gc-section gc-team-profile-hero" style="background:radial-gradient(60% 80% at 10% 10%,rgba(14,138,79,.18),transparent 62%),radial-gradient(45% 60% at 95% 20%,rgba(242,183,5,.14),transparent 65%),var(--gc-white)">
      <div class="gc-wrap">
        <div class="gc-profile-back"><a href="/equipes">← Voltar para equipes</a><span>${team.competition} · ${team.state}</span></div>
        <div class="gc-profile-hero-grid" data-reveal>
          <div class="gc-profile-logo">${logo ? `<img src="${esc(logo)}" alt="Logo da equipe ${esc(team.name)}" onerror="this.style.display='none';this.parentElement.classList.add('is-empty')">` : `<span>${esc(team.name.slice(0,2).toUpperCase())}</span>`}<div class="gc-profile-logo-fallback">${esc(team.name.slice(0,2).toUpperCase())}</div></div>
          <div class="gc-profile-heading"><div class="gc-badge gc-badge--outline">${esc(team.competition)} · #${esc(team.number || "—")}${verified ? ` · Perfil verificado` : ""}</div><h1 class="gc-h1">${esc(team.name)}</h1><p class="gc-profile-location">📍 ${esc(team.city)}, ${esc(team.state)}</p><p class="gc-body-lg">${esc(profile.tagline)}</p><div class="gc-profile-actions"><a class="gc-btn gc-btn--primary" href="#sobre">Conhecer a equipe</a><button class="gc-btn gc-btn--ghost" id="team-change-request">Sugerir alteração</button></div></div>
        </div>
      </div>
    </section>

    <section class="gc-section" id="sobre" style="padding-top:48px">
      <div class="gc-wrap gc-profile-grid">
        <div>
          <div class="gc-kicker">Sobre a equipe</div><h2 class="gc-h2">Mais do que um número.</h2>
          <div class="gc-profile-copy"><p>${esc(profile.about)}</p><p>${esc(profile.story)}</p></div>
          <div class="gc-profile-stat-grid"><div class="gc-card"><span>Competição</span><strong>${esc(team.competition)}</strong></div><div class="gc-card"><span>Rookie year</span><strong>${team.rookieYear || "—"}</strong></div><div class="gc-card"><span>Localização</span><strong>${esc(team.city)} · ${esc(team.state)}</strong></div></div>
        </div>
        <aside class="gc-card gc-profile-side"><div class="gc-kicker">Áreas</div><div class="gc-profile-tags">${profile.areas.length ? profile.areas.map((a) => `<span>${esc(a)}</span>`).join("") : `<span>Informações ainda não publicadas</span>`}</div><div class="gc-kicker" style="margin-top:28px">Links</div><div class="gc-profile-links">${profile.instagram ? `<a href="${esc(profile.instagram)}" target="_blank" rel="noopener noreferrer">Instagram ↗</a>` : ""}${profile.website ? `<a href="${esc(profile.website)}" target="_blank" rel="noopener noreferrer">Site ↗</a>` : ""}${team.sourceUrl ? `<a href="${esc(team.sourceUrl)}" target="_blank" rel="noopener noreferrer">Fonte dos dados ↗</a>` : ""}</div></aside>
      </div>
    </section>

    <section class="gc-section" style="padding-top:42px">
      <div class="gc-wrap">
        <div class="gc-kicker">Robô</div><h2 class="gc-h2">A máquina da equipe.</h2>
        <div class="gc-profile-robot gc-card" style="margin-top:22px">
          ${profile.robot?.imageUrl ? `<div class="gc-profile-robot__media"><img src="${esc(profile.robot.imageUrl)}" alt="${esc(profile.robot.name || `Robô da equipe ${team.name}`)}" loading="lazy"></div>` : `<div class="gc-profile-robot__placeholder"><span>🤖</span></div>`}
          <div class="gc-profile-robot__body"><div class="gc-badge gc-badge--outline">${esc(team.competition)} · ${esc(profile.robot?.name || "Robô da temporada")}</div><p class="gc-body-lg" style="margin-top:14px">${esc(profile.robot?.description || "A equipe ainda não publicou informações sobre o robô nesta temporada.")}</p></div>
        </div>
      </div>
    </section>

    <section class="gc-section gc-section--paper" style="padding-top:42px">
      <div class="gc-wrap gc-profile-grid">
        <div><div class="gc-kicker">Projetos</div><h2 class="gc-h2">O que a equipe faz.</h2><div class="gc-profile-list">${profile.projects.length ? profile.projects.map((p) => `<div class="gc-card"><strong>${esc(p)}</strong></div>`).join("") : `<div class="gc-card"><p class="gc-help">A equipe ainda não publicou projetos neste perfil.</p></div>`}</div></div>
        <div>
          <div class="gc-kicker">Conquistas</div><h2 class="gc-h2">Resultados.</h2>
          <div class="gc-profile-list">${profile.achievements.length ? profile.achievements.map((p) => `<div class="gc-card"><strong>${esc(p)}</strong></div>`).join("") : `<div class="gc-card"><p class="gc-help">As conquistas podem ser adicionadas pela equipe.</p></div>`}</div>
          <div class="gc-kicker" style="margin-top:38px">Prêmios</div>
          <h3 class="gc-h3" style="margin-top:8px">Reconhecimentos da equipe.</h3>
          ${(() => {
            const normalized: Array<{year?: number; event: string; name: string}> = profile.awards.map((p) => typeof p === "string" ? { event: "", name: p } : p).sort((a,b) => (("year" in b ? b.year : 0) || 0) - (("year" in a ? a.year : 0) || 0));
            const recent = normalized.slice(0, 8);
            const older = normalized.slice(8);
            const renderAward = (award: {year?: number; event: string; name: string}) => `<div class="gc-card gc-card--gold gc-award-item"><div class="gc-award-item__top"><strong>🏆 ${esc(award.name)}</strong>${award.year ? `<span class="gc-label">${award.year}</span>` : ""}</div>${award.event ? `<p class="gc-help" style="margin-top:8px">${esc(award.event)}</p>` : ""}</div>`;
            const grouped = older.reduce((acc: Record<string, typeof normalized>, award) => { const key = String(award.year || "Histórico"); (acc[key] ||= []).push(award); return acc; }, {});
            const history = Object.keys(grouped).sort((a,b) => Number(b) - Number(a)).map(year => `<div class="gc-award-year"><div class="gc-kicker">${year}</div><div class="gc-profile-list">${grouped[year]!.map(renderAward).join("")}</div></div>`).join("");
            return profile.awards.length ? `<div class="gc-award-summary"><span>${profile.awards.length} reconhecimento${profile.awards.length === 1 ? "" : "s"} registrado${profile.awards.length === 1 ? "" : "s"}</span><span>Mostrando os mais recentes</span></div><div class="gc-profile-list">${recent.map(renderAward).join("")}</div>${older.length ? `<details class="gc-award-history"><summary>Mostrar histórico completo <span>↓</span></summary><div class="gc-award-history__body">${history}</div></details>` : ""}` : `<div class="gc-card"><p class="gc-help">Os prêmios da equipe ainda não foram publicados neste perfil.</p></div>`;
          })()}
        </div>
      </div>
    </section>

    <section class="gc-section" style="padding-top:42px">
      <div class="gc-wrap">${profile.recruitment ? `<div class="gc-profile-recruitment"><div><div class="gc-kicker">Processo seletivo</div><h2 class="gc-h2">${esc(profile.recruitment.title)}</h2><p class="gc-body-lg">${esc(profile.recruitment.description)}</p><div class="gc-profile-tags">${profile.recruitment.areas.map((a) => `<span>${esc(a)}</span>`).join("")}</div></div>${profile.recruitment.link ? `<a class="gc-btn gc-btn--primary" href="${esc(profile.recruitment.link)}" target="_blank" rel="noopener noreferrer">Quero participar</a>` : ""}</div>` : `<div class="gc-card gc-profile-recruitment gc-profile-recruitment--empty"><div><div class="gc-kicker">Processo seletivo</div><h2 class="gc-h3">A equipe não publicou uma seleção aberta.</h2><p class="gc-body">Quando houver um processo seletivo, ele poderá aparecer aqui.</p></div></div>`}</div>
    </section>

    <div id="team-change-modal" class="gc-access-modal" data-open="0"><div class="gc-access-modal__backdrop" data-modal-close></div><div class="gc-access-modal__panel gc-card"><button class="gc-access-modal__close" data-modal-close aria-label="Fechar">×</button><div class="gc-kicker">Sugestão de alteração</div><h2 class="gc-h3">Quer corrigir ou complementar este perfil?</h2><p class="gc-body">Envie a informação e o RoboHub revisará antes de publicar. Nenhuma alteração é feita automaticamente.</p><form id="team-change-form" data-team-id="${esc(team.id)}" class="gc-profile-form"><label>Seu nome<input id="change-name" class="gc-input" required></label><label>E-mail<input id="change-email" class="gc-input" type="email" required></label><label>O que precisa ser alterado?<textarea id="change-message" class="gc-input" rows="5" placeholder="Ex.: atualizar Instagram, adicionar conquista, corrigir cidade..." required></textarea></label><button class="gc-btn gc-btn--primary" type="submit">Enviar para revisão</button><p id="team-change-status" class="gc-help"></p></form></div></div>
  </main>${FOOTER_HTML}${MODAL___TOAST_HTML}`;
  return <HtmlPage html={html} />;
}
