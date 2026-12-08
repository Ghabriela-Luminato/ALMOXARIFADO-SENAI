# Instruções rápidas para agentes AI — sistema-senaimg

Objetivo: ajudar um agente AI (Copilot) a ser imediatamente produtivo neste repositório React + Vite.

1. Visão geral do projeto
- SPA React (Vite) simples para gestão de almoxarifado.
- Rotas principais: `/` (Login), `/register`, `/home`, `/dashboard`, `/estoque`, `/adicionar` definidas em `src/App.jsx`.
- Estado persistente leve via localStorage: usuários (`userData`, `user`) e produtos (`produtos`).

2. Como executar / loop de desenvolvimento
- Instalar dependências: `npm install`
- Rodar em desenvolvimento: `npm run dev` (usa Vite)
- Build de produção: `npm run build`
- Preview do build: `npm run preview`
- Lint: `npm run lint` (ESLint)

3. Padrões e convenções do código
- Roteamento: `react-router-dom` com `BrowserRouter` em `src/App.jsx`.
- Componentes: arquivos em `src/components/` (ex.: `Sidebar.jsx`) — componentes são funcionais e usam hooks.
- Páginas: `src/pages/*` seguem o padrão de export default de componentes de página.
- Layout: várias páginas compõem `Sidebar` + área de conteúdo (ver `Home.jsx`, `Estoque.jsx`, `Adicionar.jsx`).
- Armazenamento: persistência via `localStorage` — leia/escreva chaves: `userData`, `user`, `produtos`.
  - Login valida `userData` em localStorage; Register grava `userData`.
  - Produtos são armazenados como array em `produtos`; `Adicionar.jsx` empurra novos itens.

4. Restrições e regras de validação encontradas
- RA (campo `usuario`) deve ser exatamente 10 dígitos (regex: `/^\d{10}$/`) em `Login.jsx` e `Register.jsx`.
- Senha tem máximo de 8 caracteres (validação em ambas as páginas).
- Input do RA aceita somente dígitos (onChange remove não-dígitos).

5. Integrações externas e dependências
- Dependências npm visíveis em `package.json`: react, react-dom, react-router-dom, react-icons, vite, plugins do eslint.
- Não há chamadas de rede externas (API) — o app é totalmente local usando `localStorage`.

6. Áreas onde o agente pode contribuir (exemplos concretos)
- Substituir `localStorage` por uma camada de serviço (ex.: `src/services/storage.js`) e atualizar pages para usar essa API.
- Adicionar validação de formulário compartilhada (ex.: `src/utils/validators.js`) para RA/senha.
- Implementar confirmação de deleção/edição de produtos em `Estoque.jsx`.
- Melhorar acessibilidade e semântica nos forms (labels, aria-*).

7. Convenções de estilo e lint
- Projeto já tem ESLint configurado (`eslint.config.js`). Use `npm run lint` para verificar.
- Código usa JSX moderno (React 18+). Mantenha componentes funcionais e hooks.

8. Exemplos de mudanças pequenas e seguras
- Criar `src/services/storage.js` com funções: getUserData, setUserData, getProdutos, setProdutos — atualizar `Login.jsx`, `Register.jsx`, `Estoque.jsx`, `Adicionar.jsx` para usar.
- Padronizar mensagens de alerta usando um util (ex.: `src/utils/alerts.js`) ao invés de `alert()` direto.

9. Onde procurar para entender mais
- Entradas principais: `src/main.jsx`, `src/App.jsx` (rotas), `src/pages/*` (fluxos de UI), `src/components/Sidebar.jsx` (navegação).
- Config: `vite.config.js`, `package.json`, `eslint.config.js`.

10. Notas operacionais para o agente
- Ao propor mudanças que tocam persistência, preserve a chave atual em `localStorage` para migração (ex.: ler `produtos` e escrever `produtos_v2`).
- Tenha cuidado: não há testes automatizados; mantenha alterações pequenas e crie PRs documentando migrações locais.

Se quiser, adapto/encurto o arquivo ou adiciono exemplos de código (ex.: stub de `src/services/storage.js`). Peça para iterarmos nas seções que estiverem vagas ou incompletas.
