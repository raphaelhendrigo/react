# ifsc-react-dashboard

Projeto React + Vite (JavaScript) para o Trabalho Final do módulo "Programação Frontend com React e JavaScript" do IFSC – Campus Canoinhas.

## Como rodar
1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
3. Abra o endereço indicado pelo Vite (geralmente `http://localhost:5173`).

## Páginas
- **Início**: resumo do projeto e chips interativos demonstrando renderização condicional.
- **Projetos**: busca em lista, formulário controlado com validação simples, integração com API pública, estados de loading/erro e exibição de cards.
- **Relatórios**: tabela resumida com dados agregados (reduce/filter) e estatísticas.

## O que demonstra do curso
- Criação de **componentes funcionais** reutilizáveis e uso de **props** (incluindo `children` no `Header`).
- **JSX** com renderização de listas usando `map` e `key`.
- **Estado** com `useState`, **renderização condicional** e `useMemo` para filtragens.
- **Efeito** com `useEffect` via hook customizado `useFetch`, para buscar dados em API REST.
- **Hook customizado** (`useFetch`) para loading, erro e refetch.
- **Integração com API REST** (`services/api.js`): `GET` para listar itens e `POST` simulado para cadastrar.
- **Formulário controlado** com validação de campos obrigatórios.
- **Funções de array**: `map` para listas, `filter` para busca/estado, `reduce` para métricas.
- **Estilos**:
  - `index.css` para CSS global.
  - `App.css` e classes por componente.
  - CSS Module em `styles/StatusBadge.module.css`.

## Estrutura
- `package.json`, `vite.config.js`, `.gitignore`, `index.html`.
- `src/`
  - `main.jsx`, `App.jsx`, `App.css`, `index.css`.
  - `assets/` (coloque imagens como `hero-banner.png`, `logo-ifsc.svg`).
  - `components/`: layout (Header, Footer, Container), UI (SearchBar, List, ProjectCard, StatusBadge, ErrorBanner, EmptyState, StatsStrip).
  - `pages/`: Home, Projects, Reports.
  - `services/`: `api.js` com funções `GET` e `POST`.
  - `hooks/`: `useFetch.js`.
  - `styles/`: `forms.css` e `StatusBadge.module.css`.

## API usada
JSONPlaceholder (`https://jsonplaceholder.typicode.com`) para listar e simular criação de itens.

## Licença
Uso acadêmico para o trabalho do curso. Renomeie o projeto conforme necessidade.
