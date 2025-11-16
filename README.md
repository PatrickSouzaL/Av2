# AV2 – Aplicação Web e Mobile com Consumo de API e Rotas

Este projeto foi desenvolvido como parte da AV2 e consiste em duas aplicações independentes, uma Web e outra Mobile, com foco em:

* Consumo de API real
* Navegação entre páginas/telas
* Organização de projeto
* Testes automatizados (parte Web)
* Deploy da aplicação Web

A API utilizada é a seguinte:

```
https://proweb.leoproti.com.br/alunos
```

---

# Estrutura do Repositório

```
av2/
├── web/        Aplicação Web (React + Vite)
└── mobile/     Aplicação Mobile (React Native + Expo)
```

Cada parte possui seu próprio `package.json` e comandos independentes.

---

# Parte 1 – Aplicação Web (React + Vite)

## Objetivo

Criar uma aplicação Web com listagem e detalhes de alunos, rotas dinâmicas e integração com a API utilizando Axios.

Também foram implementados testes automatizados com Vitest + React Testing Library.

---

## Tecnologias utilizadas

* React
* Vite
* React Router DOM
* Axios
* React Bootstrap
* Vitest
* React Testing Library

---

## Funcionalidades

### 1. Listagem de alunos

A página inicial consome a API:

```
GET https://proweb.leoproti.com.br/alunos
```

E exibe os alunos em uma tabela usando React Bootstrap.

### 2. Detalhes de um aluno

Ao clicar em "Ver detalhes", o usuário é direcionado para:

```
/alunos/:id
```

A aplicação busca o aluno específico em:

```
GET https://proweb.leoproti.com.br/alunos/{id}
```

---

## Rotas da aplicação Web

| Rota          | Descrição                       |
| ------------- | ------------------------------- |
| `/`           | Lista de alunos                 |
| `/alunos/:id` | Detalhes de um aluno específico |

---

## Estrutura do projeto Web

```
web/
├── src/
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── StudentDetails.jsx
│   ├── test/
│   │   └── setupTests.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
└── package.json
```

---

## Como executar o projeto Web

```
cd web
npm install
npm run dev
```

A aplicação ficará disponível em:

```
http://localhost:5173/
```

---

## Testes (Vitest)

Os testes foram implementados utilizando:

* Vitest
* @testing-library/react
* @testing-library/jest-dom

### Rodar os testes:

```
cd web
npm run test
```

### Estrutura dos testes

```
web/src/test/
  └── setupTests.js
web/src/pages/Home.test.jsx
```

---

## Deploy na Vercel

A aplicação Web foi publicada na Vercel.

1. Repositório enviado ao GitHub
2. Importado na Vercel
3. Root Directory configurado como `web/`
4. Build automático com:

   * Install: `npm install`
   * Build: `npm run build`
   * Output: `dist`

---

# Parte 2 – Aplicação Mobile (React Native + Expo)

## Objetivo

Criar uma aplicação mobile consumindo a mesma API `/alunos`, com duas telas:

* Tela de listagem (Home)
* Tela de detalhes (Details)

A navegação é feita com React Navigation (Stack Navigator).

---

## Tecnologias utilizadas

* React Native
* Expo
* Axios
* React Navigation (native-stack)

---

## Funcionalidades

### Home

* Consome a API `/alunos`
* Lista os alunos
* Ao tocar em um item, navega para a tela de detalhes

### Details

* Recebe o `id` via `route.params`
* Busca os dados do aluno em tempo real
* Exibe nome, ID e outros campos disponíveis

---

## Estrutura do projeto Mobile

```
mobile/
├── App.js
├── babel.config.js
├── app.json
├── package.json
└── src/
    ├── navigation/
    │   └── index.js
    └── screens/
        ├── Home.js
        └── Details.js
```

---

## Como executar o Mobile

```
cd mobile
npm install
npx expo start
```

Abrir com:

* Expo Go (QR Code)
* Emulador Android
* Emulador iOS (macOS)

---

# Conceitos trabalhados na AV2

* Consumo de API real com Axios
* Rotas Web com React Router
* Rotas Mobile com React Navigation
* Organização de projetos em pastas separadas
* Testes automatizados com Vitest
* Deploy Web na Vercel
* Estruturação de componentes (Web + Mobile)
* Manipulação de parâmetros de rotas e telas

