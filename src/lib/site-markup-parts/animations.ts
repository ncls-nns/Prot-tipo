export const ANIMAÇÕES_HTML = String.raw`<!-- ============ ANIMAÇÕES ============ -->
<section id="animacoes" class="gc-section" style="background:#fff;padding-bottom:130px">
  <div class="gc-grid-bg"></div>
  <div class="gc-aurora" style="width:600px;height:600px;background:#57C68A;opacity:.16;bottom:-260px;right:-120px"></div>
  <div class="gc-wrap">
    <div class="reveal" data-reveal>
      <div class="gc-badge gc-badge--outline">06 — Movimento</div>
      <h2 class="gc-h2" style="margin:16px 0 10px">Animações</h2>
      <div class="gc-rule"></div>
      <p class="gc-body-lg" style="max-width:640px;margin-top:16px">Curva única <code>cubic-bezier(.2,.8,.2,1)</code>. Entradas de 700–1000ms, interações de 220–400ms, fundos de 9–26s. Tudo desliga em <code>prefers-reduced-motion</code>.</p>
    </div>
    <div class="gc-stagger" data-reveal style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px;margin-top:44px">
      <div class="gc-card"><div style="height:70px;display:grid;place-items:center"><div class="gc-anim-float" style="width:44px;height:44px;border-radius:12px;background:var(--gc-green)"></div></div><div class="gc-h6" style="margin-top:12px">gc-float</div><p class="gc-help">6s · elementos flutuantes.</p></div>
      <div class="gc-card"><div style="height:70px;display:grid;place-items:center"><div class="gc-anim-spin" style="width:44px;height:44px;border-radius:50%;border:3px dashed var(--gc-ink)"></div></div><div class="gc-h6" style="margin-top:12px">gc-spin</div><p class="gc-help">14s linear · órbitas da marca.</p></div>
      <div class="gc-card"><div style="height:70px;display:grid;place-items:center"><span class="gc-badge gc-badge--green gc-badge--live">pulse</span></div><div class="gc-h6" style="margin-top:12px">gc-pulse</div><p class="gc-help">1.8s · status ao vivo.</p></div>
      <div class="gc-card"><div style="height:70px;display:grid;place-items:center"><div class="gc-display gc-shimmer" style="font-size:26px">SWEEP</div></div><div class="gc-h6" style="margin-top:12px">gc-sweep</div><p class="gc-help">5s · brilho sobre lettering.</p></div>
      <div class="gc-card"><div style="height:70px;display:grid;place-items:center"><div class="gc-aurora" style="position:relative;width:60px;height:60px;background:var(--gc-green);opacity:.75;filter:blur(14px)"></div></div><div class="gc-h6" style="margin-top:12px">gc-drift</div><p class="gc-help">18s alternate · auroras.</p></div>
      <div class="gc-card"><div style="height:70px;display:grid;place-items:center"><div class="gc-anim-bob" style="width:44px;height:44px;border-radius:14px;background:var(--gc-sunset)"></div></div><div class="gc-h6" style="margin-top:12px">gc-bob</div><p class="gc-help">7s · marca e mascote.</p></div>
      <div class="gc-card"><div style="height:70px;display:grid;place-items:center"><svg viewBox="0 0 120 60" style="width:100%;height:60px" class="gc-waves" aria-hidden="true"><path d="M-10 30C10 10 30 50 50 30S90 10 130 34" stroke="#0E8A4F" stroke-width="6"/></svg></div><div class="gc-h6" style="margin-top:12px">gc-wave</div><p class="gc-help">14s · ondas do rodapé e hero.</p></div>
      <div class="gc-card"><div style="height:70px;display:grid;place-items:center"><button class="gc-btn gc-btn--primary gc-btn--sm">hover</button></div><div class="gc-h6" style="margin-top:12px">.gc-btn::after</div><p class="gc-help">Brilho diagonal 600ms no hover.</p></div>
    </div>

    <div class="gc-stagger" data-reveal style="margin-top:22px;display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:18px">
      <div class="gc-card"><div class="gc-label">Entrada de seção</div><p class="gc-help" style="margin-top:10px"><code>.reveal</code> / <code>.reveal-blur</code> / <code>.gc-stagger</code> + <code>data-reveal</code>. Um IntersectionObserver adiciona <code>.is-in</code> a 18% de visibilidade.</p></div>
      <div class="gc-card"><div class="gc-label">Tilt e glow</div><p class="gc-help" style="margin-top:10px"><code>data-tilt</code> inclina o card até 6° e move o brilho radial via <code>--mx/--my</code>.</p></div>
      <div class="gc-card"><div class="gc-label">Botão magnético</div><p class="gc-help" style="margin-top:10px"><code>data-magnetic</code> desloca o botão até 8px na direção do cursor.</p></div>
      <div class="gc-card"><div class="gc-label">Contadores</div><p class="gc-help" style="margin-top:10px"><code>data-count</code> anima de 0 ao alvo em 1400ms com easing cúbico.</p></div>
    </div>
  </div>
</section>

`;
