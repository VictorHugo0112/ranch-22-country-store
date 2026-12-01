import { Link } from 'react-router-dom'
import './Institucional.css'

function Trocas() {
  return (
    <main className="pagina-institucional">
      <div className="container-institucional">
        <header className="cabecalho-institucional">
          <span className="selo-institucional">RANCH 22 COUNTRY STORE</span>
          <h1>Trocas e devoluções</h1>
          <p>Veja como solicitar ajuda com um produto.</p>
        </header>

        <section className="bloco-conteudo-historia">
          <h2>Como solicitar</h2>
          <ol className="lista-institucional">
            <li><strong>Entre em contato.</strong> Informe o número do pedido, o produto e o motivo da solicitação.</li>
            <li><strong>Explique o que aconteceu.</strong> Se houver um defeito ou item diferente do pedido, descreva o problema e separe fotos.</li>
            <li><strong>Aguarde as orientações.</strong> Combine os próximos passos com o atendimento antes de enviar o produto.</li>
          </ol>
        </section>

        <section className="bloco-conteudo-historia">
          <h2>O que separar para o atendimento</h2>
          <ul className="lista-institucional">
            <li>Número do pedido ou comprovante de compra.</li>
            <li>Nome do produto e tamanho, quando houver.</li>
            <li>Descrição do motivo da troca ou devolução.</li>
          </ul>
          <p>Consulte o atendimento para confirmar os prazos e as condições aplicáveis ao seu pedido.</p>
          <Link className="btn-institucional-acao" to="/CONTATO">Falar com o atendimento</Link>
        </section>
      </div>
    </main>
  )
}

export default Trocas
