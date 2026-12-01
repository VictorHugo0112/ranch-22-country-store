import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { FaShoppingCart, FaTrashAlt, FaPlus, FaMinus } from 'react-icons/fa'
import useCarrinho from '../context/useCarrinho'
import { formatarMoeda } from '../utils/moeda'
import { linkWhatsApp } from '../utils/whatsapp'
import './Carrinho.css'

const FRETE_PADRAO = 35.0

const lerUsuario = () => {
  try {
    return JSON.parse(localStorage.getItem('usuario_ranch22'))
  } catch {
    return null
  }
}

export default function Carrinho() {
  const [usuario, setUsuario] = useState(lerUsuario)
  const [feedback, setFeedback] = useState('')
  const [avisoCheckout, setAvisoCheckout] = useState('')
  const { itens, alterarQuantidade, removerItem, totalItens, totalPreco } = useCarrinho()

  useEffect(() => {
    const atualizar = () => setUsuario(lerUsuario())
    const eventos = ['ranch22-auth-changed', 'storage']
    eventos.forEach((ev) => window.addEventListener(ev, atualizar))
    return () => eventos.forEach((ev) => window.removeEventListener(ev, atualizar))
  }, [])

  if (!usuario) {
    return (
      <main className="pagina-carrinho">
        <section className="carrinho-vazio" aria-live="polite">
          <h2>Faça login para acessar seu carrinho</h2>
          <p>Você precisa estar logado na sua conta para visualizar os itens do carrinho e finalizar sua compra.</p>
          <div className="acoes-carrinho-vazio">
            <NavLink className="butaodevermais" to="/LOGIN">Fazer Login</NavLink>
            <NavLink className="link-continuar-carrinho" to="/">Voltar para a loja</NavLink>
          </div>
        </section>
      </main>
    )
  }

  const frete = itens.length ? FRETE_PADRAO : 0
  const totalPedido = Math.max(0, totalPreco + frete)

  const mudarQtd = (id, delta) => {
    alterarQuantidade(id, delta)
    setAvisoCheckout('')
  }

  const remover = ({ id, titulo }) => {
    removerItem(id)
    setFeedback(`"${titulo}" foi removido do seu carrinho.`)
    setAvisoCheckout('')
  }

  const finalizarWhatsApp = () => {
    const texto = [
      'Olá! Gostaria de finalizar meu pedido na Ranch 22:',
      ...itens.map((i) => `• ${i.quantidade}x ${i.titulo}${i.tamanho ? ' (tamanho ' + i.tamanho + ')' : ''} — ${formatarMoeda(i.preco * i.quantidade)}`),
      `Frete: ${formatarMoeda(frete)}`,
      `*Total: ${formatarMoeda(totalPedido)}*`
    ].join('\n')

    window.open(linkWhatsApp(texto), '_blank', 'noopener,noreferrer')
    setAvisoCheckout('Abrindo o WhatsApp com o resumo do seu pedido...')
  }

  return (
    <main className="pagina-carrinho">
      <header className="cabecalho-carrinho">
        <div className="cabecalho-carrinho-textos">
          <h1>Meu carrinho</h1>
          <p>Confira os produtos selecionados e o resumo do seu pedido na Ranch 22</p>
        </div>
        <span className="indicador-qtd-carrinho" aria-live="polite">
          <FaShoppingCart /> {totalItens} {totalItens === 1 ? 'produto adicionado' : 'produtos adicionados'}
        </span>
      </header>

      {feedback && (
        <div className="alerta-feedback-carrinho" role="status">
          <span>{feedback}</span>
          <button type="button" onClick={() => setFeedback('')} aria-label="Fechar aviso">✕</button>
        </div>
      )}

      {!itens.length ? (
        <section className="carrinho-vazio" aria-live="polite">
          <div className="icone-carrinho-vazio" aria-hidden="true"><FaShoppingCart /></div>
          <h2>Seu carrinho está vazio</h2>
          <p>Que tal explorar as novidades do nosso rancho? Descubra botas, jaquetas, calças e acessórios com a autêntica tradição country.</p>
          <div className="acoes-carrinho-vazio">
            <NavLink className="butaodevermais" to="/">Continuar comprando</NavLink>
          </div>
        </section>
      ) : (
        <div className="conteudo-carrinho-grid">
          <section className="lista-produtos-carrinho" aria-label="Produtos adicionados ao carrinho">
            {itens.map((item) => (
              <article className="item-carrinho" key={item.id}>
                <img src={item.imagem} alt={item.titulo} />
                <div className="detalhes-carrinho">
                  <h2>{item.titulo}</h2>
                  {item.tamanho && <p>Tamanho: {item.tamanho}</p>}
                  {item.descricao && <p className="descricao-item-carrinho">{item.descricao}</p>}
                  <p className="preco-unitario-carrinho">Preço unitário: {formatarMoeda(item.preco)}</p>

                  <div className="acoes-item-carrinho">
                    <div className="quantidade-sacola">
                      <button
                        type="button"
                        onClick={() => mudarQtd(item.id, -1)}
                        disabled={item.quantidade <= 1}
                        aria-label={`Diminuir quantidade de ${item.titulo}`}
                        title="Diminuir quantidade"
                      >
                        <FaMinus size={11} />
                      </button>
                      <span aria-label={`Quantidade atual: ${item.quantidade}`}>{item.quantidade}</span>
                      <button
                        type="button"
                        onClick={() => mudarQtd(item.id, 1)}
                        aria-label={`Aumentar quantidade de ${item.titulo}`}
                        title="Aumentar quantidade"
                      >
                        <FaPlus size={11} />
                      </button>
                    </div>

                    <button
                      className="remover-sacola"
                      type="button"
                      onClick={() => remover(item)}
                      aria-label={`Remover ${item.titulo} do carrinho`}
                    >
                      <FaTrashAlt size={13} /> Remover
                    </button>
                  </div>
                </div>

                <div className="coluna-subtotal-item">
                  <span className="rotulo-subtotal-item">Subtotal</span>
                  <strong className="subtotal-item-carrinho">{formatarMoeda(item.preco * item.quantidade)}</strong>
                </div>
              </article>
            ))}
          </section>

          <aside className="card-resumo-pedido" aria-label="Resumo do pedido">
            <h2>Resumo do pedido</h2>
            <div className="linha-resumo">
              <span>Subtotal ({totalItens} {totalItens === 1 ? 'item' : 'itens'})</span>
              <strong>{formatarMoeda(totalPreco)}</strong>
            </div>
            <div className="linha-resumo">
              <span>Frete</span>
              <strong>{formatarMoeda(frete)}</strong>
            </div>
            <div className="linha-resumo desconto-resumo">
              <span>Descontos</span>
              <strong>- {formatarMoeda(0)}</strong>
            </div>
            <div className="linha-resumo total-pedido">
              <span>Total</span>
              <strong>{formatarMoeda(totalPedido)}</strong>
            </div>

            <button type="button" className="btn-checkout" onClick={finalizarWhatsApp}>
              Finalizar pelo WhatsApp
            </button>
            {avisoCheckout && <p className="aviso-checkout" role="status">{avisoCheckout}</p>}
            <NavLink className="link-continuar-carrinho" to="/">Continuar comprando</NavLink>
          </aside>
        </div>
      )}
    </main>
  )
}
