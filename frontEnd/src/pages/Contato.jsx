import { useState } from 'react'
import './Institucional.css'

function Contato() {
  const [mensagem, setMensagem] = useState('')

  function simularEnvio(evento) {
    evento.preventDefault()
    setMensagem('Demonstração concluída! Nenhuma mensagem foi enviada ou salva.')
  }

  return (
    <main className="pagina-institucional">
      <div className="container-institucional">
        <header className="cabecalho-institucional">
          <span className="selo-institucional">RANCH 22 COUNTRY STORE</span>
          <h1>Contato</h1>
          <p>Tem alguma dúvida? Fale com a gente.</p>
        </header>

        <div className="grid-contato">
          <section className="bloco-conteudo-historia">
            <h2>Nossos canais</h2>
            <p>Para informações sobre produtos, tamanhos ou trocas, utilize os contatos abaixo.</p>
            <h3>WhatsApp</h3>
            <a href="https://wa.me/5534999998888" target="_blank" rel="noopener noreferrer">(34) 99999-8888</a>
            <h3>E-mail</h3>
            <a href="mailto:contato@ranch22.com.br">contato@ranch22.com.br</a>
          </section>

          <section className="formulario-contato-card">
            <h2>Escreva uma mensagem</h2>
            <p>Formulário demonstrativo, sem envio de mensagens.</p>
            <form onSubmit={simularEnvio} onChange={() => setMensagem('')}>
              <div className="campo-institucional">
                <label htmlFor="contato-nome">Nome</label>
                <input id="contato-nome" name="nome" autoComplete="name" placeholder="Seu nome" required maxLength={100} />
              </div>
              <div className="campo-institucional">
                <label htmlFor="contato-email">E-mail</label>
                <input id="contato-email" name="email" type="email" autoComplete="email" placeholder="seu@email.com" required maxLength={254} />
              </div>
              <div className="campo-institucional">
                <label htmlFor="contato-assunto">Assunto</label>
                <select id="contato-assunto" name="assunto" defaultValue="" required>
                  <option value="" disabled>Selecione um assunto</option>
                  <option value="produtos">Dúvida sobre produtos</option>
                  <option value="trocas">Trocas e devoluções</option>
                  <option value="outros">Outros assuntos</option>
                </select>
              </div>
              <div className="campo-institucional">
                <label htmlFor="contato-mensagem">Mensagem</label>
                <textarea id="contato-mensagem" name="mensagem" rows={5} placeholder="Como podemos ajudar?" required maxLength={2000} />
              </div>
              <button className="btn-institucional-acao" type="submit">Enviar mensagem</button>
              <p className="mensagem-contato" role="status">{mensagem}</p>
            </form>
          </section>
        </div>
      </div>
    </main>
  )
}

export default Contato
