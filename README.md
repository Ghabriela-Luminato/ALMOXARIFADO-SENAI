# Sistema de Controle de Almoxarifado SENAI

## Preview

![Login](./screenshots/login.png)
![Dashboard](./screenshots/dashboard.png)
![Estoque](./screenshots/estoque.png)
![Busca de Itens](./screenshots/busca.png)
![Solicitações](./screenshots/solicitacoes.png)
![Alertas](./screenshots/alertas.png)
![Relatórios](./screenshots/relatorios.png)

Projeto desenvolvido como uma solução de **Sistema de Controle de Almoxarifado para o SENAI**.

A proposta foi criar uma plataforma para facilitar o gerenciamento de materiais, controle de estoque e acompanhamento das movimentações realizadas no almoxarifado, aplicando conceitos de React, organização de componentes e boas práticas de desenvolvimento.

O sistema foi desenvolvido com foco na organização, praticidade e rastreabilidade, permitindo acompanhar as entradas, retiradas, devoluções e solicitações de materiais.

---

## Tecnologias Utilizadas

* React
* Vite
* JavaScript (ES6+)
* CSS3
* React Router DOM
* Recharts
* React Icons
* Supabase
* LocalStorage
* HTML5 QR Code
* EmailJS

---

## Funcionalidades

* 🔐 Sistema de login e cadastro de usuários
* 🪪 Acesso por RA e identificação por código de barras
* 📦 Cadastro e gerenciamento de materiais
* 🔍 Busca de itens por nome e patrimônio
* 📊 Dashboard com indicadores e gráficos
* 📉 Controle de quantidade disponível em estoque
* ⚠️ Alertas automáticos de estoque baixo
* 🛒 Solicitações de compra de materiais
* 📤 Registro de retiradas de materiais
* 📥 Controle de devoluções
* 👤 Identificação dos responsáveis pelas movimentações
* 📍 Organização de materiais por setor e localização
* 📋 Histórico de atividades do sistema
* 📈 Relatórios de movimentações
* 📱 Interface responsiva

---

## Como rodar o projeto

1. Clone o repositório:

```bash
git clone https://github.com/Ghabriela-Luminato/SISTEMA-ALMOXARIFADO-SENAI.git
```

2. Acesse a pasta:

```bash
cd SISTEMA-ALMOXARIFADO-SENAI
```

3. Instale as dependências:

```bash
npm install
```

4. Rode o projeto:

```bash
npm run dev
```

5. Abra no navegador:

```text
http://localhost:5173
```

---

## Estrutura do Projeto

```text
src/
├── assets/          # Imagens e identidade visual
├── components/      # Componentes reutilizáveis
│   ├── Layout.jsx
│   └── Sidebar.jsx
│
├── data/            # Dados dos materiais
│   └── produtos.json
│
├── pages/           # Páginas do sistema
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Home.jsx
│   ├── Dashboard.jsx
│   ├── Estoque.jsx
│   ├── Adicionar.jsx
│   ├── Busca.jsx
│   ├── Retirada.jsx
│   ├── Devolucao.jsx
│   ├── Solicitacao.jsx
│   ├── Alertas.jsx
│   ├── Relatorios.jsx
│   ├── Responsavel.jsx
│   └── Registro.jsx
│
├── App.jsx           # Rotas principais
├── main.jsx          # Inicialização React + Vite
└── index.css         # Estilos globais

public/
└── logo.png          # Logo do sistema

screenshots/          # Capturas de tela do projeto

package.json         # Dependências e scripts
vite.config.js       # Configurações do Vite
```

---

## Considerações Finais

Este projeto teve como objetivo desenvolver uma solução digital para melhorar a organização e o controle de materiais do almoxarifado do SENAI.

Durante o desenvolvimento, foram aplicados conhecimentos em:

* Desenvolvimento de interfaces com React
* Consumo e integração de serviços
* Navegação entre páginas
* Manipulação e armazenamento de dados
* Organização e reutilização de componentes
* Desenvolvimento de dashboards e gráficos
* Controle de estoque e movimentações
* Validação de formulários
* Criação de interfaces responsivas
* Boas práticas de desenvolvimento

O projeto representa a aplicação prática dos conhecimentos adquiridos durante a formação, buscando transformar processos de gerenciamento de materiais em uma solução digital mais organizada e eficiente.

---

## Desenvolvido por

Ghabriela de Oliveira Santos Luminato

E-mail: ghabriela.santosluminato@gmail.com

<img src="https://raw.githubusercontent.com/Ghabriela-Luminato/Dashbaord-Tecnologia-Medica-/main/Logo%20Ghabriela.png" width="200">