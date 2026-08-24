import { BR_STATES, BR_META } from "./br-states";

import { REGION_COLOR, teamsOf } from "./site-motion-data";
import { COMPETITIONS } from "./competition-data";
import { getTeams, getTeamsByState, saveTeamApplication, createChangeRequest, getTeamProfile } from "./site-database";
import type { TeamCompetition } from "./team-data";

/** Inicializa todas as interações do site. Retorna a função de limpeza. */
export function initSite(root: HTMLElement): () => void {
  const cleanups: Array<() => void> = [];

  /* ——— tema claro/escuro ——— */
  const themeButtons = root.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]");
  const applyTheme = (theme: "light" | "dark") => {
    document.documentElement.dataset["theme"] = theme;
    try { localStorage.setItem("robohub-theme", theme); } catch {}
    themeButtons.forEach((button) => {
      const dark = theme === "dark";
      button.setAttribute("aria-label", dark ? "Ativar modo claro" : "Ativar modo escuro");
      button.title = dark ? "Modo claro" : "Modo escuro";
      const icon = button.querySelector("span");
      if (icon) icon.textContent = dark ? "☀" : "☾";
    });
  };
  let savedTheme: "light" | "dark" = "dark";
  try { savedTheme = localStorage.getItem("robohub-theme") === "dark" ? "dark" : "light"; } catch {}
  applyTheme(savedTheme);
  themeButtons.forEach((button) => {
    const handler = () => applyTheme(document.documentElement.dataset["theme"] === "dark" ? "light" : "dark");
    button.addEventListener("click", handler);
    cleanups.push(() => button.removeEventListener("click", handler));
  });

  // Animation is a core part of this site and remains active in every preview.
  const prefersReduced = false;

  /* ——— reveal ——— */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
  );
  root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    if (!el.classList.contains("gc-stagger") && !el.classList.contains("reveal-blur")) {
      el.classList.add("reveal");
    }
    if (el.classList.contains("gc-stagger")) {
      Array.from(el.children).forEach((child, i) => {
        (child as HTMLElement).style.setProperty("--i", String(i));
      });
    }
    if (prefersReduced) el.classList.add("is-in");
    else io.observe(el);
  });
  cleanups.push(() => io.disconnect());

  /* ——— contadores ——— */
  root.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
    const target = parseInt(el.getAttribute("data-count") || "0", 10);
    if (prefersReduced) {
      el.textContent = String(target);
      return;
    }
    const o = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          o.unobserve(el);
          const t0 = performance.now();
          const tick = (t: number) => {
            const p = Math.min(1, (t - t0) / 1400);
            el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.5 },
    );
    o.observe(el);
    cleanups.push(() => o.disconnect());
  });

  /* ——— busca global do RoboHub ——— */
  {
    const inputs = Array.from(root.querySelectorAll<HTMLInputElement>("[data-global-search-input]"));
    const panel = root.querySelector<HTMLElement>("[data-global-search-panel]");
    const results = root.querySelector<HTMLElement>("[data-global-search-results]");
    const close = root.querySelector<HTMLElement>("[data-global-search-close]");
    const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]!));
    const slugify = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const allTeams = getTeams();
    const awards = allTeams.flatMap((team) => getTeamProfile(team.id).awards.map((award, index) => ({
      team, award: typeof award === "string" ? { year: 0, event: "", name: award } : award, index,
    })));
    const open = () => { panel?.classList.add("is-open"); panel?.setAttribute("aria-hidden","false"); };
    const hide = () => { panel?.classList.remove("is-open"); panel?.setAttribute("aria-hidden","true"); };
    const render = (query: string) => {
      if (!results) return;
      const q = query.trim().toLowerCase();
      if (!q) {
        results.innerHTML = '<div class="gc-search-empty">Procure uma equipe, competição ou prêmio.<br><small>Ex.: Under Control, FRC, Engineering Inspiration</small></div>';
        return;
      }
      const norm = (v: string) => v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
      const nq = norm(q);
      const teamHits = allTeams.filter((t) => norm(`${t.name} ${t.number || ""} ${t.city} ${t.state} ${t.competition}`).includes(nq)).slice(0,5);
      const compHits = COMPETITIONS.filter((c) => norm(`${c.name} ${c.short} ${c.id}`).includes(nq)).slice(0,4);
      const awardHits = awards.filter((x) => norm(`${x.award.name} ${x.award.event} ${x.team.name} ${x.team.number || ""}`).includes(nq)).slice(0,6);
      let html = "";
      if (teamHits.length) {
        html += '<div class="gc-search-group">Equipes</div>';
        html += teamHits.map((t) => `<a class="gc-search-result" href="/equipe/${encodeURIComponent(t.number || t.id)}"><span class="gc-search-result__icon">${t.logoUrl ? `<img src="${escapeHtml(t.logoUrl)}" alt="">` : "🤖"}</span><span><strong>#${escapeHtml(t.number || "—")} · ${escapeHtml(t.name)}</strong><small>${escapeHtml(t.competition)} · ${escapeHtml(t.city)} · ${escapeHtml(t.state)}</small></span></a>`).join("");
      }
      if (compHits.length) {
        html += '<div class="gc-search-group">Competições</div>';
        html += compHits.map((c) => `<a class="gc-search-result" href="/competicoes#${escapeHtml(c.id)}"><span class="gc-search-result__icon">🏁</span><span><strong>${escapeHtml(c.name)}</strong><small>${escapeHtml(c.short)} · ${escapeHtml(c.ages)}</small></span></a>`).join("");
      }
      if (awardHits.length) {
        html += '<div class="gc-search-group">Prêmios</div>';
        html += awardHits.map((x) => `<a class="gc-search-result" href="/premios#award-${escapeHtml(x.team.id)}-${x.index}"><span class="gc-search-result__icon">🏆</span><span><strong>${escapeHtml(x.award.name)}</strong><small>${x.award.year ? escapeHtml(String(x.award.year)) + " · " : ""}${escapeHtml(x.team.name)} #${escapeHtml(x.team.number || "—")}</small></span></a>`).join("");
      }
      results.innerHTML = html || '<div class="gc-search-empty">Nenhum resultado encontrado.<br><small>Tente o nome, número ou cidade da equipe.</small></div>';
    };
    inputs.forEach((input) => {
      input.addEventListener("focus", () => { open(); render(input.value); });
      input.addEventListener("input", () => { open(); render(input.value); });
      input.addEventListener("keydown", (event) => {
        if ((event as KeyboardEvent).key === "Escape") { hide(); input.blur(); }
      });
      cleanups.push(() => {
        input.removeEventListener("focus", () => {});
      });
    });
    close?.addEventListener("click", () => { hide(); inputs[0]?.blur(); });
    const onGlobalSearchKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (event.key === "/" && target?.tagName !== "INPUT" && target?.tagName !== "TEXTAREA" && !target?.isContentEditable) {
        event.preventDefault();
        inputs[0]?.focus();
        open();
      }
      if (event.key === "Escape") hide();
    };
    window.addEventListener("keydown", onGlobalSearchKey);
    cleanups.push(() => window.removeEventListener("keydown", onGlobalSearchKey));
    root.addEventListener("click", (event) => {
      const target = event.target as HTMLElement;
      if (panel && !panel.contains(target) && !target.closest("[data-global-search-input]")) hide();
    });
    if (results) render("");
  }

  /* ——— cards: glow + tilt ——— */
  root.querySelectorAll<HTMLElement>(".gc-card").forEach((card) => {
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
        card.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
        if (card.hasAttribute("data-tilt") && !prefersReduced) {
          const dx = (e.clientX - r.left) / r.width - 0.5;
          const dy = (e.clientY - r.top) / r.height - 0.5;
          card.style.setProperty("--tilt-x", -dy * 6 + "deg");
          card.style.setProperty("--tilt-y", dx * 6 + "deg");
        }
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      card.style.removeProperty("--tilt-x");
      card.style.removeProperty("--tilt-y");
    };
    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerleave", onLeave);
    cleanups.push(() => {
      cancelAnimationFrame(frame);
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
    });
  });

  /* ——— botões magnéticos ——— */
  root.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((btn) => {
    if (prefersReduced) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = btn.getBoundingClientRect();
        const mx = (e.clientX - r.left - r.width / 2) * 0.18;
        const my = (e.clientY - r.top - r.height / 2) * 0.18;
        btn.style.setProperty("--mag-x", mx.toFixed(2) + "px");
        btn.style.setProperty("--mag-y", my.toFixed(2) + "px");
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      btn.style.setProperty("--mag-x", "0px");
      btn.style.setProperty("--mag-y", "0px");
    };
    btn.addEventListener("pointermove", onMove);
    btn.addEventListener("pointerleave", onLeave);
    btn.addEventListener("blur", onLeave);
    cleanups.push(() => {
      cancelAnimationFrame(frame);
      btn.removeEventListener("pointermove", onMove);
      btn.removeEventListener("pointerleave", onLeave);
      btn.removeEventListener("blur", onLeave);
    });
  });

  /* ——— modal ——— */
  const modal = root.querySelector<HTMLElement>("[data-modal]");
  const setOpen = (v: boolean) => modal && modal.setAttribute("data-open", v ? "1" : "0");
  root.querySelectorAll<HTMLElement>("[data-modal-open]").forEach((b) => {
    const h = () => setOpen(true);
    b.addEventListener("click", h);
    cleanups.push(() => b.removeEventListener("click", h));
  });
  root.querySelectorAll<HTMLElement>("[data-modal-close]").forEach((b) => {
    const h = () => setOpen(false);
    b.addEventListener("click", h);
    cleanups.push(() => b.removeEventListener("click", h));
  });
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") setOpen(false);
  };
  window.addEventListener("keydown", onKey);
  cleanups.push(() => window.removeEventListener("keydown", onKey));

  /* ——— toast de cópia ——— */
  const toast = root.querySelector<HTMLElement>("[data-toast]");
  let tid: ReturnType<typeof setTimeout> | undefined;
  function showToast(msg: string) {
    if (!toast) return;
    toast.textContent = msg;
    toast.style.opacity = "1";
    toast.style.transform = "translate(-50%,0)";
    clearTimeout(tid);
    tid = setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translate(-50%,24px)";
    }, 1600);
  }
  cleanups.push(() => clearTimeout(tid));

  root.querySelectorAll<HTMLElement>("[data-copy]").forEach((sw) => {
    const h = () => {
      const hex = sw.getAttribute("data-copy") || "";
      navigator.clipboard?.writeText?.(hex).catch(() => {});
      showToast(hex + " copiado");
    };
    sw.addEventListener("click", h);
    cleanups.push(() => sw.removeEventListener("click", h));
  });

  /* ——— mapa interativo do Brasil ——— */
  const svg = root.querySelector<SVGSVGElement>("#br-map");
  if (svg) {
    const NS = "http://www.w3.org/2000/svg";
    const elName = root.querySelector<HTMLElement>("#uf-name");
    const elSigla = root.querySelector<HTMLElement>("#uf-sigla");
    const elRegion = root.querySelector<HTMLElement>("#uf-region");
    const elTeams = root.querySelector<HTMLElement>("#uf-teams");
    const elBadge = root.querySelector<HTMLElement>("#uf-badge");
    const elList = root.querySelector<HTMLElement>("#uf-lista");
    let active: SVGPathElement | null = null;
    const paths: Record<string, { el: SVGPathElement; region: string; select: () => void }> = {};
    const order = Object.keys(BR_STATES).sort();

    function renderList(sig: string) {
      if (!elList) return;
      elList.innerHTML = "";
      const teams = teamsOf(sig);
      const groups = new Map<string, typeof teams>();
      teams.forEach((team) => { const current = groups.get(team.competition) || []; current.push(team); groups.set(team.competition, current); });
      if (!groups.size) {
        const empty = document.createElement("div");
        empty.style.cssText = "padding:14px 2px;color:rgba(255,255,255,.55);font-size:13px";
        empty.textContent = "Nenhuma equipe cadastrada neste estado ainda.";
        elList.appendChild(empty);
        return;
      }
      const competitionByShort = new Map(COMPETITIONS.map((item) => [item.short, item]));
      [...groups.entries()].sort(([a],[b]) => a.localeCompare(b)).forEach(([competition, categoryTeams], groupIndex) => {
        const wrap = document.createElement("div");
        wrap.style.cssText = "border:1px solid rgba(255,255,255,.09);border-radius:14px;overflow:hidden;background:rgba(255,255,255,.035)";
        const info = competitionByShort.get(competition as TeamCompetition);
        const head = document.createElement("button");
        head.type = "button";
        head.setAttribute("aria-expanded", groupIndex === 0 ? "true" : "false");
        head.style.cssText = "width:100%;display:flex;align-items:center;gap:10px;padding:11px 12px;background:transparent;border:0;color:#fff;text-align:left;cursor:pointer";
        if (info?.logo) {
          const img = document.createElement("img");
          img.src = info.logo; img.alt = ""; img.width = 28; img.height = 28;
          img.style.cssText = "width:28px;height:28px;object-fit:contain;background:#fff;border-radius:7px;padding:3px";
          img.onerror = () => img.remove();
          head.appendChild(img);
        }
        const title = document.createElement("span");
        title.style.cssText = "flex:1;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase";
        title.textContent = competition;
        const small = document.createElement("small");
        small.style.cssText = "display:block;font-size:10px;font-weight:500;letter-spacing:0;color:rgba(255,255,255,.45);text-transform:none";
        small.textContent = `${categoryTeams.length} equipe${categoryTeams.length === 1 ? "" : "s"}`;
        title.appendChild(small);
        const arrow = document.createElement("span");
        arrow.textContent = "›"; arrow.style.cssText = `font-size:18px;line-height:1;transform:${groupIndex === 0 ? "rotate(90deg)" : "none"};transition:transform .2s`;
        head.append(title, arrow);
        const body = document.createElement("div");
        body.style.cssText = `display:${groupIndex === 0 ? "grid" : "none"};gap:8px;padding:0 8px 8px`;
        categoryTeams.forEach((t) => {
          const row = document.createElement("a");
          row.href = "/equipe/" + encodeURIComponent(String(t.n));
          row.style.cssText = "display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.06);border-radius:11px;padding:9px 10px;color:#fff;text-decoration:none";
          const color = REGION_COLOR[(BR_META[sig] || ["Norte"])[0]!] || "#0E8A4F";
          const media = document.createElement("span");
          media.style.cssText = "width:34px;height:34px;flex:0 0 34px;border-radius:8px;display:grid;place-items:center;overflow:hidden;background:#fff";
          if (t.logoUrl) {
            const img = document.createElement("img");
            img.src = t.logoUrl; img.alt = `Logo da equipe ${t.name}`; img.loading = "lazy";
            img.style.cssText = "width:34px;height:34px;object-fit:contain;background:#fff;padding:2px";
            img.onerror = () => { media.innerHTML = ""; const fallback = document.createElement("span"); fallback.style.cssText = `width:34px;height:34px;border-radius:8px;display:grid;place-items:center;background:${color};color:#fff;font-size:10px;font-weight:800`; fallback.textContent = String(t.name).slice(0,2).toUpperCase(); media.appendChild(fallback); };
            media.appendChild(img);
          } else {
            media.style.background = color; media.style.color = "#fff"; media.style.fontSize = "10px"; media.style.fontWeight = "800"; media.textContent = String(t.name).slice(0,2).toUpperCase();
          }
          const text = document.createElement("span");
          text.style.cssText = "min-width:0;flex:1;font-size:12px;font-weight:800;line-height:1.25";
          const badge = document.createElement("span");
          badge.style.cssText = `display:inline-block;margin-right:6px;padding:2px 6px;border-radius:999px;background:${info?.accent || color};color:#fff;font:800 9px var(--gc-mono);letter-spacing:.06em`;
          badge.textContent = t.competition;
          text.appendChild(badge);
          text.appendChild(document.createTextNode(`#${t.n} · ${t.name}`));
          const sub = document.createElement("small");
          sub.style.cssText = "display:block;margin-top:3px;font-size:10px;font-weight:500;color:rgba(255,255,255,.52)";
          sub.textContent = `${t.city} · Ver perfil`;
          text.appendChild(sub);
          const go = document.createElement("span"); go.textContent = "→"; go.style.cssText = "font-size:16px;color:rgba(255,255,255,.5)";
          row.append(media, text, go); body.appendChild(row);
        });
        head.addEventListener("click", () => { const open = body.style.display !== "none"; body.style.display = open ? "none" : "grid"; head.setAttribute("aria-expanded", String(!open)); arrow.style.transform = open ? "none" : "rotate(90deg)"; });
        wrap.append(head, body); elList.appendChild(wrap);
      });
    }

    order.forEach((sig) => {
      const st = BR_STATES[sig]!;
      const meta = BR_META[sig] || (["Norte", "—"] as [string, string]);
      const color = REGION_COLOR[meta[0]] || "#0E8A4F";
      const p = svg.querySelector<SVGPathElement>(`path[data-state="${sig}"]`);
      if (!p) return;
      p.setAttribute("fill", color);
      p.setAttribute("data-region", meta[0]);
      p.setAttribute("tabindex", "0");
      p.setAttribute("role", "button");
      p.setAttribute("aria-label", st.name + " — " + meta[0]);
      p.style.opacity = ".82";
      const select = () => {
        if (active) active.classList.remove("is-active");
        active = p;
        p.classList.add("is-active");
        if (elName) elName.textContent = st.name;
        if (elSigla) {
          elSigla.textContent = sig;
          elSigla.style.color = color;
        }
        if (elRegion) elRegion.textContent = meta[0] + " · capital " + meta[1];
        if (elTeams)
          elTeams.textContent = String(getTeamsByState(sig).length);
        if (elBadge) elBadge.textContent = meta[0];
        renderList(sig);
      };
      p.addEventListener("click", select);
      p.addEventListener("keydown", (e) => {
        const ke = e as KeyboardEvent;
        if (ke.key === "Enter" || ke.key === " ") {
          ke.preventDefault();
          select();
        }
      });
      paths[sig] = { el: p, region: meta[0], select };
    });

    /* Siglas: sempre renderizadas de forma uniforme para os 27 estados. */
    const labelLayer = svg.querySelector<SVGGElement>("#br-map-labels") || document.createElementNS(NS, "g");
    labelLayer.innerHTML = "";
    labelLayer.id = "br-map-labels";
    labelLayer.setAttribute("aria-hidden", "true");
    labelLayer.setAttribute("pointer-events", "none");
    if (!labelLayer.parentElement) svg.appendChild(labelLayer);
    order.forEach((sig) => {
      const ref = paths[sig];
      if (!ref) return;
      try {
        const box = ref.el.getBBox();
        const g = document.createElementNS(NS, "g");
        g.setAttribute("class", "gc-map__label");
        g.setAttribute("transform", `translate(${(box.x + box.width / 2).toFixed(1)} ${(box.y + box.height / 2).toFixed(1)})`);
        const rect = document.createElementNS(NS, "rect");
        rect.setAttribute("x", "-15"); rect.setAttribute("y", "-9"); rect.setAttribute("width", "30"); rect.setAttribute("height", "18"); rect.setAttribute("rx", "6");
        const text = document.createElementNS(NS, "text");
        text.setAttribute("x", "0"); text.setAttribute("y", "0"); text.setAttribute("text-anchor", "middle"); text.setAttribute("dominant-baseline", "central"); text.textContent = sig;
        g.append(rect, text); labelLayer.appendChild(g);
      } catch {}
    });

    /* Pinos de destaque. */
    const PIN_UF: Record<string, string[]> = {
      Norte: ["AM", "PA", "TO"],
      Nordeste: ["BA", "CE", "PE"],
      "Centro-Oeste": ["MT", "GO", "MS"],
      Sudeste: ["MG", "SP", "RJ"],
      Sul: ["PR", "RS", "SC"],
    };
    const pinLayer = svg.querySelector<SVGGElement>("#br-map-pins") || document.createElementNS(NS, "g");
    if (!pinLayer.parentElement) svg.appendChild(pinLayer);

    Object.keys(PIN_UF).forEach((reg) => {
      PIN_UF[reg]!.forEach((sig, i) => {
        const ref = paths[sig];
        if (!ref) return;
        const bb = ref.el.getBBox();
        const g = document.createElementNS(NS, "g");
        g.setAttribute("class", "gc-map__pin");
        g.setAttribute("pointer-events", "none");
        g.style.animationDelay = -i * 1.3 + "s";
        const cx = bb.x + bb.width / 2;
        const cy = bb.y + bb.height / 2;
        const c = document.createElementNS(NS, "circle");
        c.setAttribute("cx", String(cx));
        c.setAttribute("cy", String(cy));
        c.setAttribute("r", "13");
        c.setAttribute("fill", REGION_COLOR[reg]!);
        const t = document.createElementNS(NS, "text");
        t.setAttribute("x", String(cx));
        t.setAttribute("y", String(cy + 1));
        t.textContent = sig;
        const title = document.createElementNS(NS, "title");
        title.textContent =
          reg + " · " + teamsOf(sig).map((x) => "#" + x.n + " " + x.name).join(", ");
        g.appendChild(c);
        g.appendChild(t);
        g.appendChild(title);
        pinLayer.appendChild(g);
      });
    });

    /* enquadra o mapa inteiro */
    const bb = svg.getBBox();
    const pad = Math.max(bb.width, bb.height) * 0.04;
    svg.setAttribute(
      "viewBox",
      bb.x - pad + " " + (bb.y - pad) + " " + (bb.width + pad * 2) + " " + (bb.height + pad * 2),
    );

    /* legenda por região */
    const leg = root.querySelector<HTMLElement>("#mapa-legenda");
    if (leg) {
      leg.innerHTML = "";
      Object.keys(REGION_COLOR).forEach((reg) => {
        const b = document.createElement("button");
        b.type = "button";
        b.innerHTML = '<i style="background:' + REGION_COLOR[reg]! + '"></i>' + reg;
        b.addEventListener("mouseenter", () =>
          Object.values(paths).forEach((o) => {
            o.el.style.opacity = o.region === reg ? "1" : ".18";
          }),
        );
        b.addEventListener("mouseleave", () =>
          Object.values(paths).forEach((o) => {
            o.el.style.opacity = ".82";
          }),
        );
        b.addEventListener("click", () => {
          const first = PIN_UF[reg]![0]!;
          if (paths[first]) paths[first].select();
        });
        leg.appendChild(b);
      });
    }

    /* select de UF no formulário */
    const sel = root.querySelector<HTMLSelectElement>("#i-uf");
    if (sel) {
      sel.innerHTML =
        '<option value="">Selecione</option>' +
        order.map((s2) => '<option value="' + s2 + '">' + BR_STATES[s2]!.name + "</option>").join("");
    }
  }

  /* ——— base de equipes e inscrição ——— */
  const teamGrid = root.querySelector<HTMLElement>("#teams-grid");
  if (teamGrid) {
    const search = root.querySelector<HTMLInputElement>("#teams-search");
    const state = root.querySelector<HTMLSelectElement>("#teams-state");
    const competition = root.querySelector<HTMLSelectElement>("#teams-competition");
    const allTeams = getTeams();
    [...new Set(allTeams.map((team) => team.state))].sort().forEach((uf) => {
      const option = document.createElement("option"); option.value = uf; option.textContent = uf; state?.appendChild(option);
    });
    [...new Set(allTeams.map((team) => team.competition))].sort().forEach((cat) => {
      const option = document.createElement("option"); option.value = cat; option.textContent = cat; competition?.appendChild(option);
    });
    const renderTeams = () => {
      const q = (search?.value || "").trim().toLowerCase();
      const filtered = getTeams().filter((team) => (!q || `${team.name} ${team.number}`.toLowerCase().includes(q)) && (!state?.value || team.state === state.value) && (!competition?.value || team.competition === competition.value));
      teamGrid.innerHTML = "";
      if (!filtered.length) {
        const empty = document.createElement("div"); empty.className = "gc-card"; empty.style.cssText = "grid-column:1/-1;text-align:center;padding:36px";
        empty.innerHTML = '<div class="gc-h4">Nenhuma equipe encontrada.</div><p class="gc-help" style="margin-top:8px">Tente outro filtro ou cadastre uma nova equipe.</p>';
        teamGrid.appendChild(empty); return;
      }
      filtered.forEach((team) => {
        const card = document.createElement("a"); card.className = "gc-team-card"; card.href = "/equipe/" + encodeURIComponent(team.number || team.id);
        const media = document.createElement("div"); media.className = "gc-team-card__media";
        const initials = team.name.slice(0,2).toUpperCase();
        if (team.logoUrl) {
          const img = document.createElement("img"); img.src = team.logoUrl; img.alt = `Logo da equipe ${team.name}`; img.loading = "lazy";
          img.onerror = () => { media.innerHTML = ""; const span = document.createElement("span"); span.textContent = initials; media.appendChild(span); };
          media.appendChild(img);
        } else { const span = document.createElement("span"); span.textContent = initials; media.appendChild(span); }
        const meta = document.createElement("div"); meta.className = "gc-team-card__meta";
        const cat = document.createElement("span"); cat.textContent = `${team.competition} · ${team.state}`;
        const strong = document.createElement("strong"); strong.textContent = `#${team.number || "—"} · ${team.name}`;
        const city = document.createElement("small"); city.textContent = `${team.city}${team.institution ? ` · ${team.institution}` : ""}`;
        const status = document.createElement("small"); status.style.fontSize = "10px"; status.style.color = "var(--gc-green-600)"; status.textContent = getTeamProfile(team.id).verified ? "Perfil verificado pelo RoboHub" : "Perfil público RoboHub";
        meta.append(cat, strong, city, status);
        const arrow = document.createElement("span"); arrow.className = "gc-team-card__arrow"; arrow.textContent = "→";
        card.append(media, meta, arrow); teamGrid.appendChild(card);
      });
    };
    [search, state, competition].forEach((el) => el?.addEventListener("input", renderTeams));
    [state, competition].forEach((el) => el?.addEventListener("change", renderTeams));
    renderTeams();
  }

  const form = root.querySelector<HTMLFormElement>("#form-inscricao");
  if (form) {
    const uf = form.querySelector<HTMLSelectElement>("#i-uf");
    if (uf && !uf.options.length) Object.entries(BR_STATES).sort(([a],[b]) => a.localeCompare(b)).forEach(([sig, info]) => { const option = document.createElement("option"); option.value = sig; option.textContent = `${sig} — ${info.name}`; uf.appendChild(option); });
    const status = form.querySelector<HTMLElement>("#i-status");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const checked = form.querySelector<HTMLInputElement>("#i-ok")?.checked;
      const required = ["i-nome", "i-escola", "i-cidade", "i-resp", "i-mail"].every((id) => (form.querySelector<HTMLInputElement>(`#${id}`)?.value || "").trim());
      if (!required || !checked) { if (status) status.textContent = "Preencha os campos obrigatórios e confirme os dados."; return; }
      const number = String(data.get("i-num") || "").trim();
      const application = {
        name: String(data.get("i-nome") || "").trim(),
        ...(number ? { number } : {}),
        competition: String(data.get("i-cat") || "FRC") as TeamCompetition, country: "Brasil", state: String(data.get("i-uf") || ""), city: String(data.get("i-cidade") || "").trim(),
        institution: String(data.get("i-escola") || "").trim(), responsible: String(data.get("i-resp") || "").trim(), email: String(data.get("i-mail") || "").trim(), message: String(data.get("i-msg") || "").trim(),
      };
      saveTeamApplication(application);
      form.reset();
      if (status) status.textContent = "Cadastro recebido e salvo como pendente para revisão.";
      showToast("Cadastro recebido");
    });
  }


  /* ——— perfil da equipe: somente solicitação de alteração ——— */
  const profileRoot = root.querySelector<HTMLElement>('[data-team-profile]');
  if (profileRoot) {
    const teamId = profileRoot.dataset["teamId"] || "";
    const team = getTeams().find((t) => t.id === teamId || t.number === teamId);
    const requestButton = root.querySelector<HTMLElement>("#team-change-request");
    if (requestButton && team) requestButton.addEventListener("click", () => root.querySelector<HTMLElement>("#team-change-modal")?.setAttribute("data-open", "1"));
    root.querySelectorAll<HTMLElement>("#team-change-modal [data-modal-close]").forEach((button) => button.addEventListener("click", () => root.querySelector<HTMLElement>("#team-change-modal")?.setAttribute("data-open", "0")));
    const changeForm = root.querySelector<HTMLFormElement>("#team-change-form");
    if (changeForm && team) {
      changeForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const value = (id: string) => (changeForm.querySelector<HTMLInputElement | HTMLTextAreaElement>(`#${id}`)?.value || "").trim();
        const name = value("change-name"), email = value("change-email"), message = value("change-message");
        if (!name || !email || !message) return;
        createChangeRequest({ teamId: team.id, teamName: team.name, requester: name, email, message });
        const status = root.querySelector<HTMLElement>("#team-change-status");
        if (status) status.textContent = "Solicitação registrada. O RoboHub revisará a informação antes de publicar.";
        changeForm.reset();
      });
    }
  }

  return () => cleanups.forEach((fn) => fn());
}
