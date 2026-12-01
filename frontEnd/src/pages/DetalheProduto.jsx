import { API_BASE } from '../utils/api'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import useCarrinho from '../context/useCarrinho'
import { categoriasProduto, tamanhosProduto, CATEGORIAS_LOJA } from '../data/produtos'
import { converterPreco, formatarMoeda } from '../utils/moeda'
import './DetalheProduto.css'

export default function DetalheProduto() {
  const { id } = useParams()
  const [produto, setProduto] = useState(null)
  const [aviso, setAviso] = useState('Carregando produto…')
  const [quantidade, setQuantidade] = useState(1)
  const [tamanho, setTamanho] = useState('')
  const [adicionado, setAdicionado] = useState(false)
  const { adicionarItem } = useCarrinho()
  const navegar = useNavigate()

  useEffect(() => {
    const controller = new AbortController()
    window.scrollTo(0, 0)
    async function carregar() {
      setProduto(null)
      setAviso('Carregando produto…')
      setQuantidade(1)
      setTamanho('')
      setAdicionado(false)
      try {
        const resposta = await fetch(API_BASE + '/api/produtos', { signal: controller.signal })
        if (!resposta.ok) throw new Error()
        const catalogo = await resposta.json()
        const item = catalogo.find(p => String(p.id) === id)
        setProduto(item)
        setAviso(item ? '' : 'Produto não encontrado.')
      } catch {
        if (controller.signal.aborted) return
        setAviso('Não foi possível carregar o produto.')
      }
    }
    carregar()
    return () => controller.abort()
  }, [id])

  if (!produto) return (
    <main className="pagina-detalhe"><p role="status">{aviso}</p><Link to="/">Voltar à loja</Link></main>
  )

  const nome = produto.nome || produto.titulo
  const fotoReferencia = produto.imagem?.match(/^\/static\/img\/produtos\/fotos-reais\/(\d+)\.webp$/)
  const preco = converterPreco(produto.preco)
  const categorias = categoriasProduto(produto).map(id => CATEGORIAS_LOJA.find(c => c.id === id)?.nome || id)
  const tamanhos = tamanhosProduto(produto)
  const faltaTamanho = tamanhos.length > 0 && !tamanhos.includes(tamanho)
  function adicionar(irParaCarrinho) {
    if (faltaTamanho) return
    adicionarItem({ ...produto, titulo: nome, tamanho }, quantidade)
    if (irParaCarrinho) navegar('/carrinho')
    else setAdicionado(true)
  }

  return (
    <main className="pagina-detalhe">
      <Link to="/">← Voltar à loja</Link>
      <div className="detalhe-colunas">
        <div>
          <div className="foto-detalhe">
            {produto.imagem ? <img src={produto.imagem} alt={fotoReferencia ? 'Foto de referência da categoria ' + categorias.join(', ') : nome} /> : 'Imagem indisponível'}
          </div>
          {fotoReferencia && <p><small>Foto de referência. A cor e os detalhes podem variar.{' '}
            <a href={'/static/img/produtos/fotos-reais/creditos.html#foto-' + fotoReferencia[1]}>Crédito da foto</a>
          </small></p>}
        </div>
        <section className="informacoes-detalhe">
          <p>{categorias.join(' · ')}</p>
          <h1>{nome}</h1>
          <strong className="preco-detalhe">{formatarMoeda(preco)}</strong>
          {produto.descricao && <><h2>Sobre esta peça</h2><p>{produto.descricao}</p></>}
        </section>
        <aside className="compra-detalhe" aria-label="Comprar produto">
          {tamanhos.length > 0 && <>
            <label htmlFor="tamanho-produto">Tamanho</label>
            <select id="tamanho-produto" required value={tamanho}
              onChange={e => { setTamanho(e.target.value); setAdicionado(false) }}>
              <option value="" disabled>Selecione o tamanho</option>
              {tamanhos.map(opcao => <option key={opcao}>{opcao}</option>)}
            </select>
          </>}
          <label htmlFor="quantidade-produto">Quantidade</label>
          <select id="quantidade-produto" value={quantidade} onChange={e => { setQuantidade(Number(e.target.value)); setAdicionado(false) }}>
            {Array.from({ length: 10 }, (_, i) => <option key={i + 1}>{i + 1}</option>)}
          </select>
          <p>Total <strong>{formatarMoeda(preco * quantidade)}</strong></p>
          <button type="button" disabled={faltaTamanho} onClick={() => adicionar(false)}>Adicionar ao carrinho</button>
          <button type="button" disabled={faltaTamanho} onClick={() => adicionar(true)}>Comprar agora</button>
          {adicionado && <div role="status">Adicionado ao carrinho. <Link to="/carrinho">Ver carrinho</Link></div>}
          <Link to="/TROCAS">Trocas e devoluções</Link>
        </aside>
      </div>
    </main>
  )
}
