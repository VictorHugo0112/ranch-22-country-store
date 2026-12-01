import { useState, useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { FaSearch, FaUser, FaShoppingCart, FaTimes } from 'react-icons/fa'

import Logo from '../assets/logo/texas.png'
import Nav from './Nav'
import useCarrinho from '../context/useCarrinho'
import './MenuFixo.css'

function temUsuarioLogado() {
  try {
    return Boolean(JSON.parse(localStorage.getItem('usuario_ranch22'))?.email)
  } catch {
    return false
  }
}

function MenuFixo() {
  const [logado, setLogado] = useState(temUsuarioLogado)
  const [rolandoParaBaixo, setRolandoParaBaixo] = useState(false)
  const [ultimoScrollY, setUltimoScrollY] = useState(0)
  const [pesquisaAberta, setPesquisaAberta] = useState(false)
  const [termoPesquisa, setTermoPesquisa] = useState('')
  const { totalItens } = useCarrinho()
  const navigate = useNavigate()

  useEffect(() => {
    const atualizar = () => setLogado(temUsuarioLogado())
    window.addEventListener('ranch22-auth-changed', atualizar)
    window.addEventListener('storage', atualizar)
    return () => {
      window.removeEventListener('ranch22-auth-changed', atualizar)
      window.removeEventListener('storage', atualizar)
    }
  }, [])

  useEffect(() => {
    const manipularScroll = () => {
      const scrollAtual = window.scrollY

      if (scrollAtual > ultimoScrollY && scrollAtual > 100) {
        setRolandoParaBaixo(true)
        setPesquisaAberta(false)
      } else {
        setRolandoParaBaixo(false)
      }

      setUltimoScrollY(scrollAtual)
    }

    window.addEventListener('scroll', manipularScroll)

    return () => window.removeEventListener('scroll', manipularScroll)
  }, [ultimoScrollY])

  const alternarPesquisa = () => {
    setPesquisaAberta(!pesquisaAberta)
  }

  const tratarBusca = (e) => {
    e.preventDefault()
    if (termoPesquisa.trim()) {
      navigate(`/PESQUISA?q=${encodeURIComponent(termoPesquisa.trim())}`)
      setPesquisaAberta(false)
    }
  }

  return (
    <header className={`topo ${rolandoParaBaixo ? 'escondido' : ''}`}>
      <NavLink to="/" aria-label="Ranch 22 Início">
        <img src={Logo} alt="Ranch 22" />
      </NavLink>

      <Nav />

      {/* Ícones posicionados à direita, com o Carrinho substituindo a antiga Sacola */}
      <div className="icones-header">
        {/* 1. Pesquisa (lupa): abre campo de pesquisa funcional */}
        <button
          type="button"
          className={`icone-header-btn ${pesquisaAberta ? 'ativo' : ''}`}
          onClick={alternarPesquisa}
          aria-label="Abrir campo de pesquisa de produtos"
          title="Pesquisar produtos"
        >
          <FaSearch className="icone-svg" />
        </button>

        {/* 2. Perfil (usuário): direciona para a página de login */}
        <NavLink
          to="/LOGIN"
          className="icone-header-link"
          aria-label="Acessar conta / Login"
          title="Acessar conta"
        >
          <FaUser className="icone-svg" />
        </NavLink>

        {logado && <NavLink
          to="/CARRINHO"
          className="icone-header-link icone-carrinho"
          aria-label={`Meu carrinho com ${totalItens} ${totalItens === 1 ? 'item' : 'itens'}`}
          title="Meu carrinho"
        >
          <FaShoppingCart className="icone-svg" />
          {totalItens > 0 && (
            <span className="badge-carrinho-icone">{totalItens}</span>
          )}
        </NavLink>}
      </div>

      {/* Campo de Pesquisa Funcional Expansível */}
      {pesquisaAberta && (
        <div className="container-pesquisa-header">
          <form className="form-pesquisa-rapida" onSubmit={tratarBusca}>
            <input
              type="search"
              className="input-pesquisa-header"
              placeholder="Digite o que procura (ex: bota, zenz, jaqueta)..."
              value={termoPesquisa}
              onChange={(e) => setTermoPesquisa(e.target.value)}
              autoFocus
            />
            <button type="submit" className="btn-pesquisa-header">
              Buscar
            </button>
            <button
              type="button"
              className="btn-fechar-pesquisa"
              onClick={() => setPesquisaAberta(false)}
              aria-label="Fechar campo de pesquisa"
            >
              <FaTimes />
            </button>
          </form>
        </div>
      )}
    </header>
  )
}

export default MenuFixo
