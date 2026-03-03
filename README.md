# Startup Cardify (React + Cypress Component Testing)

Projeto prático focado em **qualidade de software** em um cenário de startup: a Cardify é uma fintech com a proposta de oferecer uma **carteira digital** para **gerenciamento de cartões de crédito**.

Na plataforma, clientes podem **cadastrar cartões**, **visualizar faturas**, **acompanhar compras**, **pagamentos** e outras rotinas de gestão — tudo em um único lugar. O objetivo aqui é garantir uma base de qualidade sólida em uma aplicação React moderna usando **Cypress Component Testing**.

## O que este projeto demonstra

- Configuração de **Cypress Component Testing** em um projeto React + Vite
- Testes **isolados** de componentes com cenários próximos do uso real
- Uso de localizadores estáveis (atributos **`data-cy`**) pensando em testabilidade
- Mock de backend com **`cy.intercept()`** para testes determinísticos
- Controle de estados do componente via mocking e respostas HTTP
- Validação de **mensagens de erro** e elementos de UI (incluindo CSS quando aplicável)
- Clareza sobre quando usar **component tests** vs **E2E**

## Stack

- React + React Router
- Vite
- TailwindCSS
- Cypress (Component Testing)
- ESLint

## Como rodar o projeto

### Pré-requisitos

- Node.js e npm instalados na máquina
- Editor de código (recomendado: Visual Studio Code)
- Conhecimento básico do Cypress
- Experiência com terminal de comandos
- Git for Windows + Git Bash instalados (ambiente comum no Windows)

### Instalação

```bash
npm install
```

### Aplicação (Vite)

```bash
npm run dev
```

Outros scripts úteis:

- `npm run build`
- `npm run preview`
- `npm run lint`

## Rodando os testes (Cypress)

Este repositório está configurado para **testes de componentes**.

### Abrir a UI do Cypress (Component)

```bash
npx cypress open --component
```

### Executar em modo headless (Component)

```bash
npx cypress run --component
```

## Estratégia de testes (visão rápida)

### Localizadores resilientes

Os testes priorizam seletores como `data-cy` para reduzir flakiness e evitar acoplamento com classes/estrutura visual.

### Mock de API com intercept

Para garantir previsibilidade (e independência do backend), chamadas HTTP são simuladas com `cy.intercept()`.

Exemplo de fluxo: preencher formulário → interceptar `POST` → submeter → `cy.wait()` na alias da rota.

### Reuso com comandos customizados

Para manter testes legíveis e com menos duplicação, ações comuns foram extraídas para comandos Cypress.

## Onde estão as coisas (arquivos-chave)

- Teste de componente (exemplo): [src/pages/AddCard.cy.jsx](src/pages/AddCard.cy.jsx)
- Página testada: [src/pages/AddCard.jsx](src/pages/AddCard.jsx)
- Config do Cypress: [cypress.config.js](cypress.config.js)
- Suporte do Component Testing (mount + CSS global): [cypress/support/component.js](cypress/support/component.js)
- Comandos customizados: [cypress/support/commands.js](cypress/support/commands.js)

## Component Testing vs E2E (como eu trato aqui)

- **Component tests**: rápidos, isolados, ideais para validar regras, estados e UI sem depender do sistema inteiro.
- **E2E**: úteis para validar fluxos completos e integração real (autenticação, roteamento, backend), porém mais lentos e mais suscetíveis a instabilidade.

Neste projeto, a ênfase está em **component tests** para construir uma base de qualidade sustentável e com feedback rápido.
