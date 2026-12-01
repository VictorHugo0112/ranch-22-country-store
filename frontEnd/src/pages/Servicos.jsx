import { Link } from 'react-router-dom'
import './Institucional.css'

function Servicos() {
  return (
    <main className="pagina-institucional">
      <div className="container-institucional">
        <header className="cabecalho-institucional">
          <span className="selo-institucional">RANCH 22 COUNTRY STORE</span>
          <h1>Serviços</h1>
          <p>Uma ajuda para escolher e cuidar do seu estilo country.</p>
        </header>

        <div className="pilares-cards">
          <section className="card-pilar">
            <h2>Escolha de produtos</h2>
            <p>Tire suas dúvidas sobre roupas, botas, chapéus e acessórios antes de escolher suas peças.</p>
          </section>
          <section className="card-pilar">
            <h2>Tamanhos e cuidados</h2>
            <p>Peça orientações sobre medidas, conservação e limpeza para cuidar melhor dos seus produtos.</p>
          </section>
          <section className="card-pilar">
            <h2>Trocas e devoluções</h2>
            <p>Veja como entrar em contato e quais informações separar para solicitar atendimento.</p>
            <Link to="/TROCAS">Como solicitar uma troca</Link>
          </section>
        </div>

        <div className="chamada-rodape">
          <h2>Precisa de ajuda?</h2>
          <p>Fale com a Ranch 22 e tire suas dúvidas.</p>
          <Link className="btn-institucional-acao" to="/CONTATO">Entrar em contato</Link>
        </div>
      </div>
    </main>
  )
}

export default Servicos
