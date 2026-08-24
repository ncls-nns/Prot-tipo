# RoboHub Brasil — protótipo funcional

Projeto React + TanStack Start + Vite.

## O que esta versão já faz

- Layout responsivo para celular e desktop.
- Modo claro/escuro com preferência salva no navegador.
- Mapa SVG interativo com as 27 siglas renderizadas de forma uniforme.
- Base inicial de equipes FRC, incluindo equipes do RS, Magic Island, Megazord e Robonáticos.
- Página de equipes com busca e filtros.
- Cadastro de equipes com validação e armazenamento local como `pendente`.
- Camada de dados isolada em `src/lib/site-database.ts`, preparada para trocar o armazenamento local por um banco compartilhado sem refazer as telas.
- Links de origem do The Blue Alliance para as equipes importadas.

## Banco de dados desta etapa

Para manter o protótipo funcional sem exigir uma conta externa, a V1 usa `localStorage` como banco local do navegador. Os dados iniciais são semeados automaticamente e os novos cadastros ficam salvos como pendentes no navegador em que foram enviados.

Isso **não é ainda um banco compartilhado entre todos os visitantes**. Na próxima etapa, a mesma camada pode ser ligada a Supabase/Postgres ou outro banco hospedado, mantendo a interface atual.

## Fonte FRC

As equipes FRC iniciais foram conferidas com páginas/eventos do The Blue Alliance. A integração automática com a API do TBA deve usar uma chave de API somente no servidor, nunca no JavaScript público.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
```

## Preview

```bash
npm run preview
```


## Base de equipes

A primeira carga nacional usa dados públicos do The Blue Alliance para equipes FRC brasileiras. Os logos usam os avatares de 2026 do TBA e cada registro mantém `sourceUrl`, `sourceId` e `lastVerifiedAt` para futura sincronização automática.
