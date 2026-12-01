import os
import json
import hashlib
from datetime import datetime
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from flask import g, abort
from itsdangerous import URLSafeTimedSerializer, BadSignature
from werkzeug.security import generate_password_hash, check_password_hash
from hmac import compare_digest

DATABASE_URL = os.getenv('DATABASE_URL') or os.getenv('POSTGRES_URL')
CLOUD = bool(os.getenv('VERCEL') or DATABASE_URL)

# Caminhos principais do projeto
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FRONTEND_DIST = os.path.join(BASE_DIR, 'frontEnd', 'dist')
PRODUTOS_IMG_DIR = os.path.join(BASE_DIR, 'frontEnd', 'public', 'static', 'img', 'produtos')

app = Flask(
    __name__,
    static_folder=FRONTEND_DIST if os.path.isdir(FRONTEND_DIST) else None,
    static_url_path=''
)

app.secret_key = os.environ.get('FLASK_SECRET_KEY') or DATABASE_URL or os.urandom(32)
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Arquivos TXT que funcionam como banco de dados
ARQUIVO_PRODUTOS = os.path.join(BASE_DIR, 'produtos.txt')
ARQUIVO_USUARIOS = os.path.join(BASE_DIR, 'usuarios.txt')


def hash_senha(senha):
    """Transforma a senha em um código SHA-256 para não salvar em texto puro."""
    texto = senha.strip().encode('utf-8')
    return hashlib.sha256(texto).hexdigest()


# ================= LEITURA E GRAVAÇÃO NOS ARQUIVOS TXT =================

def ler_arquivo_json(caminho):
    """Lê uma lista de dados de um arquivo TXT no formato JSON."""
    if CLOUD:
        if not DATABASE_URL:
            if request.method != 'GET':
                abort(503, description='Configure DATABASE_URL para salvar dados.')
            if os.path.basename(caminho) == 'produtos.txt':
                with open(os.path.join(os.path.dirname(__file__), 'produtos.txt'), encoding='utf-8') as arquivo:
                    return json.load(arquivo)
            return []
        import psycopg
        if 'db' not in g:
            g.db = psycopg.connect(DATABASE_URL, connect_timeout=8)
        chave = os.path.basename(caminho)
        escrita = request.method in {'POST', 'PUT', 'DELETE'}
        consulta = 'SELECT dados FROM ranch_documentos WHERE chave = %s'
        if escrita:
            consulta += ' FOR UPDATE'
        # Inicializa as tabelas apenas na primeira chamada do deployment.
        if not g.db.execute("SELECT to_regclass('ranch_documentos')").fetchone()[0]:
            g.db.execute('SELECT pg_advisory_xact_lock(7220112)')
            g.db.execute('CREATE TABLE IF NOT EXISTS ranch_documentos (chave text PRIMARY KEY, dados jsonb NOT NULL)')
        registro = g.db.execute(consulta, (chave,)).fetchone()
        if registro is None:
            inicial = []
            if chave == 'produtos.txt':
                with open(os.path.join(os.path.dirname(__file__), chave), encoding='utf-8') as arquivo:
                    inicial = json.load(arquivo)
            if chave == 'usuarios.txt' and os.getenv('USER_SEED_JSON'):
                inicial = json.loads(os.environ['USER_SEED_JSON'])
            g.db.execute('INSERT INTO ranch_documentos VALUES (%s, %s::jsonb) ON CONFLICT DO NOTHING',
                         (chave, json.dumps(inicial)))
            registro = g.db.execute(consulta, (chave,)).fetchone()
        if chave == 'usuarios.txt' and not registro[0] and os.getenv('USER_SEED_JSON'):
            inicial = json.loads(os.environ['USER_SEED_JSON'])
            g.db.execute('UPDATE ranch_documentos SET dados = %s::jsonb WHERE chave = %s',
                         (json.dumps(inicial), chave))
            return inicial
        return registro[0]
    if not os.path.exists(caminho):
        with open(caminho, 'w', encoding='utf-8') as f:
            json.dump([], f, ensure_ascii=False, indent=2)
        return []

    try:
        with open(caminho, 'r', encoding='utf-8') as f:
            conteudo = f.read().strip()
            if not conteudo:
                return []
            return json.loads(conteudo)
    except (json.JSONDecodeError, FileNotFoundError):
        return []


def salvar_arquivo_json(caminho, dados):
    """Persiste a coleção na mesma transação usada para leitura."""
    if CLOUD:
        g.db.execute('UPDATE ranch_documentos SET dados = %s::jsonb WHERE chave = %s',
                     (json.dumps(dados), os.path.basename(caminho)))
        return
    with open(caminho, 'w', encoding='utf-8') as f:
        json.dump(dados, f, ensure_ascii=False, indent=2)


def ler_produtos():
    return ler_arquivo_json(ARQUIVO_PRODUTOS)


def salvar_produtos(produtos):
    salvar_arquivo_json(ARQUIVO_PRODUTOS, produtos)


def ler_usuarios():
    return ler_arquivo_json(ARQUIVO_USUARIOS)


def salvar_usuarios(usuarios):
    salvar_arquivo_json(ARQUIVO_USUARIOS, usuarios)


def gerar_proximo_id(lista):
    """Encontra o maior ID da lista e soma 1."""
    maior_id = 0
    for item in lista:
        item_id = item.get('id', 0)
        if isinstance(item_id, int) and item_id > maior_id:
            maior_id = item_id
    return maior_id + 1


@app.after_request
def confirmar_transacao(resposta):
    if 'db' in g and resposta.status_code < 400:
        g.db.commit()
    return resposta

@app.teardown_request
def fechar_transacao(erro):
    if 'db' in g:
        g.db.close()

@app.before_request
def proteger_catalogo():
    if CLOUD and request.path.startswith('/api/produtos') and request.method in {'POST', 'PUT', 'DELETE'}:
        token = request.headers.get('Authorization', '').removeprefix('Bearer ')
        try:
            if URLSafeTimedSerializer(app.secret_key, salt='catalogo').loads(token, max_age=28800) == 'admin':
                return
        except BadSignature:
            pass
        return jsonify({'erro': 'Entre novamente com a conta administrativa.'}), 403


# ================= ROTAS DE IMAGENS E PÁGINA INICIAL =================

@app.route('/static/img/produtos/<path:filename>')
def servir_imagem_produto(filename):
    """Entrega as imagens dos produtos quando o caminho começa com /static/img/produtos/."""
    caminho_imagem = os.path.join(PRODUTOS_IMG_DIR, filename)
    if os.path.isfile(caminho_imagem):
        return send_from_directory(PRODUTOS_IMG_DIR, filename)
    return jsonify({'erro': 'Imagem não encontrada.'}), 404


@app.route('/')
def index():
    """Entrega o site React compilado (se existir) ou mostra o status da API."""
    index_dist = os.path.join(FRONTEND_DIST, 'index.html')
    if os.path.isfile(index_dist):
        return send_from_directory(FRONTEND_DIST, 'index.html')

    return jsonify({
        'status': 'online',
        'sistema': 'Ranch 22 Country Store — API REST Flask',
        'frontend_dev': 'http://localhost:5173'
    }), 200


# ================= ENDPOINTS DA API (JSON) =================

def categorias_produto(produto):
    valores = produto.get('categorias', [produto.get('categoria', '')])
    if not isinstance(valores, list) or not all(isinstance(v, str) for v in valores):
        return []
    return list(dict.fromkeys(v.strip().lower() for v in valores if v.strip()))


@app.route('/api/status', methods=['GET'])
def api_status():
    return jsonify({
        'status': 'online',
        'sistema': 'Ranch 22 Flask REST API',
        'total_produtos': len(ler_produtos()),
        'total_usuarios': len(ler_usuarios())
    }), 200


@app.route('/api/produtos', methods=['GET'])
def api_produtos():
    produtos = ler_produtos()
    categoria = request.args.get('categoria', '').strip().lower()
    termo = request.args.get('q', '').strip().lower()

    # Filtra por categoria (se foi informada)
    if categoria and categoria not in ['todos', 'todas']:
        produtos = [p for p in produtos if categoria in categorias_produto(p)]

    # Filtra por texto de busca (se foi informado)
    if termo:
        resultados = []
        for p in produtos:
            nome = str(p.get('nome', '')).lower()
            descricao = str(p.get('descricao', '')).lower()
            cat = ' '.join(categorias_produto(p))
            if termo in nome or termo in descricao or termo in cat:
                resultados.append(p)
        produtos = resultados

    return jsonify(produtos), 200


@app.route('/api/produtos', methods=['POST'])
def api_cadastrar_produto():
    dados = request.get_json(silent=True) or {}
    nome = str(dados.get('nome', '')).strip()
    preco = str(dados.get('preco', '')).strip()
    categorias = categorias_produto(dados)

    if not nome or not preco or not categorias:
        return jsonify({'erro': 'Campos nome, preco e categoria são obrigatórios.'}), 400

    produtos = ler_produtos()
    novo_prod = {
        'id': gerar_proximo_id(produtos),
        'nome': nome,
        'preco': preco,
        'categoria': categorias[0],
        'categorias': categorias,
        'destaque': dados.get('destaque') is True,
        'imagem': str(dados.get('imagem', '')).strip(),
        'descricao': str(dados.get('descricao', '')).strip()
    }

    produtos.append(novo_prod)
    salvar_produtos(produtos)
    return jsonify(novo_prod), 201


@app.route('/api/produtos/<int:produto_id>', methods=['PUT'])
def api_atualizar_produto(produto_id):
    dados = request.get_json(silent=True) or {}
    nome = str(dados.get('nome', '')).strip()
    preco = str(dados.get('preco', '')).strip()
    categorias = categorias_produto(dados)

    if not nome or not preco or not categorias:
        return jsonify({'erro': 'Campos nome, preco e categoria são obrigatórios.'}), 400

    produtos = ler_produtos()
    produto_encontrado = None
    for prod in produtos:
        if prod.get('id') == produto_id:
            prod['nome'] = nome
            prod['preco'] = preco
            prod['categoria'] = categorias[0]
            prod['categorias'] = categorias
            if 'destaque' in dados:
                prod['destaque'] = dados['destaque'] is True
            prod['imagem'] = str(dados.get('imagem', prod.get('imagem', ''))).strip()
            prod['descricao'] = str(dados.get('descricao', prod.get('descricao', ''))).strip()
            produto_encontrado = prod
            break

    if not produto_encontrado:
        return jsonify({'erro': 'Produto não encontrado.'}), 404

    salvar_produtos(produtos)
    return jsonify(produto_encontrado), 200


@app.route('/api/produtos/<int:produto_id>', methods=['DELETE'])
def api_excluir_produto(produto_id):
    produtos = ler_produtos()
    restantes = []
    achou = False

    for p in produtos:
        if p.get('id') == produto_id:
            achou = True
        else:
            restantes.append(p)

    if not achou:
        return jsonify({'erro': 'Produto não encontrado.'}), 404

    salvar_produtos(restantes)
    return jsonify({'sucesso': True, 'id': produto_id}), 200


@app.route('/api/login', methods=['POST'])
def api_login():
    dados = request.get_json(silent=True) or {}
    email = str(dados.get('email', '')).strip().lower()
    senha = str(dados.get('senha', '')).strip()

    usuarios = ler_usuarios()
    admin_email = os.getenv('ADMIN_EMAIL', '').strip().lower()
    admin_senha = os.getenv('ADMIN_PASSWORD')
    if CLOUD and admin_email and email == admin_email and admin_senha:
        if compare_digest(senha.encode(), admin_senha.encode()):
            token = URLSafeTimedSerializer(app.secret_key, salt='catalogo').dumps('admin')
            return jsonify(sucesso=True, usuario=dict(id=0, nome='Administrador', email=email, tipo='admin', token=token))
        return jsonify(erro='Credenciais inválidas.'), 401
    hash_enviado = hash_senha(senha)

    usuario_encontrado = None
    for u in usuarios:
        if u.get('email', '').lower() != email:
            continue
        mesmo_email = u.get('email', '').lower() == email
        mesma_senha = u.get('senha_hash') == hash_enviado or u.get('senha') == senha or check_password_hash(u.get('senha_hash', ''), senha)
        if mesmo_email and mesma_senha:
            usuario_encontrado = u
            break

    if not usuario_encontrado:
        return jsonify({'erro': 'Usuário não existe.'}), 401

    usuario_resposta = {
        'id': usuario_encontrado['id'],
        'nome': usuario_encontrado['nome'],
        'email': usuario_encontrado['email'],
        'tipo': usuario_encontrado.get('tipo', 'cliente')
    }
    if usuario_resposta['tipo'] == 'admin':
        usuario_resposta['token'] = URLSafeTimedSerializer(app.secret_key, salt='catalogo').dumps('admin')

    return jsonify({
        'sucesso': True,
        'usuario': usuario_resposta
    }), 200


@app.route('/api/cadastro', methods=['POST'])
def api_cadastro():
    dados = request.get_json(silent=True) or {}
    nome = str(dados.get('nome', '')).strip() or 'Cliente'
    email = str(dados.get('email', '')).strip().lower()
    senha = str(dados.get('senha', '')).strip()

    if CLOUD and email and email == os.getenv('ADMIN_EMAIL', '').strip().lower():
        return jsonify(erro='E-mail já existente.'), 409
    if not email or len(senha) < 6:
        return jsonify({'erro': 'Dados inválidos ou incompletos.'}), 400

    usuarios = ler_usuarios()
    for u in usuarios:
        if u.get('email', '').lower() == email:
            return jsonify({'erro': 'E-mail já existente.'}), 409

    novo_usuario = {
        'id': gerar_proximo_id(usuarios),
        'nome': nome,
        'email': email,
        'senha_hash': generate_password_hash(senha),
        'tipo': 'cliente',
        'criado_em': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    }

    usuarios.append(novo_usuario)
    salvar_usuarios(usuarios)
    return jsonify({
        'sucesso': True,
        'usuario': {
            'id': novo_usuario['id'],
            'nome': novo_usuario['nome'],
            'email': novo_usuario['email'],
            'tipo': novo_usuario['tipo'],
            'criado_em': novo_usuario['criado_em']
        }
    }), 201


if __name__ == '__main__':
    print("=" * 60)
    print("  RANCH 22 COUNTRY STORE — API FLASK")
    print("=" * 60)
    print(f"  * Produtos: {ARQUIVO_PRODUTOS}")
    print(f"  * Usuários: {ARQUIVO_USUARIOS}")
    print("  * Servidor: http://127.0.0.1:5000")
    print("=" * 60)
    app.run(host='0.0.0.0', port=5000, debug=True)
