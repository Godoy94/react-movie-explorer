# Explorador de Séries e Filmes

Aplicação web em **React + TypeScript** para explorar séries e filmes de TV usando a [API pública do TVMaze](https://www.tvmaze.com/api), que não exige chave. Tem série em destaque, catálogo com rolagem infinita, busca com debounce, filtros por gênero, ordenação, página de detalhes com temporadas, episódios e elenco, e favoritos salvos no `localStorage`. Interface em português (pt-BR) e layout responsivo.

![Página inicial do explorador](docs/screenshot.png)

## Funcionalidades

- **Início com destaque**: banner com a série mais popular do catálogo carregado (nota, ano, status, gêneros e sinopse).
- **Catálogo com rolagem infinita**: usa `useInfiniteQuery` do TanStack Query para buscar as próximas páginas do TVMaze quando o usuário chega ao fim da lista (há também o botão "Carregar mais").
- **Busca com debounce**: a barra de busca atualiza a página de resultados 400 ms depois que o usuário para de digitar; o termo fica na URL (`/busca?q=...`), então dá para compartilhar a busca.
- **Filtros por gênero e ordenação**: chips de gênero gerados a partir dos dados e ordenação por popularidade, melhor avaliação, nome (A-Z), mais recentes e mais antigas. Os filtros ficam na URL.
- **Página de detalhes** (`/serie/:id`): pôster, sinopse sem HTML, nota, período, status, emissora, tipo, idioma, **temporadas e episódios** (abas por temporada com data, duração e nota de cada episódio) e **elenco** (ator e personagem). Tudo vem em uma única requisição com `embed[]`.
- **Favoritos persistidos**: o coração salva/remove séries e a lista fica no `localStorage`, sincronizada entre abas. A página de favoritos também tem filtro por gênero e ordenação.
- **Estados de carregamento e erro**: skeletons enquanto carrega e mensagens de erro com botão "Tentar novamente".
- **Cache**: o TanStack Query guarda as respostas por 1 hora, evitando requisições repetidas.
- **Acessível e responsivo**: grade de pôsteres que se adapta à tela, navegação por teclado, rótulos ARIA e `prefers-reduced-motion`.

## Stack

- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [TanStack Query](https://tanstack.com/query) (data fetching, cache, infinite query)
- [React Router](https://reactrouter.com/) (rotas e restauração de rolagem)
- [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/) (testes com a API mockada)
- [ESLint](https://eslint.org/)
- GitHub Actions (CI)

## Estrutura de pastas

```
src/
├── components/        # Componentes de UI
│   ├── CastList.tsx
│   ├── FavoriteButton.tsx
│   ├── Filters.tsx          # chips de gênero e select de ordenação
│   ├── Hero.tsx
│   ├── Layout.tsx
│   ├── SearchBar.tsx        # busca com debounce
│   ├── SeasonsEpisodes.tsx
│   ├── ShowCard.tsx
│   └── ShowGrid.tsx         # grade, skeletons e estados de erro/vazio
├── pages/             # HomePage, SearchPage, ShowDetailPage, FavoritesPage, NotFoundPage
├── hooks/             # queries (TanStack Query), debounce, localStorage, favoritos, infinite scroll
├── services/          # cliente da API do TVMaze
├── types/             # tipos das respostas do TVMaze
├── utils/             # funções puras: filtros, ordenação, formatação, limpeza de HTML
├── test/              # setup do Vitest, render helper e mocks da API
├── router.tsx         # definição das rotas
└── main.tsx
```

## Como rodar

```bash
npm install
npm run dev        # servidor de desenvolvimento
npm test           # testes (Vitest)
npm run lint       # ESLint
npm run build      # build de produção
npm run preview    # serve o build de produção
```

Não é necessária nenhuma chave de API.

## Detalhes da série

![Página de detalhes com temporadas, episódios e elenco](docs/screenshot-detalhes.png)

## Autor

Desenvolvido por [Gustavo Godoy](https://github.com/Godoy94).
