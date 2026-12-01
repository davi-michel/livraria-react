# Livraria React — Loja Virtual SPA

Aplicação web Single Page Application (SPA) desenvolvida em React para o Projeto de Recuperação do Módulo 02 (Front-End React). O sistema simula uma livraria virtual completa, incluindo catálogo dinâmico, busca em tempo real, visualização de detalhes, carrinho de compras com estado global, rota protegida e checkout com validação de pagamento.

---

## Como rodar o projeto

### Pré-requisitos
- **Node.js** (versão 18 ou superior)
- **npm** (gerenciador de pacotes)

### Passo a passo para execução
1. Clone o repositório e acesse a pasta do projeto:
   ```bash
   git clone https://github.com
   cd livraria-react
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Em um terminal, inicie a API simulada (`json-server` na porta `3001`):
   ```bash
   npm run api
   ```

4. Em um segundo terminal, inicie a aplicação React (`Vite`):
   ```bash
   npm run dev
   ```

5. Acesse no navegador o endereço exibido no terminal (geralmente `http://localhost:5173`).

### Como rodar os testes automatizados
Para executar a suíte de testes unitários das regras de negócio com Vitest:
```bash
npm test
```

---

## Funcionalidades implementadas

- **Catálogo de Livros (`/livros`):** Listagem responsiva consumindo a API REST simulada, exibindo capa, título, autor, categoria, preço formatado em Real (BRL) e selo de "Esgotado" para itens sem estoque.
- **Busca Controlada:** Filtro instantâneo por título ou autor (insensível a maiúsculas/minúsculas), com botão para limpar a busca e mensagem amigável quando nenhum livro é encontrado.
- **Detalhes do Livro (`/livros/:id`):** Página dedicada com informações completas, sinopse, estoque disponível e tratamento para IDs inexistentes.
- **Carrinho de Compras (`/carrinho`):** Gerenciamento de estado global via Context API, permitindo adicionar itens (bloqueando acima do estoque disponível), alterar quantidades, remover itens e acompanhar o total acumulado e o contador no cabeçalho.
- **Checkout e Pagamento (`/pagamento`):** Rota protegida (redireciona para `/carrinho` se estiver vazio) com formulário validado via React Hook Form + Zod, estado de carregamento e simulação de aprovação (`/sucesso`) ou reprovação por fraude (`/falha` quando todos os dígitos do cartão são iguais).
- **Página 404 (`*`):** Tratamento para rotas inválidas com retorno seguro ao catálogo.

---

## Estrutura de pastas (Atomic Design)

```text
livraria-react/
├── db.json                        # Banco de dados simulado (json-server)
├── package.json                   # Dependências e scripts (dev, api, test, build)
├── vite.config.js                 # Configuração do Vite e do ambiente Vitest
└── src/
    ├── components/
    │   ├── molecules/
    │   │   └── LivroCard.jsx      # Card individual do livro no catálogo
    │   ├── organisms/
    │   │   └── Header.jsx         # Cabeçalho com navegação e contador do carrinho
    │   └── templates/
    │       └── Layout.jsx         # Estrutura base com Header, Outlet e Footer
    ├── contexts/
    │   └── CarrinhoContext.jsx    # Estado global e regras de manipulação do carrinho
    ├── hooks/
    │   └── useCarrinho.js         # Hook customizado para consumo do CarrinhoContext
    ├── pages/
    │   ├── Livros.jsx             # Página principal do catálogo e busca
    │   ├── DetalheLivro.jsx       # Página de detalhes de um livro específico
    │   ├── Carrinho.jsx           # Página de revisão e ajuste do carrinho
    │   ├── Pagamento.jsx          # Página de checkout com validação Zod
    │   ├── Sucesso.jsx            # Tela de confirmação de pedido aprovado
    │   ├── Falha.jsx              # Tela de alerta de tentativa de golpe
    │   └── NaoEncontrada.jsx      # Página 404 para rotas inexistentes
    ├── routes/
    │   └── RotaPrivada.jsx        # Proteção de acesso à rota /pagamento
    ├── services/
    │   └── api.js                 # Camada de comunicação HTTP com json-server
    ├── styles/
    │   └── global.css             # Estilos globais e grid responsivo mobile-first
    ├── utils/
    │   ├── __tests__/
    │   │   └── regrasNegocio.test.js # Testes unitários (Vitest)
    │   ├── busca.js               # Função pura de filtragem do catálogo
    │   ├── carrinho.js            # Funções puras de cálculo de totais
    │   ├── moeda.js               # Formatação monetária em BRL
    │   └── pagamento.js           # Regra de detecção de dígitos repetidos
    ├── App.jsx                    # Configuração central de rotas (React Router)
    └── main.jsx                   # Ponto de entrada da aplicação
```

---

## Tecnologias utilizadas

- **React 18 & Vite:** Base da interface e bundler de desenvolvimento.
- **React Router DOM:** Roteamento SPA, rotas dinâmicas e proteção de rotas.
- **Context API & Hooks (`useState`, `useEffect`, `useMemo`, `useCallback`):** Gerenciamento de estado global e otimização de performance.
- **React Hook Form & Zod:** Controle de formulário e validação declarativa de esquema.
- **JSON Server:** Simulação de API RESTful local.
- **Vitest & Testing Library:** Testes automatizados das regras de negócio.
- **PropTypes:** Validação de tipagem de propriedades nos componentes.

---

## Vídeo de demonstração

- **Link do vídeo:** [Insira aqui o link do vídeo no YouTube (Não listado) ou Google Drive]
