import { API_BASE } from '../utils/api'
import { categoriasProduto, CATEGORIAS_LOJA } from '../data/produtos'
import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import './CadastrarProduto.css'

const API_PRODUTOS = API_BASE + '/api/produtos'
const IMAGEM_FALLBACK = '/static/img/produtos/bota-dgo.jpg'

const opcoesCategoria = [
  ...CATEGORIAS_LOJA.filter(opcao => opcao.id !== 'todos'),
  { id: 'masculino', nome: 'Masculino' },
  { id: 'feminino', nome: 'Feminino' }
]

function lerUsuarioLogado() {
  try {
    const salvo = localStorage.getItem('usuario_ranch22')
    return salvo ? JSON.parse(salvo) : null
  } catch {
    return null
  }
}

function CadastrarProduto() {
  const [usuario, setUsuario] = useState(lerUsuarioLogado)
  const ehAdmin = usuario?.tipo === 'admin'

  const [nome, setNome] = useState('')
  const [preco, setPreco] = useState('')
  const [descricao, setDescricao] = useState('')
  const [categorias, setCategorias] = useState([])
  const [destaque, setDestaque] = useState(false)
  const [imagem, setImagem] = useState('')
  const [nomeArquivo, setNomeArquivo] = useState('')
  const [chaveArquivo, setChaveArquivo] = useState(0)

  const [produtos, setProdutos] = useState([])
  const [carregandoLista, setCarregandoLista] = useState(true)
  const [editandoId, setEditandoId] = useState(null)

  const [mensagemSucesso, setMensagemSucesso] = useState('')
  const [mensagemErro, setMensagemErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  async function atualizarLista() {
    try {
      const resposta = await fetch(API_PRODUTOS)
      if (resposta.ok) {
        const dados = await resposta.json()
        setProdutos(dados)
      }
    } catch {
      setMensagemErro('Não foi possível conectar ao servidor da loja.')
    } finally {
      setCarregandoLista(false)
    }
  }

  useEffect(() => {
    const atualizarUsuario = () => setUsuario(lerUsuarioLogado())
    window.addEventListener('ranch22-auth-changed', atualizarUsuario)
    window.addEventListener('storage', atualizarUsuario)
    return () => {
      window.removeEventListener('ranch22-auth-changed', atualizarUsuario)
      window.removeEventListener('storage', atualizarUsuario)
    }
  }, [])

  useEffect(() => {
    if (!ehAdmin) return

    fetch(API_PRODUTOS)
      .then((res) => res.json())
      .then((dados) => {
        if (Array.isArray(dados)) {
          setProdutos(dados)
        }
      })
      .catch(() => {
        setMensagemErro('Não foi possível conectar ao servidor da loja.')
      })
      .finally(() => {
        setCarregandoLista(false)
      })
  }, [ehAdmin])

  const limparFormulario = () => {
    setNome('')
    setPreco('')
    setDescricao('')
    setCategorias([])
    setDestaque(false)
    setImagem('')
    setNomeArquivo('')
    setChaveArquivo((atual) => atual + 1)
    setEditandoId(null)
  }

  const selecionarImagem = (e) => {
    const arquivo = e.target.files[0]
    if (!arquivo) return

    setNomeArquivo(arquivo.name)
    const leitor = new FileReader()
    leitor.onload = () => {
      setImagem(leitor.result)
    }
    leitor.readAsDataURL(arquivo)
  }

  const iniciarEdicao = (produto) => {
    setMensagemSucesso('')
    setMensagemErro('')
    setEditandoId(produto.id)
    setNome(produto.nome || '')
    setPreco(produto.preco || '')
    setCategorias(categoriasProduto(produto))
    setDestaque(produto.destaque === true)
    setImagem(produto.imagem || '')
    setDescricao(produto.descricao || '')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMensagemSucesso('')
    setMensagemErro('')
    if (!categorias.length) {
      setMensagemErro('Selecione pelo menos uma categoria.')
      return
    }
    setCarregando(true)

    const payload = { nome, preco, descricao, categorias, imagem, destaque }

    let url = API_PRODUTOS
    let method = 'POST'
    if (editandoId !== null) {
      url = `${API_PRODUTOS}/${editandoId}`
      method = 'PUT'
    }

    try {
      const resposta = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (usuario?.token || '') },
        body: JSON.stringify(payload),
      })
      const dados = await resposta.json()

      if (resposta.ok) {
        if (editandoId !== null) {
          setMensagemSucesso(`Produto "${dados.nome}" atualizado com sucesso!`)
        } else {
          setMensagemSucesso(`Produto "${dados.nome}" cadastrado com sucesso!`)
        }
        limparFormulario()
        await atualizarLista()
      } else {
        setMensagemErro(dados.erro || 'Ocorreu um erro ao salvar o produto.')
      }
    } catch {
      setMensagemErro('Não foi possível conectar ao servidor da loja.')
    } finally {
      setCarregando(false)
    }
  }

  const excluirProduto = async (produto) => {
    setMensagemSucesso('')
    setMensagemErro('')

    try {
      const resposta = await fetch(`${API_PRODUTOS}/${produto.id}`, { method: 'DELETE', headers: { Authorization: 'Bearer ' + (usuario?.token || '') } })
      const dados = await resposta.json()

      if (resposta.ok) {
        setMensagemSucesso(`Produto "${produto.nome}" excluído com sucesso!`)
        if (editandoId === produto.id) {
          limparFormulario()
        }
        await atualizarLista()
      } else {
        setMensagemErro(dados.erro || 'Não foi possível excluir o produto.')
      }
    } catch {
      setMensagemErro('Erro de conexão ao tentar excluir o produto.')
    }
  }

  if (!ehAdmin) {
    return (
      <main className="pagina-cadastro-produto">
        <div className="card-cadastro-produto">
          <div className="identidade-cadastro-produto">
            <span className="marca-selo-cadastro">ACESSO RESTRITO</span>
            <h1>Área do Administrador</h1>
            <p>
              Apenas usuários com perfil <strong>admin</strong> podem cadastrar, editar ou excluir produtos.
            </p>
          </div>
          <div className="rodape-card-cadastro">
            <NavLink to="/LOGIN" className="btn-cadastrar-produto" style={{ display: 'inline-block', textAlign: 'center', textDecoration: 'none' }}>
              Entrar como Administrador
            </NavLink>
          </div>
        </div>
      </main>
    )
  }

  let textoBotao = 'Cadastrar Produto'
  if (carregando) {
    textoBotao = 'Salvando...'
  } else if (editandoId !== null) {
    textoBotao = 'Salvar Alterações'
  }

  return (
    <main className="pagina-cadastro-produto">
      <div className="card-cadastro-produto">
        <div className="identidade-cadastro-produto">
          <span className="marca-selo-cadastro">PAINEL</span>
          <h1>{editandoId !== null ? 'Editar Produto' : 'Cadastrar Produto'}</h1>
          <p>
            {editandoId !== null
              ? 'Atualize os dados do produto selecionado'
              : 'Adicione um novo produto ao catálogo da Ranch 22'}
          </p>
        </div>

        {mensagemSucesso && (
          <div className="mensagem-validacao sucesso" role="alert">
            {mensagemSucesso}
          </div>
        )}

        {mensagemErro && (
          <div className="mensagem-validacao erro" role="alert">
            {mensagemErro}
          </div>
        )}

        <form className="formulario-cadastro-produto" onSubmit={handleSubmit}>
          <div className="campo-form">
            <label htmlFor="nome">Nome do Produto *</label>
            <input
              id="nome"
              type="text"
              placeholder="Ex: Bota DGO Couro Nobre"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />
          </div>

          <div className="campo-form">
            <label htmlFor="preco">Preço *</label>
            <input
              id="preco"
              type="text"
              placeholder="Ex: R$ 900,00"
              value={preco}
              onChange={(e) => setPreco(e.target.value)}
              required
            />
          </div>

          <fieldset className="categorias-cadastro">
            <legend>Categorias do produto *</legend>
            {opcoesCategoria.map(({ id, nome }) => (
              <label key={id}>
                <input type="checkbox" checked={categorias.includes(id)}
                  onChange={() => setCategorias(atuais => atuais.includes(id)
                    ? atuais.filter(c => c !== id)
                    : [...atuais, id])}
                /> {nome}
              </label>
            ))}
          </fieldset>
          <label>
            <input type="checkbox" checked={destaque} onChange={e => setDestaque(e.target.checked)} />
            {' '}Destacar na página inicial
          </label>

          <div className="campo-form">
            <label htmlFor="imagem">Imagem do Produto</label>
            <input
              key={chaveArquivo}
              id="imagem"
              type="file"
              accept="image/*"
              className="input-arquivo-custom"
              onChange={selecionarImagem}
            />
            {imagem && (
              <div className="preview-container">
                <img src={imagem} alt="Prévia do produto" className="preview-img" />
                <span className="preview-nome">
                  {nomeArquivo || 'Imagem selecionada'}
                </span>
              </div>
            )}
          </div>

          <div className="campo-form">
            <label htmlFor="descricao">Descrição do Produto</label>
            <textarea
              id="descricao"
              rows="3"
              placeholder="Ex: Confeccionada em couro legítimo e confortável."
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
            />
          </div>

          <div className="acoes-form-produto">
            <button type="submit" className="btn-cadastrar-produto" disabled={carregando}>
              {textoBotao}
            </button>

            {editandoId !== null && (
              <button type="button" className="btn-cancelar-edicao" onClick={limparFormulario}>
                Cancelar Edição
              </button>
            )}
          </div>
        </form>

        <div className="rodape-card-cadastro">
          <NavLink to="/MASCULINO" className="link-voltar-catalogo">
            ← Ver Catálogo Masculino
          </NavLink>
        </div>
      </div>

      <section className="card-lista-produtos" aria-label="Produtos cadastrados">
        <div className="cabecalho-lista-produtos">
          <h2>Produtos Cadastrados ({produtos.length})</h2>
          <button
            type="button"
            className="btn-atualizar-lista"
            onClick={atualizarLista}
            disabled={carregandoLista}
          >
            {carregandoLista ? 'Atualizando...' : 'Atualizar Lista'}
          </button>
        </div>

        {carregandoLista ? (
          <p className="aviso-lista-vazia">Carregando produtos...</p>
        ) : produtos.length === 0 ? (
          <p className="aviso-lista-vazia">Nenhum produto cadastrado no momento.</p>
        ) : (
          <div className="lista-produtos-admin">
            {produtos.map((prod) => (
              <article className="item-produto-admin" key={prod.id}>
                <img
                  src={prod.imagem || IMAGEM_FALLBACK}
                  alt={prod.nome}
                  className="thumb-produto-admin"
                  onError={(e) => {
                    e.target.onerror = null
                    e.target.src = IMAGEM_FALLBACK
                  }}
                />
                <div className="info-produto-admin">
                  <strong>{prod.nome}</strong>
                  <span>{categoriasProduto(prod).map(id => opcoesCategoria.find(c => c.id === id)?.nome ?? id).join(', ')} • {prod.preco}</span>
                </div>
                <div className="botoes-produto-admin">
                  <button type="button" className="btn-editar-produto" onClick={() => iniciarEdicao(prod)}>
                    Editar
                  </button>
                  <button type="button" className="btn-excluir-produto" onClick={() => excluirProduto(prod)}>
                    Excluir
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default CadastrarProduto
