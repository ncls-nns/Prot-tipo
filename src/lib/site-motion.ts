import { BR_STATES, BR_META } from "./br-states";

import { REGION_COLOR, teamsOf } from "./site-motion-data";

/** Inicializa todas as interações do site. Retorna a função de limpeza. */
export function initSite(root: HTMLElement): () => void {
  const cleanups: Array<() => void> = [];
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
      teamsOf(sig).forEach((t, i) => {
        const row = document.createElement("div");
        row.style.cssText =
          "display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.06);border-radius:12px;padding:10px 12px;";
        const color = REGION_COLOR[(BR_META[sig] || ["Norte"])[0]!] || "#0E8A4F";
        row.innerHTML =
          '<span style="width:26px;height:26px;border-radius:8px;display:grid;place-items:center;background:' +
          color +
          ';color:#fff;font-size:11px;font-weight:700">' +
          (i + 1) +
          "</span>" +
          '<span style="font-size:13px;font-weight:600;color:#fff">#' +
          t.n +
          " · " +
          t.name +
          "</span>";
        elList.appendChild(row);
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
          elTeams.textContent = String(3 + ((sig.charCodeAt(0) + sig.charCodeAt(1)) % 22));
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

    /* Pinos de destaque: mantidos como estavam. As demais siglas ficam no SVG da página,
       para que sejam sempre renderizadas sem depender de cálculo de getBBox. */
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

  /* ——— formulário de inscrição ——— */
  const form = root.querySelector<HTMLFormElement>("#form-inscricao");
  if (form) {
    const onSubmit = (e: Event) => {
      e.preventDefault();
      const req = ["i-nome", "i-escola", "i-uf", "i-cidade", "i-resp", "i-mail"];
      let ok = true;
      req.forEach((id) => {
        const f = root.querySelector<HTMLInputElement>("#" + id);
        if (!f) return;
        if (!f.value.trim()) {
          f.classList.add("gc-input--error");
          ok = false;
        } else f.classList.remove("gc-input--error");
      });
      const chk = root.querySelector<HTMLInputElement>("#i-ok");
      const status = root.querySelector<HTMLElement>("#i-status");
      if (!status) return;
      if (!ok) {
        status.textContent = "Preencha os campos destacados.";
        status.style.color = "var(--gc-danger)";
        showToast("Campos obrigatórios");
        return;
      }
      if (chk && !chk.checked) {
        status.textContent = "Aceite o regulamento para continuar.";
        status.style.color = "var(--gc-danger)";
        return;
      }
      status.textContent = "Inscrição enviada! Confira seu e-mail.";
      status.style.color = "var(--gc-green-600)";
      showToast("Inscrição enviada");
    };
    form.addEventListener("submit", onSubmit);
    cleanups.push(() => form.removeEventListener("submit", onSubmit));
  }

  return () => cleanups.forEach((fn) => fn());
}
