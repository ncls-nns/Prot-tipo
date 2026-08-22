# Estrutura do projeto

Esta versão foi preparada para funcionar de forma independente do Lovable.

## Organização
- `src/components/`: componentes reutilizáveis da interface.
- `src/components/ui/`: componentes de interface compartilhados.
- `src/lib/site-markup/`: seções e marcação do site separadas por responsabilidade.
- `src/lib/site-motion.ts`: lógica principal de interações e animações.
- `src/lib/site-motion-data.ts`: dados auxiliares usados pelas interações.
- `src/lib/br-states.ts`: dados dos estados brasileiros.
- `src/routes/`: rotas do TanStack Start.
- `public/`: arquivos estáticos.

## Build
- Vite 8
- React 19
- TanStack Start
- Tailwind CSS 4
- Nitro com preset Vercel

## Independência
O projeto não usa mais o pacote `@lovable.dev/vite-tanstack-config` nem arquivos de configuração exclusivos do Lovable.

## Animações
As animações existentes não foram reescritas. Os arquivos de movimento e animação foram preservados para evitar alterações no comportamento visual.
