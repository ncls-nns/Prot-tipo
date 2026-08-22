export const COMPONENTES_HTML = String.raw`<!-- ============ COMPONENTES ============ -->
<section id="componentes" class="gc-section gc-section--dark">
  <div class="gc-grid-bg gc-grid-bg--dark"></div>
  <div class="gc-aurora" style="width:560px;height:560px;background:#0E8A4F;opacity:.4;top:-220px;right:-160px"></div>
  <div class="gc-aurora" style="width:380px;height:380px;background:#1B3A93;opacity:.35;bottom:-200px;left:-120px;animation-delay:-8s"></div>
  <div class="gc-scan"></div>
  <div aria-hidden="true" style="position:absolute;left:-30px;top:40px"><div class="gc-ghost gc-ghost--light" style="font-size:min(18vw,200px)">UI KIT</div></div>
  <div class="gc-wrap">
    <div class="reveal" data-reveal>
      <div class="gc-badge gc-badge--green-on-dark">03 — Componentes</div>
      <h2 class="gc-h2" style="margin:16px 0 10px;color:#fff">Componentes com movimento</h2>
      <div class="gc-rule"></div>
      <p class="gc-body-lg" style="max-width:660px;margin-top:16px">Todo componente tem brilho diagonal, elevação e foco visível. Interações entre 220 e 400ms.</p>
    </div>

    <!-- Botões -->
    <div class="gc-card gc-card--dark reveal" data-reveal style="margin-top:44px">
      <div class="gc-label" style="color:var(--gc-green-300)">Buttons</div>
      <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;margin-top:18px">
        <button class="gc-btn gc-btn--primary" data-magnetic>Primário</button>
        <button class="gc-btn gc-btn--gold" data-magnetic>Ouro</button>
        <button class="gc-btn gc-btn--grad" data-magnetic>Gradiente</button>
        <button class="gc-btn gc-btn--ghost-light" data-magnetic>Ghost</button>
        <button class="gc-btn gc-btn--dark" style="box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.2)">Escuro</button>
        <button class="gc-btn gc-btn--primary gc-btn--sm">Small</button>
        <button class="gc-btn gc-btn--primary gc-btn--lg">Large</button>
        <button class="gc-btn gc-btn--primary" disabled>Desabilitado</button>
      </div>
      <p class="gc-help" style="margin-top:16px">Pill 999px · 15/28px · Poppins 700 · uppercase 0.05em · <code>::after</code> varre um brilho em 600ms · <code>data-magnetic</code> aproxima o botão do cursor.</p>
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:20px;margin-top:20px" class="gc-stagger" data-reveal>
      <!-- Inputs -->
      <div class="gc-card gc-card--dark">
        <div class="gc-label" style="color:var(--gc-green-300)">Inputs</div>
        <div style="display:grid;gap:16px;margin-top:18px">
          <div class="gc-field"><label class="gc-label" for="f1">Nome da equipe</label><input class="gc-input" id="f1" placeholder="Ex.: GC4 Tomorrow"><span class="gc-help">Como aparece no placar.</span></div>
          <div class="gc-field"><label class="gc-label" for="f2">E-mail</label><input class="gc-input gc-input--error" id="f2" value="time@" ><span class="gc-help" style="color:#FF8B7E">E-mail inválido.</span></div>
          <div class="gc-field"><label class="gc-label" for="f3">Número FRC</label><input class="gc-input" id="f3" value="9999" disabled></div>
        </div>
      </div>

      <!-- Cards -->
      <div class="gc-card gc-card--dark">
        <div class="gc-label" style="color:var(--gc-green-300)">Cards</div>
        <div style="display:grid;gap:14px;margin-top:18px">
          <div class="gc-card" data-tilt style="background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.12);color:#fff">
            <div class="gc-badge gc-badge--gold">Tilt + glow</div>
            <div class="gc-h5" style="margin-top:10px">Card interativo</div>
            <p class="gc-help">Inclina até 6° e o brilho radial segue o cursor via <code>--mx/--my</code>.</p>
          </div>
          <div class="gc-card" style="background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.12);color:#fff">
            <div class="gc-h5">Card estático</div>
            <p class="gc-help">Raio 22px, padding 26px, borda 1px, blur de fundo 10px.</p>
          </div>
        </div>
      </div>

      <!-- Badges + tooltips -->
      <div class="gc-card gc-card--dark">
        <div class="gc-label" style="color:var(--gc-green-300)">Badges &amp; Tooltips</div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:18px">
          <span class="gc-badge gc-badge--green">Verde</span>
          <span class="gc-badge gc-badge--gold">Ouro</span>
          <span class="gc-badge gc-badge--blue">Azul</span>
          <span class="gc-badge gc-badge--green-on-dark gc-badge--live">Ao vivo</span>
          <span class="gc-badge gc-badge--outline" style="color:rgba(255,255,255,.6);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.2)">Outline</span>
        </div>
        <div style="display:flex;gap:16px;margin-top:22px;flex-wrap:wrap">
          <span class="gc-tip"><button class="gc-btn gc-btn--ghost-light gc-btn--sm">Passe o mouse</button><span class="gc-tip__bubble">Bolha 12px acima, fade + slide 220ms</span></span>
          <span class="gc-tip"><span class="gc-badge gc-badge--gold">?</span><span class="gc-tip__bubble">Também funciona em foco de teclado</span></span>
        </div>
      </div>

      <!-- Navbar + modal -->
      <div class="gc-card gc-card--dark">
        <div class="gc-label" style="color:var(--gc-green-300)">Navbar &amp; Modal</div>
        <div style="margin-top:18px;border-radius:var(--gc-r-md);overflow:hidden;border:1px solid rgba(255,255,255,.12)">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:rgba(255,255,255,.06)">
            <span class="gc-display" style="font-size:15px">ROBÓTICA.BR</span>
            <span style="display:flex;gap:16px"><a class="gc-nav__link" style="color:rgba(255,255,255,.6)" href="#componentes">Times</a><a class="gc-nav__link" style="color:rgba(255,255,255,.6)" href="#mapa">Mapa</a></span>
          </div>
        </div>
        <p class="gc-help" style="margin-top:14px">Sticky, blur 16px, borda inferior 1px. O sublinhado cresce da esquerda com o gradiente Brasil.</p>
        <button class="gc-btn gc-btn--primary gc-btn--sm" data-modal-open style="margin-top:12px">Abrir modal</button>
      </div>
    </div>

    <!-- Sections -->
    <div class="gc-card gc-card--dark reveal" data-reveal style="margin-top:20px">
      <div class="gc-label" style="color:var(--gc-green-300)">Sections</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;margin-top:18px">
        <div style="border-radius:var(--gc-r-md);overflow:hidden;border:1px solid rgba(255,255,255,.12)"><div style="height:110px;background:#fff;position:relative"><div class="gc-grid-bg" style="mask-image:none"></div></div><div style="padding:12px 14px"><strong style="font-size:13px">.gc-section</strong><p class="gc-help">Branco + grade. Padrão de conteúdo.</p></div></div>
        <div style="border-radius:var(--gc-r-md);overflow:hidden;border:1px solid rgba(255,255,255,.12)"><div style="height:110px;background:linear-gradient(180deg,#fff,#F4F6F1);position:relative"><div class="gc-aurora" style="width:150px;height:150px;background:#57C68A;opacity:.4;top:10px;left:35%"></div></div><div style="padding:12px 14px"><strong style="font-size:13px">--paper</strong><p class="gc-help">Papel + aurora. Alterna o ritmo.</p></div></div>
        <div style="border-radius:var(--gc-r-md);overflow:hidden;border:1px solid rgba(255,255,255,.12)"><div style="height:110px;background:radial-gradient(110% 85% at 90% 8%,rgba(14,138,79,.4),transparent 55%),linear-gradient(180deg,#14181A,#232A2C);position:relative"><div class="gc-scan"></div></div><div style="padding:12px 14px"><strong style="font-size:13px">--dark</strong><p class="gc-help">Grafite + luz de canto + scanline.</p></div></div>
        <div style="border-radius:var(--gc-r-md);overflow:hidden;border:1px solid rgba(255,255,255,.12)"><div style="height:110px;background:var(--gc-grad-brasil)"></div><div style="padding:12px 14px"><strong style="font-size:13px">Faixa Brasil</strong><p class="gc-help">Divisor de 4px ou capa curta.</p></div></div>
      </div>
    </div>
  </div>
</section>

`;
