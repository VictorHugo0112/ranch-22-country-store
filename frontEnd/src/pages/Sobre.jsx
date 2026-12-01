import './Institucional.css'

function Sobre() {
  return (
    <main className="pagina-institucional">
      <div className="container-institucional">
        <header className="cabecalho-institucional">
          <span className="selo-institucional">RANCH 22 COUNTRY STORE</span>
          <h1>Sobre nós</h1>
          <p>O estilo country faz parte da nossa história.</p>
        </header>

        <section className="bloco-conteudo-historia">
          <h2>Conheça a Ranch 22</h2>
          <p>
            A Ranch 22 é uma loja de moda country para quem gosta de conforto,
            personalidade e tradição. Aqui você encontra roupas, botas, chapéus
            e acessórios para o dia a dia e para os seus momentos especiais.
          </p>
          <p>
            Nossa proposta é reunir o estilo do campo com peças que também
            combinam com a cidade, sempre com um atendimento próximo de você.
          </p>
        </section>

        <section className="bloco-conteudo-historia">
          <h2>Nosso compromisso</h2>
          <p>
            Ajudar você a encontrar peças que combinem com seu estilo, com
            informações claras sobre os produtos e atenção em cada atendimento.
          </p>
        </section>
      </div>
    </main>
  )
}

export default Sobre
