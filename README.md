# Automação de QA — Outsera

Projeto de automação de testes desenvolvido como solução para o desafio técnico de QA, contemplando testes de API e testes End-to-End (E2E), com foco em cobertura funcional, organização, reutilização de código e integração contínua.

## 1. Tecnologias utilizadas

- **Node.js 22+**
- **JavaScript (CommonJS)**
- **Playwright Test** — automação e testes de API.
- **Playwright** — automação de navegador.
- **Cucumber / Gherkin** — especificação dos cenários E2E.
- **Ajv + ajv-formats** — validação de schemas JSON.
- **ESLint** — análise estática e padronização do código.
- **Prettier** — formatação de código.
- **Git e GitHub Actions** — versionamento e CI/CD.

## 2. Sistemas utilizados

| Sistema            | Finalidade                                       |
| ------------------ | ------------------------------------------------ |
| Restful Booker API | Testes de API e ciclo de vida de reservas        |
| Sauce Demo         | Testes funcionais de interface e fluxo de compra |

## 3. Pré-requisitos e instalação

- Node.js versão 22 ou superior.
- npm.
- Git.

### Clonar o repositório

```bash
git clone https://github.com/Lequecemel/outsera-qa-automation.git
cd outsera-qa-automation
```

### Instalar dependências

```bash
npm ci
```

### Instalar navegador do Playwright

```bash
npx playwright install chromium
```

### Configuração de ambiente

O projeto utiliza `dotenv` para carregar variáveis de ambiente.

Caso necessário, crie um arquivo `.env` na raiz do projeto, seguindo o modelo disponibilizado em `.env.example`.

## 4. Execução dos testes

### Executar toda a suíte

```bash
npm test
```

O comando executa os testes de API e, em seguida, os testes E2E.

### Testes de API

```bash
npm run test:api
```

### Testes E2E

```bash
npm run test:e2e
```

### Execução com navegador visível

```bash
npm run test:api:headed
npm run test:e2e:headed
```

### Execução seletiva por tags

```bash
npm run test:e2e:smoke
npm run test:e2e:login
npm run test:e2e:checkout
```

### Qualidade e formatação

```bash
npm run lint
npx prettier --check .
```

Para corrigir automaticamente problemas de lint:

```bash
npm run lint:fix
```

Para formatar os arquivos:

```bash
npm run format
```

## 5. Matriz de cobertura

A priorização considera impacto funcional, criticidade do fluxo e riscos de regressão.

### API — Restful Booker

| Cenário                                     | Prioridade | Automatizado |
| ------------------------------------------- | ---------- | ------------ |
| Health check da API                         | Alta       | Sim          |
| GET — Listar reservas                       | Alta       | Sim          |
| GET — Consultar reserva por ID              | Alta       | Sim          |
| POST — Criar reserva                        | Alta       | Sim          |
| PUT — Atualizar reserva completa            | Alta       | Sim          |
| PATCH — Atualizar parcialmente uma reserva  | Alta       | Sim          |
| DELETE — Excluir reserva com autenticação   | Alta       | Sim          |
| GET — Consultar reserva inexistente         | Média      | Sim          |
| POST — Criar reserva sem dados obrigatórios | Média      | Sim          |
| PUT — Atualizar sem autenticação            | Alta       | Sim          |

### E2E — Sauce Demo

| Cenário                                            | Prioridade | Automatizado |
| -------------------------------------------------- | ---------- | ------------ |
| Login com credenciais válidas                      | Alta       | Sim          |
| Login com credenciais inválidas                    | Alta       | Sim          |
| Login com usuário bloqueado                        | Alta       | Sim          |
| Login com campos vazios                            | Média      | Sim          |
| Finalização de compra com sucesso                  | Alta       | Sim          |
| Checkout sem preenchimento dos campos obrigatórios | Alta       | Sim          |

**Total: 16 casos automatizados — 10 de API e 6 E2E.**

## 6. Estratégia e decisões técnicas

### Testes de API

- Utilização do Playwright Test para requisições HTTP.
- Cobertura dos métodos GET, POST, PUT, PATCH e DELETE.
- Validação de status HTTP, conteúdo e comportamento das respostas.
- Validação estrutural de respostas com JSON Schema e Ajv.
- Fixtures para criação e autenticação de reservas.
- Limpeza dos dados criados durante os testes, utilizando teardown com `finally`.

A utilização de fixtures permite centralizar pré-condições e reduzir dependências entre cenários.

### Testes E2E

- Utilização de Cucumber e Gherkin para especificação legível dos cenários.
- Page Object Model (POM) para centralizar seletores e ações da interface.
- Uso de Background para pré-condições compartilhadas.
- Uso de Scenario Outline para cenários com diferentes combinações de dados.
- Tags para execução seletiva dos testes.
- Contextos e páginas isolados por cenário.

O navegador é inicializado uma única vez por execução e encerrado ao final da suíte, reduzindo o custo de inicialização sem compartilhar o estado da sessão entre cenários.

### Evidências e relatórios

- Playwright gera relatórios HTML e JSON para os testes de API.
- Cucumber gera relatórios HTML e JSON para os testes E2E.
- Screenshots são capturados e anexados ao relatório quando um cenário E2E falha.

### Integração contínua — GitHub Actions

O workflow está organizado em jobs independentes:

| Job          | Responsabilidade                                           |
| ------------ | ---------------------------------------------------------- |
| API Tests    | Executar os testes de API                                  |
| E2E Tests    | Executar os testes de interface                            |
| Code Quality | Executar ESLint e verificar Prettier                       |
| Test Summary | Consolidar os resultados e publicar resumo no Pull Request |

Os jobs de API, E2E e qualidade de código executam de forma independente.

Os relatórios são disponibilizados como artefatos do GitHub Actions, com retenção configurada de 14 dias.

O resumo do Pull Request apresenta os resultados das etapas de validação.

## 7. Estrutura do projeto

```text
outsera-qa-automation/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── features/
│   ├── login.feature
│   └── checkout.feature
│
├── pages/
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
│
├── scripts/
│   └── open-cucumber-report.js
│
├── step-definitions/
│   ├── login.steps.js
│   └── checkout.steps.js
│
├── support/
│   ├── hooks.js
│   └── world.js
│
├── tests/
│   └── api/
│       ├── health-check.spec.js
│       ├── bookings.spec.js
│       └── schemas/
│           ├── booking.schema.js
│           └── validate-schema.js
│
├── cucumber.js
├── eslint.config.js
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

Os diretórios de relatórios e resultados são gerados durante a execução dos testes.

## 8. Resultados da execução local

Última validação local:

| Verificação   | Resultado       |
| ------------- | --------------- |
| ESLint        | Aprovado        |
| Prettier      | Aprovado        |
| Testes de API | 10/10 aprovados |
| Cenários E2E  | 6/6 aprovados   |
| Steps E2E     | 23/23 aprovados |

**Resultado geral: todos os testes e verificações locais passaram.**

A execução remota do GitHub Actions foi validada com sucesso no Pull Request. Todos os jobs (API Tests, E2E Tests, Code Quality e Test Summary) finalizaram com sucesso.

## 9. Limitações e melhorias futuras

Com mais tempo disponível, algumas evoluções poderiam ampliar a robustez e a abrangência da solução:

- Ampliar os testes negativos e de borda da API.
- Expandir a validação de contratos e schemas.
- Adicionar cenários de acessibilidade e responsividade.
- Avaliar execução cross-browser.
- Aprimorar evidências e logs para facilitar análise de falhas.
- Expandir métricas de execução, estabilidade e cobertura.
- Avaliar testes de performance e carga.
- Evoluir a estratégia de paralelização conforme o crescimento da suíte.

## 10. Comandos úteis

| Objetivo                 | Comando                     |
| ------------------------ | --------------------------- |
| Executar todos os testes | `npm test`                  |
| Executar API             | `npm run test:api`          |
| Executar E2E             | `npm run test:e2e`          |
| Executar smoke           | `npm run test:e2e:smoke`    |
| Executar login           | `npm run test:e2e:login`    |
| Executar checkout        | `npm run test:e2e:checkout` |
| Validar lint             | `npm run lint`              |
| Validar formatação       | `npx prettier --check .`    |
| Corrigir lint            | `npm run lint:fix`          |
| Formatar arquivos        | `npm run format`            |

## 11. Checklist de entrega

- [x] Repositório Git público.
- [x] Instruções de instalação e execução.
- [x] Testes de API automatizados.
- [x] Testes E2E automatizados.
- [x] Matriz de cobertura e priorização.
- [x] Page Object Model.
- [x] Validação de schemas.
- [x] Fixtures e limpeza de dados.
- [x] Relatórios e evidências.
- [x] Pipeline CI/CD configurado.
- [x] ESLint e Prettier configurados.
- [x] Suíte completa validada localmente.
- [x] Execução final do GitHub Actions validada remotamente.

---

**Projeto desenvolvido como demonstração de estratégia de qualidade, automação de testes, organização de código e integração contínua.**
