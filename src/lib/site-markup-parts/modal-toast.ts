export const MODAL___TOAST_HTML = String.raw`<!-- ============ MODAL + TOAST ============ -->
<div class="gc-modal" data-modal>
  <div class="gc-modal__scrim" data-modal-close></div>
  <div class="gc-modal__panel" role="dialog" aria-modal="true" aria-label="Confirmar ação">
    <div class="gc-badge gc-badge--green">Modal</div>
    <h3 class="gc-display" style="font-size:32px;margin:14px 0 10px">Confirmar ação</h3>
    <p class="gc-body" style="margin:0 0 24px">Painéis usam raio de 22px, padding de 32px, faixa Brasil no topo e sombra difusa. O scrim escurece e desfoca o fundo em 300ms.</p>
    <div style="display:flex;gap:12px;justify-content:flex-end">
      <button class="gc-btn gc-btn--ghost" data-modal-close>Cancelar</button>
      <button class="gc-btn gc-btn--primary" data-modal-close>Confirmar</button>
    </div>
  </div>
</div>

<div data-toast style="position:fixed;left:50%;bottom:32px;transform:translate(-50%,24px);opacity:0;transition:all .35s var(--gc-ease);background:var(--gc-ink);color:#fff;padding:13px 22px;border-radius:999px;font-size:13px;font-weight:600;z-index:120;pointer-events:none">Copiado</div>



`;
