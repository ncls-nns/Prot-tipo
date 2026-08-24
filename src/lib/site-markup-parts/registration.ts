export const INSCRIÇÃO_HTML = String.raw`<!-- ============ INSCRIÇÃO ============ -->
<section id="inscricao" class="gc-section" style="background:linear-gradient(180deg,#fff, #FFF9E8 45%, #F2FBF5)">
  <div class="gc-grid-bg" style="mask-image:radial-gradient(ellipse 70% 70% at 30% 20%,#000,transparent)"></div>
  <div class="gc-aurora" style="width:520px;height:520px;background:#F2B705;opacity:.22;top:-220px;left:-140px"></div>
  <div class="gc-aurora" style="width:420px;height:420px;background:#5C79D6;opacity:.16;bottom:-200px;right:-120px;animation-delay:-8s"></div>
  <div aria-hidden="true" style="position:absolute;left:0;right:0;top:30px;display:flex;justify-content:center"><div class="gc-ghost gc-ghost--gold" style="font-size:min(22vw,260px)">INSCREVA-SE</div></div>
  <div class="gc-wrap">
    <div class="reveal" data-reveal style="text-align:center">
      <div class="gc-badge gc-badge--gold gc-badge--live" style="margin-bottom:8px">Temporada 2026 · vagas abertas</div>
      <h2 class="gc-h1" style="margin:10px 0 12px">Inscreva sua <span class="gc-shimmer">equipe</span></h2>
      <p class="gc-body-lg" style="max-width:660px;margin:0 auto">Cadastre sua equipe para que ela possa ser conferida e, quando aprovada, aparecer no diretório nacional. O requisito é participar de pelo menos uma das competições listadas na plataforma.</p>
      <div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin-top:26px">
        <a class="gc-btn gc-btn--primary gc-btn--lg" href="#form-inscricao" data-magnetic>Começar inscrição</a>
        <a class="gc-btn gc-btn--ghost gc-btn--lg" href="/mapa" data-magnetic>Ver equipes por região</a>
      </div>
    </div>

    <div class="gc-stagger" data-reveal style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px;margin-top:56px">
      <div class="gc-step"><div class="gc-step__n">01</div><div class="gc-h5" style="margin-top:12px">Cadastro</div><p class="gc-help" style="margin-top:8px">Dados da equipe, escola e responsável. Leva 5 minutos.</p></div>
      <div class="gc-step"><div class="gc-step__n" style="-webkit-text-stroke-color:var(--gc-gold)">02</div><div class="gc-h5" style="margin-top:12px">Validação</div><p class="gc-help" style="margin-top:8px">Conferimos as informações enviadas e a participação na competição informada.</p></div>
      <div class="gc-step"><div class="gc-step__n" style="-webkit-text-stroke-color:var(--gc-sunset)">03</div><div class="gc-h5" style="margin-top:12px">Publicação</div><p class="gc-help" style="margin-top:8px">Após a conferência, o cadastro pode ser liberado para o diretório.</p></div>
      <div class="gc-step"><div class="gc-step__n" style="-webkit-text-stroke-color:var(--gc-blue)">04</div><div class="gc-h5" style="margin-top:12px">Mapa</div><p class="gc-help" style="margin-top:8px">A equipe aprovada passa a aparecer no mapa e na busca.</p></div>
    </div>

    <div id="inscricao-grid" style="display:grid;grid-template-columns:1.05fr .95fr;gap:28px;margin-top:44px;align-items:start">
      <form class="gc-card reveal-blur" data-reveal id="form-inscricao" style="padding:32px" novalidate>
        <div class="gc-kicker">Formulário oficial</div>
        <h3 class="gc-h3" style="margin:10px 0 22px">Dados da equipe</h3>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
          <div class="gc-field"><label class="gc-label" for="i-nome">Nome da equipe</label><input class="gc-input" id="i-nome" name="i-nome" required placeholder="Ex.: Quero-Quero Robotics"></div>
          <div class="gc-field"><label class="gc-label" for="i-num">Número FRC/FTC</label><input class="gc-input" id="i-num" name="i-num" placeholder="Ex.: 9999"><span class="gc-help">Deixe em branco se ainda não tem.</span></div>
          <div class="gc-field"><label class="gc-label" for="i-escola">Escola / instituição</label><input class="gc-input" id="i-escola" name="i-escola" required placeholder="Nome completo"></div>
          <div class="gc-field"><label class="gc-label" for="i-uf">Estado</label><select class="gc-input" id="i-uf" name="i-uf" required></select></div>
          <div class="gc-field"><label class="gc-label" for="i-cidade">Cidade</label><input class="gc-input" id="i-cidade" name="i-cidade" required placeholder="Sua cidade"></div>
          <div class="gc-field"><label class="gc-label" for="i-cat">Categoria</label><select class="gc-input" id="i-cat" name="i-cat"><option>FRC</option><option>FTC</option><option>FLL</option><option>WRO</option><option>OBR</option><option>STEM Racing</option></select></div>
          <div class="gc-field"><label class="gc-label" for="i-resp">Responsável</label><input class="gc-input" id="i-resp" name="i-resp" required placeholder="Nome do mentor(a)"></div>
          <div class="gc-field"><label class="gc-label" for="i-mail">E-mail</label><input class="gc-input" id="i-mail" name="i-mail" type="email" required placeholder="time@escola.br"></div>
          <div class="gc-field" style="grid-column:1/-1"><label class="gc-label" for="i-msg">Conte sobre a equipe</label><textarea class="gc-input" id="i-msg" name="i-msg" rows="4" placeholder="História, número de integrantes, conquistas..."></textarea></div>
        </div>
        <label style="display:flex;gap:10px;align-items:flex-start;margin-top:18px">
          <input type="checkbox" id="i-ok" style="margin-top:3px;accent-color:var(--gc-green)">
          <span class="gc-help">Confirmo que os dados são verdadeiros e aceito o regulamento da temporada.</span>
        </label>
        <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:24px">
          <button class="gc-btn gc-btn--grad gc-btn--lg" type="submit" data-magnetic>Enviar inscrição</button>
          <span class="gc-help" id="i-status">A solicitação entra como pendente para revisão.</span>
        </div>
      </form>

      <div class="gc-stagger" data-reveal style="display:grid;gap:18px">
        <div class="gc-card gc-card--gold" data-tilt>
          <div class="gc-badge gc-badge--gold">Cadastro</div>
          <div class="gc-h4" style="margin-top:12px">O que acontece com o envio</div>
          <ul class="gc-body-sm" style="margin:14px 0 0;padding-left:18px;display:grid;gap:8px">
            <li>Os dados ficam registrados como pendentes.</li>
            <li>A equipe pode ser conferida antes da publicação.</li>
            <li>Após aprovada, aparece no mapa e na busca.</li>
            <li>O cadastro não promete benefícios extras.</li>
          </ul>
        </div>
        <div class="gc-card" data-tilt>
          <div class="gc-h5">Requisitos</div>
          <p class="gc-help" style="margin-top:10px">O requisito para entrar no diretório é participar de pelo menos uma das competições listadas na plataforma.</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">
            <span class="gc-badge gc-badge--green">Participar de uma competição</span>
          </div>
        </div>
        <div class="gc-card gc-card--dark">
          <div class="gc-label" style="color:rgba(255,255,255,.5)">Prazos</div>
          <div style="display:grid;gap:12px;margin-top:14px">
            <div style="display:flex;justify-content:space-between"><span class="gc-body-sm" style="color:rgba(255,255,255,.7)">Inscrições</span><span class="gc-h6" style="color:var(--gc-gold)">até 30/09</span></div>
            <div style="display:flex;justify-content:space-between"><span class="gc-body-sm" style="color:rgba(255,255,255,.7)">Validação</span><span class="gc-h6" style="color:var(--gc-green-300)">out/2026</span></div>
            <div style="display:flex;justify-content:space-between"><span class="gc-body-sm" style="color:rgba(255,255,255,.7)">Temporada</span><span class="gc-h6" style="color:var(--gc-blue-300)">jan/2027</span></div>
          </div>
          <div style="display:flex;gap:24px;margin-top:22px">
            <div><div class="gc-display" style="font-size:34px;color:#fff" data-count="184">0</div><div class="gc-caption">Equipes</div></div>
            <div><div class="gc-display" style="font-size:34px;color:#fff" data-count="27">0</div><div class="gc-caption">Estados</div></div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="gc-ribbon" style="position:absolute;left:0;right:0;bottom:0"></div>
</section>

`;
