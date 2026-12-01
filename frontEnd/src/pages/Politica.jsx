import { Link } from 'react-router-dom'
import './Institucional.css'

function Politica() {
  return (
    <main className="pagina-institucional">
      <div className="container-institucional">
        <header className="cabecalho-institucional">
          <span className="selo-institucional">RANCH 22 COUNTRY STORE</span>
          <h1>Política de privacidade</h1>
          <p>Informações sobre os dados utilizados neste site.</p>
        </header>

        <section className="bloco-conteudo-historia">
          <h2>Dados de cadastro</h2>
          <p>As telas de cadastro e login utilizam os dados informados para identificar sua conta e permitir o acesso ao site.</p>
          <h2>Informações no navegador</h2>
          <p>O site guarda informações da conta conectada e os itens do carrinho no armazenamento local do navegador, para manter esses dados ao atualizar a página.</p>
          <h2>Formulário de contato</h2>
          <p>O formulário desta página de contato é demonstrativo. Os campos são usados apenas na tela e não são enviados nem salvos ao simular o envio.</p>
          <h2>Links externos</h2>
          <p>Ao abrir links para redes sociais ou WhatsApp, você acessa outros serviços, que possuem suas próprias políticas de privacidade.</p>
          <h2>Dúvidas sobre seus dados</h2>
          <p>Para pedir informações sobre seus dados ou solicitar uma alteração, utilize os canais disponíveis na página de contato.</p>
          <Link to="/CONTATO">Acessar a página de contato</Link>
        </section>
      </div>
    </main>
  )
}

export default Politica
