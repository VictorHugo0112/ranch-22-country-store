# Ranch 22 Country Store — Projeto Integrador

Site e-commerce de moda country e acessórios desenvolvido com **Backend em Python (Flask REST API)**, **Frontend em React + Vite** e armazenamento de dados em **arquivos TXT** (`produtos.txt` e `usuarios.txt` na raiz do projeto).

---

## 🛠️ Tecnologias Utilizadas

* **Backend (API REST):** Python 3.x + Flask + Flask-CORS
* **Banco de Dados:** Arquivos TXT JSON (`produtos.txt` e `usuarios.txt` com hash SHA-256)
* **Frontend (SPA):** React 19 + Vite + React Router DOM + React Icons
* **Estilização:** CSS3 puro e responsivo

---

## 🚀 Como Executar o Projeto

### 1. Iniciar o Backend (Flask API)

```powershell
pip install -r backEnd/requirements.txt
python app.py
```

O servidor da API ficará disponível em: 👉 **http://127.0.0.1:5000**

### 2. Iniciar o Frontend (React + Vite)

Em outro terminal:

```powershell
cd frontEnd
npm install
npm run dev
```

Em seguida, abra o navegador e acesse a URL exibida pelo Vite (geralmente **http://localhost:5173**).

> Caso gere o build de produção (`npm run build` dentro de `frontEnd/`), o próprio Flask (`app.py`) também serve os arquivos gerados em `frontEnd/dist/` na porta `5000`.

---

## 📁 Estrutura de Pastas e Arquivos

```text
Projeto integrador 17.11/
├── app.py                      # API REST Flask principal e servidor de estáticos
├── produtos.txt                # Banco de dados TXT do catálogo de produtos
├── usuarios.txt                # Banco de dados TXT dos usuários e autenticação
├── backEnd/
│   ├── app.py                  # Atalho que importa e executa o app Flask da raiz
│   └── requirements.txt        # Dependências Python (Flask, Flask-CORS)
└── frontEnd/
    ├── public/static/img/      # Imagens públicas servidas para caminhos /static/img/...
    ├── src/
    │   ├── components/         # MenuFixo, Nav, Carrossel, CardProduto, Footer
    │   ├── context/            # CarrinhoContext e hook useCarrinho
    │   ├── data/               # Catálogo fallback local (produtos.js)
    │   ├── pages/              # Inicio, Masculino, Feminino, Botas, Chapeus, Pesquisa, Login, Perfil, Carrinho, CadastrarProduto, etc.
    │   └── utils/              # Utilitários (moeda.js)
    └── package.json            # Dependências e scripts do frontend
```

---

## 🔌 Principais Endpoints da API

* `GET /api/status` — Status da API e totais de produtos e usuários
* `GET /api/produtos` — Lista produtos (aceita `?categoria=...` e `?q=...`)
* `POST /api/produtos` — Cadastra um novo produto em `produtos.txt`
* `POST /api/login` — Autentica usuário contra `usuarios.txt`
* `POST /api/cadastro` — Registra novo usuário em `usuarios.txt`

---



## Front-end na Vercel

Importe o repositório, selecione a pasta `frontEnd` e o preset Vite. Configure `VITE_API_URL` com a URL HTTPS do backend Flask. O backend usa arquivos TXT e precisa de hospedagem com armazenamento persistente.
