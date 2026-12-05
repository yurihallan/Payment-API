# Payment API

## 1. Sobre o projeto

A **Payment API** é uma API REST desenvolvida como parte de um desafio técnico back-end da Juntos se Faz.

O objetivo do projeto é disponibilizar endpoints para criação e consulta de pagamentos, permitindo integrar uma aplicação a um gateway de pagamento externo.

A aplicação foi desenvolvida com foco em organização, separação de responsabilidades, persistência de dados e integração com serviços externos.

### Funcionalidades

- Criação de pagamentos.
- Consulta de pagamentos por identificador.
- Integração com gateway de pagamento em ambiente Sandbox/Staging.
- Persistência do histórico de pagamentos em PostgreSQL.
- Documentação interativa da API utilizando Swagger.
- Validação de dados de entrada utilizando schemas com Zod.
- Tratamento de dados inválidos e respostas de erro apropriadas.

## 2. Tecnologias utilizadas

As principais tecnologias utilizadas no desenvolvimento foram:

| Tecnologia        | Finalidade                                       |
| ----------------- | ------------------------------------------------ |
| Node.js           | Ambiente de execução                             |
| TypeScript        | Tipagem estática e desenvolvimento               |
| Express           | Framework para construção da API REST            |
| PostgreSQL        | Banco de dados relacional                        |
| Docker Compose    | Gerenciamento do ambiente do banco de dados      |
| Swagger / OpenAPI | Documentação e testes da API                     |
| Vitest            | framework para testes unitários e de integração. |
| Git               | Controle de versão                               |
| Zod               | Validação de dados e schemas das requisições     |

## 3. Arquitetura do projeto

O projeto utiliza uma arquitetura em camadas, buscando manter as responsabilidades separadas e facilitar a manutenção e evolução da aplicação.

A estrutura contempla:

- **Routes:** definição dos endpoints e direcionamento das requisições.
- **Controllers:** recebimento das requisições HTTP e envio das respostas.
- **Services:** implementação das regras de negócio e orquestração do fluxo de pagamentos.
- **Repositories:** comunicação com o banco de dados e operações de persistência.
- **Config:** centralização das configurações da aplicação, banco de dados e Swagger.

A integração com o gateway de pagamento é mantida isolada da lógica principal da aplicação, facilitando futuras alterações ou substituições do provedor.

## 4. Pré-requisitos

Para executar o projeto localmente, é necessário possuir:

- Node.js
- npm
- Docker
- Docker Compose
- Git

## 5. Instalação e execução local

### 5.1. Clonar o repositório

```bash
git clone <URL_DO_REPOSITORIO>
```

Acesse a pasta do projeto:

```bash
cd payment-api
```

### 5.2. Instalar as dependências

```bash
npm install
```

### 5.3. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto, utilizando como referência o arquivo `.env.example`.

```bash
cp .env.example .env
```

No Windows PowerShell, também é possível utilizar:

```powershell
Copy-Item .env.example .env
```

Preencha as variáveis necessárias conforme o ambiente local.

### 5.4. Configurar o banco de dados

O projeto utiliza PostgreSQL como banco de dados relacional.

O Docker Compose é utilizado para facilitar a inicialização do ambiente de banco de dados.

Para iniciar os serviços:

```bash
docker compose up -d
```

Certifique-se de que o PostgreSQL esteja disponível e que as configurações de conexão estejam corretas no arquivo `.env`.

### 5.5. Executar a aplicação

```bash
npm run dev
```

Por padrão, a API utiliza a porta 3000.

Após a inicialização, o serviço poderá ser acessado em:

http://localhost:3000

### 6 Executando os testes

Executar os testes em modo interativo:

```bash
npm test

```

Executar todos os testes uma única vez:

```bash
npm run test:run

```

Banco de dados de testes

Os testes de integração utilizam um banco PostgreSQL separado do ambiente de desenvolvimento.

DATABASE_URL_TEST=postgresql://usuario:senha@localhost:5432/payment_api_test

O banco de testes deve possuir a estrutura definida em src/database/schema.sql.

## 7. Variáveis de ambiente

O projeto utiliza variáveis de ambiente para centralizar configurações e evitar a exposição de informações sensíveis no código-fonte.

O arquivo `.env.example` deve conter apenas os nomes das variáveis e valores ilustrativos, sem credenciais reais.

Exemplo de estrutura:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_DATABASE=payment_api

PAYMENT_GATEWAY_URL=<URL_DO_SANDBOX>
PAYMENT_GATEWAY_API_KEY=<SUA_CHAVE_DE_TESTE>
```

**Descrição das variáveis:**

| Variável                | Descrição                        |
| ----------------------- | -------------------------------- |
| PORT                    | Porta utilizada pela aplicação   |
| DB_HOST                 | Endereço do servidor PostgreSQL  |
| DB_PORT                 | Porta de conexão do PostgreSQL   |
| DB_USER                 | Usuário do banco de dados        |
| DB_PASSWORD             | Senha do banco de dados          |
| DB_DATABASE             | Nome do banco de dados           |
| PAYMENT_GATEWAY_URL     | Endereço do gateway de pagamento |
| PAYMENT_GATEWAY_API_KEY | Credencial de acesso ao gateway  |

As variáveis acima são um modelo de documentação e devem ser ajustadas aos nomes efetivamente utilizados no projeto.

**Importante:** o arquivo `.env` não deve ser versionado no Git. Apenas o `.env.example` deve ser disponibilizado no repositório.

## 8. Integração com gateway de pagamento

### Gateway escolhido

O projeto utiliza o ambiente **Sandbox/Staging da Juntos se Faz** para integração com o serviço de pagamentos.

Esse ambiente permite simular operações de pagamento sem utilizar transações financeiras reais.

### Fluxo de pagamento

O fluxo geral de criação de pagamentos funciona da seguinte maneira:

1. O cliente realiza uma requisição HTTP `POST` para `/api/payments`.
2. A API recebe os dados e realiza as validações necessárias.
3. O Controller encaminha a operação para a camada de Service.
4. O Service aplica as regras de negócio e solicita o processamento ao gateway de pagamento.
5. A integração retorna o resultado da operação.
6. A aplicação utiliza o PostgreSQL para armazenar o histórico do pagamento.
7. A API retorna a resposta ao cliente.

O ambiente Sandbox/Staging simula as operações do gateway, enquanto o PostgreSQL é responsável pela persistência do histórico de pagamentos da aplicação.

## 9. Documentação da API — Swagger

A documentação da API é disponibilizada por meio do Swagger UI, seguindo a especificação OpenAPI 3.0.

Após iniciar a aplicação, acesse:

**http://localhost:3000/api-docs**

Por meio da interface Swagger é possível:

- Consultar os endpoints disponíveis.
- Visualizar os parâmetros e estruturas das requisições.
- Consultar os formatos das respostas.
- Executar requisições HTTP diretamente pela interface.
- Testar os endpoints utilizando o ambiente local.

### Endpoints disponíveis

| Método | Endpoint             | Descrição                                |
| ------ | -------------------- | ---------------------------------------- |
| GET    | `/health`            | Verifica a disponibilidade da API        |
| POST   | `/api/payments`      | Cria um novo pagamento                   |
| GET    | `/api/payments/{id}` | Consulta um pagamento pelo identificador |

### Como testar

1. Inicie a aplicação localmente.
2. Acesse o Swagger UI.
3. Selecione o endpoint desejado.
4. Clique em **Try it out**.
5. Informe os parâmetros ou dados necessários.
6. Clique em **Execute**.
7. Verifique o código HTTP e o conteúdo da resposta.

## 10. Testes automatizados

O Jest foi selecionado como framework para execução de testes automatizados.

Os testes devem validar o comportamento das funcionalidades da aplicação, incluindo regras de negócio e operações relacionadas aos pagamentos.

Para executar os testes, utilize:

```bash
npm test
```

> Os comandos e a cobertura dos testes devem corresponder aos testes efetivamente implementados e configurados no projeto.

## 11. Utilização de inteligência artificial

Durante o desenvolvimento do projeto, ferramentas de inteligência artificial foram utilizadas como apoio ao processo de desenvolvimento.

A utilização teve como objetivo auxiliar em atividades como:

- Esclarecimento de dúvidas técnicas sobre Node.js, TypeScript e Express.
- Apoio na organização da arquitetura e separação de responsabilidades.
- Análise e identificação de possíveis problemas no código.
- Apoio na interpretação de erros e documentação técnica.
- Auxílio na elaboração da documentação da API.

As sugestões geradas por inteligência artificial foram utilizadas como suporte, sendo necessário analisar, validar e adaptar as soluções ao contexto e aos requisitos do projeto.

A implementação, as decisões técnicas e a validação do funcionamento da aplicação são responsabilidades do desenvolvedor.
