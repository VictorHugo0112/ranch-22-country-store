import { API_BASE } from '../utils/api'
import { categoriasProduto } from '../data/produtos'
import { useState, useEffect } from 'react'
import { 
  FaHorseHead, 
  FaWater, 
  FaSun, 
  FaWarehouse, 
  FaWhatsapp, 
  FaEnvelope, 
  FaClock, 
  FaMapMarkerAlt,
  FaTruck,
  FaExchangeAlt,
  FaCreditCard,
  FaHeadset
} from 'react-icons/fa'

import Carrossel from '../components/Carrossel'
import CardProduto from '../components/CardProduto'

function Inicio() {
  const [produtos, setProdutos] = useState([])
  const [avisoCatalogo, setAvisoCatalogo] = useState('Carregando produtos…')

  // Formulário de contato rápido da landing page
  const [formContato, setFormContato] = useState({
    nome: '',
    whatsapp: '',
    assunto: 'Dúvida sobre produtos',
    mensagem: ''
  })

  
  // Tenta sincronizar produtos com a API Flask (http://localhost:5000/api/produtos)
  useEffect(() => {
    let montado = true

    async function buscarProdutosBackend() {
      try {
        const resposta = await fetch(API_BASE + '/api/produtos', {
          headers: { 'Accept': 'application/json' }
        })
        if (!resposta.ok) throw new Error()
        const dados = await resposta.json()
        if (montado) {
          setProdutos(dados.filter(produto => produto.destaque === true))
          setAvisoCatalogo('')
        }
      } catch {
        if (montado) setAvisoCatalogo('Não foi possível carregar o catálogo.')
      }
    }

    buscarProdutosBackend()
    return () => { montado = false }
  }, [])

  const tratarEnvioContato = (e) => {
    e.preventDefault()
    if (!formContato.nome.trim()) return

    const texto = [
      `Olá! Meu nome é ${formContato.nome.trim()}.`,
      formContato.whatsapp.trim() && `WhatsApp para retorno: ${formContato.whatsapp.trim()}`,
      `Assunto: ${formContato.assunto}`,
      formContato.mensagem.trim()
    ].filter(Boolean).join('\n')
    window.open(linkWhatsApp(texto), '_blank', 'noopener,noreferrer')
  } 

  return (
    <main className="pagina-inicial">
      {/* 1. PRIMEIRO CARROSSEL — BANNER PRINCIPAL */}
      <section className="secao-banner-hero" aria-label="Banners principais">
        <Carrossel />
      </section>

      <section className="secao-cabecalho-vantagens">
        <div className="cabecalho-vantagens">
          <span className="subtitulo-destaque">VOCÊ ESTÁ NO LUGAR CERTO</span>
          <h2>Por que comprar com nós</h2>
          <p>
            Na Ranch 22, você encontra estilo country autêntico, produtos selecionados
            e atendimento preparado para cuidar de você em cada compra.
          </p>
        </div>

        <div className="container-vantagens">
          <div className="card-vantagem-item">
            <FaTruck className="icone-vantagem" />
            <div>
              <strong>Entrega Segura</strong>
              <span>Enviamos para todo o Brasil</span>
            </div>
          </div>
          <div className="card-vantagem-item">
            <FaExchangeAlt className="icone-vantagem" />
            <div>
              <strong>1ª Troca Grátis</strong>
              <span>Sem complicações em até 7 dias</span>
            </div>
          </div>
          <div className="card-vantagem-item">
            <FaCreditCard className="icone-vantagem" />
            <div>
              <strong>Até 10x no Cartão</strong>
              <span>Ou 5% de desconto no PIX</span>
            </div>
          </div>
          <div className="card-vantagem-item">
            <FaHeadset className="icone-vantagem" />
            <div>
              <strong>Atendimento Country</strong>
              <span>Suporte direto no WhatsApp</span>
            </div>
          </div>
        </div>
      </section>

      <section id="produtos-loja" className="secao-produtos-loja" aria-labelledby="titulo-produtos">
        <div className="cabecalho-secao-produtos">
          <h2 id="titulo-produtos">Produtos em destaque</h2>
        </div>

        {/* LISTAGEM DE CARDS DE PRODUTOS */}
        <div className="container-grid-produtos">
          {avisoCatalogo ? <p role="status">{avisoCatalogo}</p> : produtos.length === 0 ? (
            <div className="aviso-sem-produtos">
              <p>Nenhum produto em destaque no momento.</p>
            </div>
          ) : (
            <div className="cards">
              {produtos.map((item) => (
                <CardProduto
                  key={item.id}
                  id={item.id}
                  categorias={item.categorias ?? [item.categoria]}
                  imagem={item.imagem}
                  titulo={item.nome || item.titulo}
                  descricao={item.descricao}
                  preco={item.preco}
                  categoria={categoriasProduto(item).join(' • ')}
                  botão="Adicionar ao Carrinho"
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. SEÇÃO DE CUIDADOS COM SUAS ROUPAS COUNTRY (BASEADA NA SEÇÃO CUIDADOS DO SITE ANTIGO) */}
      <section id="cuidados-roupas" className="secao-cuidados-country" aria-labelledby="titulo-cuidados">
        <div className="conteudo-cuidados-header">
          <span className="selo-cuidados">DURABILIDADE & TRADIÇÃO</span>
          <h2 id="titulo-cuidados">Cuidados com suas Roupas e Peças Country</h2>
          <p>
            As peças da Ranch 22 são feitas com materiais de altíssima durabilidade. 
            Siga as recomendações de conservação para mantê-las com aspecto de novas por muitos anos:
          </p>
        </div>

        <div className="grid-cards-cuidados">
          {/* Card 1: Lavagem Correta */}
          <article className="card-cuidado-item">
            <div className="icone-cuidado-topo">
              <FaWater />
            </div>
            <h3>Lavagem Correta do Jeans & Camisas</h3>
            <p>
              Lave o jeans pesado e camisas bordadas sempre do avesso e em água fria. 
              Evite alvejantes abrasivos e seque sempre à sombra para não desbotar a coloração índigo original.
            </p>
          </article>

          {/* Card 2: Botas e Couro */}
          <article className="card-cuidado-item">
            <div className="icone-cuidado-topo">
              <FaHorseHead />
            </div>
            <h3>Conservação de Botas e Acessórios</h3>
            <p>
              Limpe o couro com escova de cerdas macias ou pano levemente úmido. 
              Aplique pomadas ou óleos hidratantes próprios para couro a cada 30 dias para evitar ressecamento e rachaduras.
            </p>
          </article>

          {/* Card 3: Chapéus de Feltro e Palha */}
          <article className="card-cuidado-item">
            <div className="icone-cuidado-topo">
              <FaSun />
            </div>
            <h3>Cuidados com Chapéus e Fivelas</h3>
            <p>
              Segure seu chapéu sempre pela copa ou aba com ambas as mãos. 
              Guarde em suportes ou descansos horizontais para não deformar a aba e nunca deixe exposto à umidade ou chuva intensa.
            </p>
          </article>

          {/* Card 4: Armazenamento e Durabilidade */}
          <article className="card-cuidado-item">
            <div className="icone-cuidado-topo">
              <FaWarehouse />
            </div>
            <h3>Armazenamento Adequado</h3>
            <p>
              Guarde jaquetas pesadas e cintos em cabides estruturados em locais arejados e livres de umidade. 
              Isso impede a formação de fungos no couro e preserva o alinhamento das costuras.
            </p>
          </article>
        </div>
      </section>

      {/* 5. SEÇÃO DE CONTATOS & ATENDIMENTO (FALE CONOSCO) */}
      <section id="contato-loja" className="secao-contato-landing" aria-labelledby="titulo-contato">
        <div className="container-contato-landing">
          <div className="textos-contato-loja">
            <span className="selo-contato">ESTAMOS AQUI PARA AJUDAR</span>
            <h2 id="titulo-contato">Fale com a Equipe Ranch 22</h2>
            <p>
              Tem dúvidas sobre tamanhos de botas, medidas de camisas ou prazos de entrega? 
              Entre em contato conosco e nossa equipe responderá com agilidade.
            </p>

            <div className="lista-infos-contato">
              <div className="item-info-contato">
                <FaMapMarkerAlt className="icone-info" />
                <div>
                  <strong>Endereço da Loja</strong>
                  <span>Av. Belo Horizonte, 555 — Martins, MG</span>
                </div>
              </div>



              <div className="item-info-contato">
                <FaEnvelope className="icone-info" />
                <div>
                  <strong>E-mail de Atendimento</strong>
                  <span>contato@ranch22.com.br</span>
                </div>
              </div>

              <div className="item-info-contato">
                <FaClock className="icone-info" />
                <div>
                  <strong>Horário de Funcionamento</strong>
                  <span>Segunda a Sexta: 08h às 18h | Sábados: 08h às 13h</span>
                </div>
              </div>
            </div>
          </div>

          <div className="form-contato-card">
            <h3>Envie uma Mensagem</h3>
            <p>Preencha os campos abaixo para iniciar um atendimento no WhatsApp</p>

            <form onSubmit={tratarEnvioContato}>
              <div className="campo-grupo">
                <label htmlFor="contato-nome">Nome Completo *</label>
                <input
                  id="contato-nome"
                  type="text"
                  required
                  
                  value={formContato.nome}
                  onChange={(e) => setFormContato({ ...formContato, nome: e.target.value })}
                />
              </div>

              <div className="campo-grupo">
                <label htmlFor="contato-whatsapp">WhatsApp com DDD</label>
                <input
                  id="contato-whatsapp"
                  type="tel"
                  
                  value={formContato.whatsapp}
                  onChange={(e) => setFormContato({ ...formContato, whatsapp: e.target.value })}
                />
              </div>

              <div className="campo-grupo">
                <label htmlFor="contato-assunto">Assunto</label>
                <select
                  id="contato-assunto"
                  value={formContato.assunto}
                  onChange={(e) => setFormContato({ ...formContato, assunto: e.target.value })}
                >
                  <option value="Dúvida sobre produtos">Dúvida sobre produtos</option>
                  <option value="Tamanho e medidas">Tamanho e medidas</option>
                  <option value="Status do pedido">Status do pedido</option>
                  <option value="Trocas e devoluções">Trocas e devoluções</option>
                  <option value="Outros assuntos">Outros assuntos</option>
                </select>
              </div>

              <div className="campo-grupo">
                <label htmlFor="contato-mensagem">Sua Mensagem</label>
                <textarea
                  id="contato-mensagem"
                  rows="3"
                  
                  value={formContato.mensagem}
                  onChange={(e) => setFormContato({ ...formContato, mensagem: e.target.value })}
                />
              </div>

              <button type="submit" className="btn-enviar-contato">
                <FaWhatsapp /> Continuar no WhatsApp
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Inicio
import { linkWhatsApp } from '../utils/whatsapp'
