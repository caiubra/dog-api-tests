# 🐶 Dog API — Automated Test Suite

Projeto de testes automatizados para a Dog CEO API, desenvolvido como parte de um teste técnico de QA.

---

## 🧰 Tecnologias Utilizadas

| Tecnologia       | Versão | Finalidade                     |
|----------------|--------|-------------------------------|
| Node.js        | 18+    | Runtime                       |
| Playwright     | ^1.44  | Framework de testes de API    |
| GitHub Actions | —      | Pipeline de CI/CD             |

---

## 📁 Estrutura do Projeto

dog-api-tests/
├── tests/
│   └── breeds.spec.js        # Casos de teste
├── services/
│   └── dogApi.js             # Camada de acesso à API
├── fixtures/
│   └── testData.js           # Dados de teste
├── .github/
│   └── workflows/
│       └── tests.yml         # Pipeline CI/CD
├── playwright.config.js      # Configurações globais
├── package.json
└── README.md

---

## ⚙️ Configuração e Instalação

Pré-requisitos:
- Node.js 18 ou superior  
- npm (já incluso no Node)

Instalação:

git clone <url-do-repositorio>
cd dog-api-tests

npm install
npx playwright install --with-deps chromium

---

## ▶️ Executando os Testes

npx playwright test

Outras opções:

# Saída detalhada
npx playwright test --reporter=list

# Abrir relatório HTML
npx playwright show-report

---

## 📊 Relatório de Resultados

O Playwright gera automaticamente um relatório HTML em:

playwright-report/

O relatório inclui:
- Status dos testes (pass/fail)
- Detalhes de erro
- Tempo de execução
- Histórico de retries

---

## 🧪 Cobertura de Testes

GET /breeds/list/all
- Retorno HTTP 200  
- status = success  
- message como objeto não vazio  
- Presença de raças conhecidas  
- Estrutura correta de sub-raças  
- Validação específica (ex: bulldog)

GET /breed/{breed}/images
- Retorno HTTP 200 para raças válidas  
- status = success  
- Lista de imagens não vazia  
- URLs válidas  
- Imagens correspondem à raça  
- Suporte a sub-raças  
- Cenários negativos (404)

GET /breeds/image/random
- Retorno HTTP 200  
- status = success  
- URL válida  
- Verificação de aleatoriedade  

---

## 🧠 Estratégia de Testes

A cobertura foi organizada em três níveis:

- Contrato HTTP  
Validação de status code (200)

- Estrutura da resposta  
Validação de { message, status }

- Regras de negócio  
Validação de URLs, listas e dados relevantes

Também foram incluídos testes negativos para garantir comportamento correto em erros.

Uso de dados parametrizados para evitar duplicação e facilitar manutenção.

---

## 🔁 Pipeline CI/CD

- Execução automática em push e PR  
- Execução manual  
- Upload do relatório como artefato  

---

## 🧠 Decisões Técnicas

- Camada de serviço  
- Fixtures para dados  
- BaseURL configurada  
- Retry configurado  
- Execução paralela  

---

## 📌 Considerações sobre a stack

Playwright foi escolhido pela simplicidade, rapidez de setup e facilidade de execução, mantendo boa cobertura de testes de API.

---

## 📬 Contato

Em caso de dúvidas, fico à disposição.
