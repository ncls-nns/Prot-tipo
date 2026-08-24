# Estrutura atual — RoboHub Brasil

## Dados

- `src/lib/site-database.ts` — camada de dados e seed inicial de equipes.
- `src/lib/site-motion-data.ts` — cores por região e adaptação dos dados das equipes para o mapa.
- `src/lib/br-states.ts` — estados e metadados do mapa.

## Experiência

- `src/lib/site-motion.ts` — animações, mapa, tema, filtros e formulário.
- `src/lib/site-markup-parts/nav.ts` — navegação e botão de tema.
- `src/gc-design-system.css` — design system, modo escuro e responsividade.

## Rotas principais

- `/` — Home.
- `/mapa` — mapa interativo.
- `/equipes` — busca e filtros de equipes.
- `/inscricao` — cadastro de equipe.
- `/competicoes` — competições.
- `/premios` — prêmios.
- `/sobre` — projeto.

## Próxima evolução de dados

A camada `site-database.ts` foi criada como uma fronteira entre a interface e o armazenamento. Isso permite trocar o `localStorage` por um banco compartilhado e adicionar sincronização com APIs oficiais sem reescrever o mapa, a busca ou o formulário.
