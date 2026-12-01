import { API_BASE } from '../utils/api'
import { categoriasProduto } from '../data/produtos'
import { useEffect, useState } from 'react'
import CardProduto from '../components/CardProduto'

export default function Jaquetas() {
  const [produtos, setProdutos] = useState([])
  const [aviso, setAviso] = useState('Carregando produtos...')

  useEffect(() => {
    const controller = new AbortController()

    async function carregarJaquetas() {
      try {
        const resposta = await fetch(API_BASE + '/api/produtos?categoria=jaquetas', {
          signal: controller.signal
        })
        if (!resposta.ok) throw new Error()
        const jaquetas = await resposta.json()
        setProdutos(jaquetas)
        setAviso(jaquetas.length ? '' : 'Nenhum produto cadastrado nesta categoria.')
      } catch (erro) {
        if (erro.name !== 'AbortError') setAviso('Não foi possível carregar as jaquetas.')
      }
    }

    carregarJaquetas()
    return () => controller.abort()
  }, [])

  return (
    <main>
      <section className="thebest">
        <h2>CATÁLOGO DE JAQUETAS</h2>
        <h3>As melhores jaquetas <br /><span className="COUNTRY">COUNTRY</span></h3>
        <div className="cards">
          {aviso && <p role="status">{aviso}</p>}
          {produtos.map((produto) => (
            <CardProduto key={produto.id} {...produto} categorias={categoriasProduto(produto)} categoria={categoriasProduto(produto).join(' • ')} />
          ))}
        </div>
      </section>
    </main>
  )
}
