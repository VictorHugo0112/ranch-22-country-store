import { API_BASE } from '../utils/api'
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import CardProduto from '../components/CardProduto'
import { categoriasProduto } from '../data/produtos'
import { departamentos, rotaFiltro } from '../data/departamentos'

export default function CatalogoDepartamento({ id }) {
  const departamento = departamentos.find(d => d.id === id)
  const [params] = useSearchParams()
  const tipo = departamento.filtros.find(f => f.id === params.get('tipo'))?.id ?? 'todos'
  const [produtos, setProdutos] = useState([])
  const [aviso, setAviso] = useState('Carregando produtos…')

  useEffect(() => {
    const controller = new AbortController()
    async function carregar() {
      try {
        const resposta = await fetch(API_BASE + '/api/produtos?categoria=' + id, { signal: controller.signal })
        if (!resposta.ok) throw new Error()
        const dados = await resposta.json()
        setProdutos(dados.filter(p => categoriasProduto(p).includes(id)))
        setAviso('')
      } catch {
        if (!controller.signal.aborted) setAviso('Não foi possível carregar o catálogo.')
      }
    }
    carregar()
    return () => controller.abort()
  }, [id])

  const visiveis = tipo === 'todos' ? produtos : produtos.filter(p => categoriasProduto(p).includes(tipo))
  return (
    <main className="thebest">
      <section aria-label={'Catálogo ' + departamento.nome}>
        <header className="cabecalho-secao-produtos">
          <span className="subtitulo-destaque">Catálogo autêntico</span>
          <h1>{departamento.nome}</h1>
          <p>Selecione uma categoria para filtrar as peças.</p>
          <div className="barra-filtros-categorias" role="group" aria-label="Filtrar peças do departamento">
            {departamento.filtros.map(f => (
              <Link key={f.id} to={rotaFiltro(departamento, f.id)}
                className={'btn-filtro-categoria' + (tipo === f.id ? ' ativo' : '')}
                aria-current={tipo === f.id ? 'page' : undefined}>{f.nome}</Link>
            ))}
          </div>
        </header>
        <div className="cards">
          {aviso || !visiveis.length ? <p role="status">{aviso || 'Nenhum produto cadastrado nesta categoria.'}</p> :
            visiveis.map(p => <CardProduto key={p.id} {...p} categorias={categoriasProduto(p)} categoria={categoriasProduto(p).join(' • ')} />)}
        </div>
      </section>
    </main>
  )
}
