# XI JIN WATCH ⌚

**Sistema de loja virtual de relógios com integração a uma API REST e banco de dados PostgreSQL.**

A XI JIN WATCH é um projeto desenvolvido com o objetivo de praticar integração entre aplicações, consumo de APIs, operações com banco de dados e desenvolvimento de funcionalidades utilizando JavaScript.

## 🚀 Tecnologias utilizadas

- **C#** — desenvolvimento da API.
- **ASP.NET Core (.NET 10)** — estruturação dos endpoints e regras da aplicação.
- **Dapper** — acesso e execução de consultas no banco de dados.
- **PostgreSQL** — gerenciamento dos dados.
- **Supabase** — hospedagem do banco de dados PostgreSQL.
- **Npgsql** — conexão entre a aplicação .NET e o PostgreSQL.
- **JavaScript** — consumo da API e implementação das funcionalidades da loja.

## ⚙️ Funcionalidades

- Listagem de produtos cadastrados no banco de dados.
- Carregamento dinâmico dos produtos através da API.
- Adição e remoção de produtos do carrinho.
- Controle de quantidade dos produtos.
- Cálculo automático do valor total da compra.
- Finalização de compras.
- Registro dos pedidos no banco de dados.
- Histórico de compras realizadas.
- Exibição dos dados das compras registradas.

## 🔌 Integração com a API

A aplicação utiliza uma API REST desenvolvida em ASP.NET Core para realizar a comunicação entre o sistema e o banco de dados.

**Principais endpoints:**

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/api/Produtos` | Lista os produtos cadastrados. |
| POST | `/api/Compras` | Registra uma nova compra. |
| GET | `/api/Compras` | Consulta as compras realizadas. |

### Consumo da API com JavaScript

O JavaScript utiliza a função `fetch()` para realizar requisições HTTP à API.

Exemplo de consulta dos produtos:

```javascript
const API_URL = "http://localhost:5177/api";

async function carregarProdutos() {
    const resposta = await fetch(`${API_URL}/Produtos`);

    if (!resposta.ok) {
        throw new Error("Erro ao buscar produtos.");
    }

    const produtos = await resposta.json();

    console.log(produtos);
}
```

Também foram utilizados recursos como:

- `async/await`: para trabalhar com operações assíncronas.
- `fetch()`: para consumir os endpoints da API.
- `response.json()`: para converter as respostas da API em objetos JavaScript.
- `try/catch`: para tratamento de erros.
- Manipulação de arrays e objetos para gerenciar os produtos e o carrinho.

## 🗄️ Banco de dados

O projeto utiliza PostgreSQL através do Supabase.

Os dados dos produtos são consultados diretamente no banco, enquanto as compras realizadas são registradas e armazenadas para consultas posteriores.

Na operação de compra, a API consulta os preços dos produtos no banco de dados, registra a compra e seus respectivos itens utilizando uma transação.

Isso ajuda a manter a consistência dos dados caso ocorra algum erro durante o registro.

## 📚 O que foi aprendido

Durante o desenvolvimento deste projeto, foram praticados conceitos importantes de desenvolvimento de sistemas:

**1. Desenvolvimento de API REST**
- Criação de endpoints HTTP.
- Utilização dos métodos GET e POST.
- Organização da comunicação entre aplicação e banco de dados.
- Retorno de dados no formato JSON.

**2. Integração entre sistemas**
- Comunicação entre JavaScript e uma API desenvolvida em C#.
- Envio e recebimento de informações através de requisições HTTP.
- Tratamento de respostas e erros da API.

**3. Banco de dados**
- Integração de uma aplicação .NET com PostgreSQL.
- Utilização do Supabase como serviço de banco de dados.
- Consultas e manipulação de registros.
- Relacionamento entre compras e itens de compra.
- Utilização de transações para garantir consistência.

**4. JavaScript aplicado ao consumo de APIs**
- Operações assíncronas com `async/await`.
- Requisições utilizando `fetch()`.
- Conversão de JSON.
- Manipulação de dados recebidos da API.
- Atualização dinâmica das informações da aplicação.

**5. Organização e desenvolvimento**
- Integração de diferentes tecnologias em um único projeto.
- Separação entre API, banco de dados e aplicação cliente.
- Identificação e correção de erros durante o desenvolvimento.

## ▶️ Como executar o projeto

### 1. Clonar o repositório

```bash
git clone URL_DO_SEU_REPOSITORIO
```

### 2. Acessar a pasta da API

```bash
cd RelogiosStore/RelogiosStoreAPI
```

### 3. Configurar a conexão com o banco

Configure a connection string do PostgreSQL no arquivo `appsettings.json` ou através de variáveis de ambiente.

Não publique senhas, tokens ou credenciais do Supabase no GitHub.

### 4. Executar a API

```bash
dotnet restore
dotnet run
```

A API estará disponível no endereço local configurado pelo projeto.

### 5. Executar a aplicação

Abra o arquivo `frontend/index.html` utilizando um servidor local. Verifique também se a URL configurada em `API_URL`, no JavaScript, corresponde ao endereço em que a API está sendo executada.

## 🎯 Objetivo do projeto

Este projeto faz parte da minha evolução como desenvolvedor de sistemas, com foco em back-end, integração de APIs, banco de dados e desenvolvimento de aplicações conectadas.

A proposta foi colocar em prática conhecimentos de C#, ASP.NET Core, PostgreSQL, Supabase e JavaScript em um projeto funcional.

---

**Desenvolvido por Maycon Vinicios.**