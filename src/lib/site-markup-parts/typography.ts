export const TIPOGRAFIA_HTML = String.raw`<!-- ============ TIPOGRAFIA ============ -->
<section id="tipografia" class="gc-section gc-section--paper">
  <div class="gc-grid-bg" style="mask-image:radial-gradient(ellipse 60% 60% at 20% 30%,#000,transparent)"></div>
  <div class="gc-aurora" style="width:480px;height:480px;background:#57C68A;opacity:.16;top:-180px;right:-120px"></div>
  <div aria-hidden="true" style="position:absolute;right:-40px;bottom:-30px"><div class="gc-ghost" style="font-size:min(16vw,190px)">TIPO</div></div>
  <div class="gc-wrap">
    <div class="reveal" data-reveal>
      <div class="gc-badge gc-badge--outline">01 — Tipografia</div>
      <h2 class="gc-h2" style="margin:16px 0 10px">Poppins, do peso 300 ao 900</h2>
      <div class="gc-rule"></div>
      <p class="gc-body-lg" style="max-width:660px;margin-top:16px">Uma única família para tudo. Display em <strong>900 italic</strong> com <code>skewX(-6deg)</code>; texto em 400/500. Mono só para tokens e código.</p>
    </div>

    <div class="gc-stagger" data-reveal style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:20px;margin-top:44px">
      <div class="gc-card" data-tilt>
        <div class="gc-label">Primária</div>
        <div class="gc-h3" style="margin-top:8px">Poppins</div>
        <p class="gc-help" style="margin-top:8px">Google Fonts · <code>display=swap</code> · pesos 300–900 + itálicos 600/900. Fallback: <code>system-ui, -apple-system, "Segoe UI", sans-serif</code>.</p>
      </div>
      <div class="gc-card" data-tilt>
        <div class="gc-label">Mono</div>
        <div class="gc-h3" style="font-family:var(--gc-mono);margin-top:8px">JetBrains Mono</div>
        <p class="gc-help" style="margin-top:8px">Pesos 400/600. Uso: hex, tokens, snippets. Nunca em texto corrido.</p>
      </div>
      <div class="gc-card" data-tilt>
        <div class="gc-label">Carregamento</div>
        <div class="gc-h3" style="margin-top:8px">CDN + swap</div>
        <p class="gc-help" style="margin-top:8px"><code>preconnect</code> em fonts.googleapis.com e fonts.gstatic.com. Subset latin/latin-ext. Sem FOIT.</p>
      </div>
    </div>

    <div class="gc-card reveal" data-reveal style="margin-top:24px;padding:0;overflow:hidden">
      <div style="overflow-x:auto">
      <table style="width:100%;border-collapse:collapse;font-size:14px;min-width:820px">
        <thead>
          <tr style="background:rgba(20,24,26,.04);text-align:left">
            <th style="padding:14px 18px" class="gc-label">Papel</th>
            <th style="padding:14px 18px" class="gc-label">Amostra</th>
            <th style="padding:14px 18px" class="gc-label">Peso</th>
            <th style="padding:14px 18px" class="gc-label">Tamanho</th>
            <th style="padding:14px 18px" class="gc-label">Line-height</th>
            <th style="padding:14px 18px" class="gc-label">Tracking</th>
            <th style="padding:14px 18px" class="gc-label">Transform</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style="padding:16px 18px"><code>.gc-h1</code></td><td style="padding:16px 18px"><span class="gc-h1" style="font-size:40px">Amanhã</span></td><td style="padding:16px 18px">900</td><td style="padding:16px 18px">clamp(44–92px)</td><td style="padding:16px 18px">1.02</td><td style="padding:16px 18px">-0.03em</td><td style="padding:16px 18px">none</td></tr>
          <tr style="background:rgba(20,24,26,.02)"><td style="padding:16px 18px"><code>.gc-h2</code></td><td style="padding:16px 18px"><span class="gc-h2" style="font-size:32px">Amanhã</span></td><td style="padding:16px 18px">800</td><td style="padding:16px 18px">clamp(32–58px)</td><td style="padding:16px 18px">1.08</td><td style="padding:16px 18px">-0.025em</td><td style="padding:16px 18px">none</td></tr>
          <tr><td style="padding:16px 18px"><code>.gc-h3</code></td><td style="padding:16px 18px"><span class="gc-h3" style="font-size:26px">Amanhã</span></td><td style="padding:16px 18px">700</td><td style="padding:16px 18px">clamp(26–38px)</td><td style="padding:16px 18px">1.15</td><td style="padding:16px 18px">-0.02em</td><td style="padding:16px 18px">none</td></tr>
          <tr style="background:rgba(20,24,26,.02)"><td style="padding:16px 18px"><code>.gc-h4</code></td><td style="padding:16px 18px"><span class="gc-h4">Amanhã</span></td><td style="padding:16px 18px">700</td><td style="padding:16px 18px">26px</td><td style="padding:16px 18px">1.25</td><td style="padding:16px 18px">-0.01em</td><td style="padding:16px 18px">none</td></tr>
          <tr><td style="padding:16px 18px"><code>.gc-h5</code></td><td style="padding:16px 18px"><span class="gc-h5">Amanhã</span></td><td style="padding:16px 18px">600</td><td style="padding:16px 18px">21px</td><td style="padding:16px 18px">1.30</td><td style="padding:16px 18px">0</td><td style="padding:16px 18px">none</td></tr>
          <tr style="background:rgba(20,24,26,.02)"><td style="padding:16px 18px"><code>.gc-h6</code></td><td style="padding:16px 18px"><span class="gc-h6">Amanhã</span></td><td style="padding:16px 18px">600</td><td style="padding:16px 18px">17px</td><td style="padding:16px 18px">1.35</td><td style="padding:16px 18px">0.01em</td><td style="padding:16px 18px">uppercase</td></tr>
          <tr><td style="padding:16px 18px"><code>.gc-body-lg</code></td><td style="padding:16px 18px"><span class="gc-body-lg">Robótica feita no Brasil</span></td><td style="padding:16px 18px">400</td><td style="padding:16px 18px">19px</td><td style="padding:16px 18px">1.65</td><td style="padding:16px 18px">0</td><td style="padding:16px 18px">none</td></tr>
          <tr style="background:rgba(20,24,26,.02)"><td style="padding:16px 18px"><code>.gc-body</code></td><td style="padding:16px 18px"><span class="gc-body">Robótica feita no Brasil</span></td><td style="padding:16px 18px">400</td><td style="padding:16px 18px">16px</td><td style="padding:16px 18px">1.70</td><td style="padding:16px 18px">0</td><td style="padding:16px 18px">none</td></tr>
          <tr><td style="padding:16px 18px"><code>.gc-body-sm</code></td><td style="padding:16px 18px"><span class="gc-body-sm">Robótica feita no Brasil</span></td><td style="padding:16px 18px">400</td><td style="padding:16px 18px">14px</td><td style="padding:16px 18px">1.60</td><td style="padding:16px 18px">0</td><td style="padding:16px 18px">none</td></tr>
          <tr style="background:rgba(20,24,26,.02)"><td style="padding:16px 18px"><code>.gc-caption</code></td><td style="padding:16px 18px"><span class="gc-caption">Legenda de bloco</span></td><td style="padding:16px 18px">500</td><td style="padding:16px 18px">12px</td><td style="padding:16px 18px">1.40</td><td style="padding:16px 18px">0.06em</td><td style="padding:16px 18px">uppercase</td></tr>
          <tr><td style="padding:16px 18px"><code>.gc-label</code></td><td style="padding:16px 18px"><span class="gc-label">Rótulo de campo</span></td><td style="padding:16px 18px">600</td><td style="padding:16px 18px">12px</td><td style="padding:16px 18px">1.40</td><td style="padding:16px 18px">0.12em</td><td style="padding:16px 18px">uppercase</td></tr>
          <tr style="background:rgba(20,24,26,.02)"><td style="padding:16px 18px"><code>.gc-help</code></td><td style="padding:16px 18px"><span class="gc-help">Texto auxiliar do campo</span></td><td style="padding:16px 18px">400</td><td style="padding:16px 18px">12.5px</td><td style="padding:16px 18px">1.55</td><td style="padding:16px 18px">0</td><td style="padding:16px 18px">none</td></tr>
          <tr><td style="padding:16px 18px"><code>.gc-kicker</code></td><td style="padding:16px 18px"><span class="gc-kicker">01 — seção</span></td><td style="padding:16px 18px">400 mono</td><td style="padding:16px 18px">12px</td><td style="padding:16px 18px">1.40</td><td style="padding:16px 18px">0.22em</td><td style="padding:16px 18px">uppercase</td></tr>
        </tbody>
      </table>
      </div>
    </div>

    <div class="reveal-blur" data-reveal style="margin-top:26px;position:relative;border-radius:var(--gc-r-lg);overflow:hidden;background:var(--gc-ink);padding:56px 30px;text-align:center">
      <div class="gc-grid-bg gc-grid-bg--dark" style="mask-image:none"></div>
      <div class="gc-aurora" style="width:320px;height:320px;background:#F2B705;opacity:.3;bottom:-160px;left:30%"></div>
      <div class="gc-ghost gc-ghost--light" style="position:relative;font-size:min(14vw,140px);display:inline-block">LETTERING VAZADO</div>
      <p class="gc-help" style="position:relative;color:rgba(255,255,255,.55);margin-top:18px"><code>.gc-ghost</code> — texto transparente com <code>-webkit-text-stroke</code>. Variantes <code>--light</code>, <code>--green</code> e <code>--gold</code>.</p>
    </div>
  </div>
</section>

`;
