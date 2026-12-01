import { NavLink } from 'react-router-dom'
import './Institucional.css'

function NaoEncontrada() {
  return (
    <main className="pagina-institucional">
      <div className="container-institucional" style={{ textAlign: 'center', padding: '48px 20px' }}>
        <div className="cabecalho-institucional">
          <span className="selo-institucional">ERRO 404</span>
          <h1>Página não encontrada</h1>
          <p>O endereço que você acessou não existe ou foi movido.</p>
        </div>

        <NavLink to="/" className="btn-institucional-acao" style={{ display: 'inline-block', marginTop: '12px' }}>
          Voltar para o Início
        </NavLink>
      </div>
    </main>
  )
}

export default NaoEncontrada
