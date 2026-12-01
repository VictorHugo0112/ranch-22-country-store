import { useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import './Login.css'

function lerUsuarioSalvo() {
  try {
    const salvo = localStorage.getItem('usuario_ranch22')
    return salvo ? JSON.parse(salvo) : null
  } catch {
    return null
  }
}

function Login() {
  const location = useLocation()
  const navigate = useNavigate()

  const caminho = location.pathname.toUpperCase()
  const modo = caminho.includes('CADASTRO') ? 'cadastro' : 'login'

  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [confirmarSenha, setConfirmarSenha] = useState('')
  const [mostrarSenha, setMostrarSenha] = useState(false)
  const [mensagem, setMensagem] = useState({ tipo: '', texto: '' })
  const [carregando, setCarregando] = useState(false)
  const [usuarioLogado, setUsuarioLogado] = useState(lerUsuarioSalvo)

  const mudarModo = (novoModo) => {
    setMensagem({ tipo: '', texto: '' })
    navigate(novoModo === 'cadastro' ? '/CADASTRO' : '/LOGIN')
  }

  const salvarSessao = (usuario) => {
    setUsuarioLogado(usuario)
    localStorage.setItem('usuario_ranch22', JSON.stringify(usuario))
    window.dispatchEvent(new Event('ranch22-auth-changed'))
  }

  const submeterLogin = async (e) => {
    e.preventDefault()

    if (!email.trim() || !senha.trim()) {
      setMensagem({ tipo: 'erro', texto: 'Preencha e-mail e senha para entrar.' })
      return
    }

    setCarregando(true)
    setMensagem({ tipo: '', texto: '' })

    try {
      const resposta = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), senha: senha.trim() })
      })
      const dados = await resposta.json()

      if (resposta.ok && dados.sucesso) {
        salvarSessao(dados.usuario)
        setMensagem({ tipo: 'sucesso', texto: `Bem-vindo(a), ${dados.usuario.nome}!` })
      } else {
        setMensagem({ tipo: 'erro', texto: dados.erro || 'Usuário não existe.' })
      }
    } catch {
      setMensagem({ tipo: 'erro', texto: 'Não foi possível conectar ao servidor Flask (http://localhost:5000).' })
    } finally {
      setCarregando(false)
    }
  }

  const submeterCadastro = async (e) => {
    e.preventDefault()

    if (!email.includes('@')) {
      setMensagem({ tipo: 'erro', texto: 'Informe um e-mail válido.' })
      return
    }
    if (senha.length < 6) {
      setMensagem({ tipo: 'erro', texto: 'A senha deve ter pelo menos 6 caracteres.' })
      return
    }
    if (senha !== confirmarSenha) {
      setMensagem({ tipo: 'erro', texto: 'As senhas não coincidem.' })
      return
    }

    setCarregando(true)
    setMensagem({ tipo: '', texto: '' })

    try {
      const resposta = await fetch('http://localhost:5000/api/cadastro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: nome.trim(),
          email: email.trim(),
          senha: senha.trim()
        })
      })
      const dados = await resposta.json()

      if (resposta.ok && dados.sucesso) {
        salvarSessao(dados.usuario)
        setMensagem({ tipo: 'sucesso', texto: `Bem-vindo(a), ${dados.usuario.nome}!` })
      } else {
        setMensagem({ tipo: 'erro', texto: dados.erro || 'Erro ao cadastrar usuário.' })
      }
    } catch {
      setMensagem({ tipo: 'erro', texto: 'Não foi possível conectar ao servidor Flask (http://localhost:5000).' })
    } finally {
      setCarregando(false)
    }
  }

  const realizarLogout = () => {
    localStorage.removeItem('usuario_ranch22')
    window.dispatchEvent(new Event('ranch22-auth-changed'))
    setUsuarioLogado(null)
    setEmail('')
    setSenha('')
    setNome('')
    setConfirmarSenha('')
    setMensagem({ tipo: 'sucesso', texto: 'Você saiu da sua conta.' })
  }

  return (
    <main className="pagina-autenticacao">
      <div className="card-login-vidro">
        {!usuarioLogado && (
          <div className="cabecalho-card-login">
            <span className="selo-login-country">RANCH 22 ACCOUNT</span>
            <h1>{modo === 'cadastro' ? 'Criar Nova Conta' : 'Acessar Conta'}</h1>
            <p>
              {modo === 'cadastro'
                ? 'Cadastre-se para comprar na Ranch 22'
                : 'Entre com seu e-mail e senha'}
            </p>
          </div>
        )}

        {mensagem.texto && (
          <div className={`alerta-login ${mensagem.tipo === 'sucesso' ? 'sucesso' : 'erro'}`} role="alert">
            <span>{mensagem.texto}</span>
            <button type="button" onClick={() => setMensagem({ tipo: '', texto: '' })} aria-label="Fechar">
              ✕
            </button>
          </div>
        )}

        {usuarioLogado ? (
          <div className="painel-minimalista">
            <div className="minimal-topo">
              <h2>{usuarioLogado.nome}</h2>
              <p>
                {usuarioLogado.email}
                {usuarioLogado.tipo === 'admin' ? ' • Administrador' : ''}
              </p>
            </div>

            <div className="minimal-links" role="navigation" aria-label="Ações da conta">
              <NavLink to="/PERFIL">
                <span>Meu Perfil</span>
                <span className="minimal-seta" aria-hidden="true">›</span>
              </NavLink>
              <NavLink to="/CARRINHO">
                <span>Meu Carrinho</span>
                <span className="minimal-seta" aria-hidden="true">›</span>
              </NavLink>
              {usuarioLogado.tipo === 'admin' && (
                <NavLink to="/cadastrar-produto" className="minimal-link-admin">
                  <span>Cadastrar Produtos</span>
                  <span className="minimal-seta" aria-hidden="true">›</span>
                </NavLink>
              )}
            </div>

            <button type="button" className="minimal-sair" onClick={realizarLogout}>
              Sair da conta
            </button>
          </div>
        ) : (
          <>
            <div className="abas-login" role="tablist">
              <button
                type="button"
                className={`aba-btn ${modo === 'login' ? 'ativa' : ''}`}
                onClick={() => mudarModo('login')}
              >
                Entrar
              </button>
              <button
                type="button"
                className={`aba-btn ${modo === 'cadastro' ? 'ativa' : ''}`}
                onClick={() => mudarModo('cadastro')}
              >
                Cadastre-se
              </button>
            </div>

            {modo === 'login' ? (
              <form className="formulario-login" onSubmit={submeterLogin}>
                <div className="campo-form-login">
                  <label htmlFor="login-email">E-mail *</label>
                  <input
                    id="login-email"
                    type="email"
                    placeholder="cliente@ranch22.com.br"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="campo-form-login">
                  <label htmlFor="login-senha">Senha *</label>
                  <div className="container-input-senha">
                    <input
                      id="login-senha"
                      type={mostrarSenha ? 'text' : 'password'}
                      placeholder="••••••"
                      value={senha}
                      onChange={(e) => setSenha(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="btn-mostrar-senha"
                      onClick={() => setMostrarSenha(!mostrarSenha)}
                      aria-label="Mostrar ou ocultar senha"
                    >
                      {mostrarSenha ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>

                <button type="submit" className="btn-submeter-login" disabled={carregando}>
                  {carregando ? 'Entrando...' : 'Entrar na Conta'}
                </button>
              </form>
            ) : (
              <form className="formulario-login" onSubmit={submeterCadastro}>
                <div className="campo-form-login">
                  <label htmlFor="cad-nome">Nome Completo (opcional)</label>
                  <input
                    id="cad-nome"
                    type="text"
                    placeholder="Seu nome completo"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                  />
                </div>

                <div className="campo-form-login">
                  <label htmlFor="cad-email">E-mail *</label>
                  <input
                    id="cad-email"
                    type="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="campo-form-login">
                  <label htmlFor="cad-senha">Senha (mín. 6 caracteres) *</label>
                  <input
                    id="cad-senha"
                    type={mostrarSenha ? 'text' : 'password'}
                    placeholder="Crie uma senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    required
                  />
                </div>

                <div className="campo-form-login">
                  <label htmlFor="cad-confirma">Confirmar Senha *</label>
                  <input
                    id="cad-confirma"
                    type={mostrarSenha ? 'text' : 'password'}
                    placeholder="Repita a senha"
                    value={confirmarSenha}
                    onChange={(e) => setConfirmarSenha(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn-submeter-login" disabled={carregando}>
                  {carregando ? 'Cadastrando...' : 'Finalizar Cadastro'}
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </main>
  )
}

export default Login
