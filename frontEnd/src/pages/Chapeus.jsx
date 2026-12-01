import { API_BASE } from '../utils/api'
import { useState, useEffect } from 'react'
import CardProduto from '../components/CardProduto'

function Chapeus() {
  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    fetch(API_BASE + '/api/produtos?categoria=chapeus')
      .then(res => res.json())
      .then(dados => {
        setProdutos(dados)
        setCarregando(false)
      })
      .catch(erro => {
        console.error('Erro ao buscar chapéus:', erro)
        setCarregando(false)
      })
  }, [])

  return (
    <main>
      <section>
        <div className="thebest">
          <h2>CATÁLOGO DE CHAPÉUS</h2>
          <h3>
            Os melhores chapéus <br />
            <span className="COUNTRY">COUNTRY</span>
          </h3>

          <section>
            <div className="cards">
              {carregando ? (
                <p>Carregando produtos...</p>
              ) : produtos.length > 0 ? (
                produtos.map((produto) => (
                  <CardProduto key={produto.id}
                    id={produto.id}
                    categorias={produto.categorias ?? [produto.categoria]}
                    imagem={produto.imagem}
                    titulo={produto.nome}
                    descricao={produto.descricao}
                    preco={produto.preco}
                    botão="Comprar agora"
                  />
                ))
              ) : (
                <p>Nenhum produto cadastrado nesta categoria.</p>
              )}
            </div>
          </section>
        </div>
      </section>
    </main>
  )
}

export default Chapeus
