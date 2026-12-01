import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { tamanhosProduto } from '../data/produtos'
import useCarrinho from '../context/useCarrinho'
import { converterPreco, formatarMoeda } from '../utils/moeda'

function CardProduto({ 
  id,
  imagem, 
  titulo, 
  nome,
  preco, 
  descricao, 
  categoria,
  categorias,
  botão = 'Comprar agora' 
}) {
  const [adicionado, setAdicionado] = useState(false)
  const { adicionarItem } = useCarrinho()
  const navegar = useNavigate()
  const escolherTamanho = tamanhosProduto({ categorias }).length > 0
  
  const nomeExibicao = titulo || nome || 'Produto Country'
  const precoNumerico = converterPreco(preco)

  const tratarAdicionar = () => {
    if (escolherTamanho) {
      navegar(`/produto/${id}`)
      return
    }
    adicionarItem({ 
      id: id || `${nomeExibicao}-${precoNumerico}`,
      imagem, 
      titulo: nomeExibicao, 
      preco: formatarMoeda(precoNumerico), 
      descricao,
      categoria 
    })
    setAdicionado(true)
    setTimeout(() => {
      setAdicionado(false)
    }, 2500)
  }

  return (
    <div className="dentrodocard">
      <div className="card-imagem-container">
        <img 
          src={imagem} 
          alt={nomeExibicao} 
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null
            e.target.src = 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80'
          }}
        />
        {categoria && (
          <span className="badge-categoria-card">{categoria.toUpperCase()}</span>
        )}
      </div>

      <h2><Link className="link-detalhe-produto" to={`/produto/${id}`}>{nomeExibicao}</Link></h2>
      <p>{descricao}</p>
      <h4>{formatarMoeda(precoNumerico)}</h4>

      <button
        type="button"
        className={`btn-card-comprar ${adicionado ? 'btn-adicionado' : ''}`}
        onClick={tratarAdicionar}
        aria-label={escolherTamanho ? `Escolher tamanho de ${nomeExibicao}` : `Adicionar ${nomeExibicao} ao carrinho`}
      >
        {escolherTamanho ? 'Escolher tamanho' : adicionado ? '✓ Adicionado ao Carrinho' : botão}
      </button>

      {adicionado && (
        <p className="mensagem-sacola" role="status">
          Produto adicionado com sucesso!
        </p>
      )}
    </div>
  )
}

export default CardProduto
