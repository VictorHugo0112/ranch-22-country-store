import { API_BASE } from '../utils/api'
import { categoriasProduto } from '../data/produtos'
import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import CardProduto from '../components/CardProduto'
import './Pesquisa.css'

function Pesquisa() {
  const [searchParams, setSearchParams] = useSearchParams()
  const termo = searchParams.get('q') || ''

  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    fetch(API_BASE + '/api/produtos')
      .then((res) => res.json())
      .then((dados) => {
        if (Array.isArray(dados)) {
          setProdutos(dados)
        }
        setCarregando(false)
      })
      .catch(() => {
        setCarregando(false)
      })
  }, [])

  const textoBusca = termo.toLowerCase().trim()
  const resultados = produtos.filter((prod) => {
    if (!textoBusca) return true
    const nome = (prod.nome || prod.titulo || '').toLowerCase()
    const descricao = (prod.descricao || '').toLowerCase()
    const categoria = categoriasProduto(prod).join(' ')
    return nome.includes(textoBusca) || descricao.includes(textoBusca) || categoria.includes(textoBusca)
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    const valorDigitado = e.target.elements.campoBusca.value.trim()
    setSearchParams(valorDigitado ? { q: valorDigitado } : {})
  }

  const buscarTag = (tag) => {
    setSearchParams(tag ? { q: tag } : {})
  }

  return (
    <main className="pagina-pesquisa">
      <header className="pesquisa-cabecalho">
        <h1>BUSCA DE PRODUTOS</h1>
        <p>Encontre o melhor da moda e estilo country para o seu visual</p>

        <form className="pesquisa-barra-container" onSubmit={handleSubmit}>
          <input
            key={termo}
            name="campoBusca"
            type="search"
            className="pesquisa-input-grande"
            placeholder="Digite o nome da peça, marca ou categoria..."
            defaultValue={termo}
          />
          <button type="submit" className="btn-pesquisar-acao">
            Buscar
          </button>
        </form>

        <div className="sugestoes-pesquisa">
          <span>Sugestões rápidas:</span>
          <button type="button" className="tag-sugestao" onClick={() => buscarTag('bota')}>Botas</button>
          <button type="button" className="tag-sugestao" onClick={() => buscarTag('jaqueta')}>Jaquetas</button>
          <button type="button" className="tag-sugestao" onClick={() => buscarTag('zenz')}>Zenz</button>
          <button type="button" className="tag-sugestao" onClick={() => buscarTag('chapeu')}>Chapéus</button>
          <button type="button" className="tag-sugestao" onClick={() => buscarTag('acessorios')}>Acessórios</button>
        </div>
      </header>

      <div className="resultado-info">
        {carregando ? (
          <p>Carregando catálogo...</p>
        ) : termo ? (
          <p>Resultados para <strong>"{termo}"</strong> ({resultados.length} {resultados.length === 1 ? 'item' : 'itens'})</p>
        ) : (
          <p>Exibindo todos os produtos do catálogo ({resultados.length} itens)</p>
        )}
      </div>

      {resultados.length > 0 ? (
        <div className="cards">
          {resultados.map((prod) => (
            <CardProduto key={prod.id}
              id={prod.id}
              categorias={prod.categorias ?? [prod.categoria]}
              imagem={prod.imagem}
              titulo={prod.nome || prod.titulo}
              descricao={prod.descricao}
              preco={prod.preco}
              categoria={categoriasProduto(prod).join(' • ')}
              botão="Comprar agora"
            />
          ))}
        </div>
      ) : (
        <div className="sem-resultados">
          <h3>Nenhum produto encontrado</h3>
          <p>Não encontramos peças correspondentes a "{termo}". Tente buscar por termos mais genéricos como "bota" ou "jaqueta".</p>
          <button type="button" className="btn-pesquisar-acao" onClick={() => buscarTag('')}>
            Ver Todos os Produtos
          </button>
        </div>
      )}
    </main>
  )
}

export default Pesquisa
