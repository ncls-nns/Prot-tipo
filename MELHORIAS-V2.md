# Robótica do Brasil — evolução de arquitetura

## Home
- Mantém hero e animações existentes.
- Apresenta atalhos claros para Competições, Equipes, Mapa e Prêmios.
- O mapa interativo completo agora também aparece na Home.
- A Home continua funcionando como entrada e cada área aprofundada possui rota própria.

## Navegação
- Rotas principais: `/`, `/competicoes`, `/equipes`, `/mapa`, `/premios`, `/sobre`, `/inscricao`.
- Menu mobile foi adicionado sem alterar o sistema de animações.
- Favicon próprio da Robótica do Brasil substitui a referência genérica anterior.
- Idioma do documento definido como `pt-BR`.

## Preservação
- `site-motion.ts` e `site-motion-data.ts` não foram alterados.
- O mapa continua sendo SVG inline e interativo.
- Nenhum código do Lovable é necessário para executar o projeto.

## Validação
- TypeScript: `npx tsc --noEmit` sem erros no ambiente de trabalho.
- O build deve ser validado no Windows/Node 24 do projeto, pois o ambiente de trabalho não possui o binding nativo Linux do Rolldown.
