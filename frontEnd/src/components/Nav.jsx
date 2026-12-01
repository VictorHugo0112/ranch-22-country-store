import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { departamentos, rotaFiltro } from '../data/departamentos'

export default function Nav() {
  const [aberto, setAberto] = useState(null)
  const nav = useRef(null)
  const pagina = useLocation()
  const fechamento = useRef(null)
  const fecharMenu = useCallback(() => {
    clearTimeout(fechamento.current)
    setAberto(null)
  }, [])

  useEffect(() => {
    fecharMenu()
    return () => clearTimeout(fechamento.current)
  }, [pagina, fecharMenu])

  useEffect(() => {
    function fecharFora(evento) {
      if (!nav.current.contains(evento.target)) fecharMenu()
    }
    document.addEventListener('pointerdown', fecharFora)
    return () => document.removeEventListener('pointerdown', fecharFora)
  }, [fecharMenu])

  return (
    <nav ref={nav} className="nav-catalogo" aria-label="Categorias da loja"
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) fecharMenu() }}>
      <NavLink to="/" end className="link nav-titulo" onClick={() => fecharMenu()}>Início</NavLink>
      {departamentos.map((departamento, indice) => {
        const { nome, rota, filtros } = departamento
        return (
        <div key={nome} className="nav-grupo"
          onPointerEnter={e => {
            if (e.pointerType !== 'mouse') return
            clearTimeout(fechamento.current)
            setAberto(nome)
          }}
          onPointerLeave={e => {
            if (e.pointerType !== 'mouse') return
            clearTimeout(fechamento.current)
            fechamento.current = setTimeout(fecharMenu, 500)
          }}
          onKeyDown={e => {
            if (e.key === 'Escape') {
              fecharMenu()
              e.currentTarget.querySelector('.nav-titulo').focus()
            }
          }}>
          <NavLink to={rota} className="link nav-titulo" onClick={() => fecharMenu()}
            onKeyDown={e => { if (e.key === 'ArrowDown') { e.preventDefault(); clearTimeout(fechamento.current); setAberto(nome); const grupo = e.currentTarget.parentElement; requestAnimationFrame(() => grupo.querySelector('li a')?.focus()) } }}
            aria-expanded={aberto === nome} aria-controls={'submenu-' + indice}>
            {nome}
          </NavLink>
          <ul id={'submenu-' + indice} className="nav-submenu" inert={aberto !== nome}>
            {filtros.map(({ nome: rotulo, id }) => (
              <li key={id}><Link to={rotaFiltro(departamento, id)} onClick={() => fecharMenu()}>{rotulo}</Link></li>
            ))}
          </ul>
        </div>
        )
      })}
    </nav>
  )
}
