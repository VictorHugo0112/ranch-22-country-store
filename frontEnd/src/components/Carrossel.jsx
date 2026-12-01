import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'

import banner1 from '../assets/banners/banner1.webp'
import banner2 from '../assets/banners/banner2.webp'
import banner4 from '../assets/banners/banner4.webp'

const BANNERS = [
  {
    imagem: banner1,
    titulo: 'ESTILO QUE VEM DO CAMPO',
    texto: 'Vista sua essência. Viva a autenticidade e a tradição do universo country.',
    nomeLink: 'VER COLEÇÃO MASCULINA',
    link: '/MASCULINO'
  },
  {
    imagem: banner2,
    titulo: 'ELEGÂNCIA COM ALMA COUNTRY',
    texto: 'Peças femininas exclusivas para quem carrega a força do campo no coração.',
    nomeLink: 'VER COLEÇÃO FEMININA',
    link: '/FEMININO'
  },
  {
    imagem: banner4,
    titulo: 'DESTAQUES DO RANCHO',
    texto: 'Descubra os produtos mais vendidos e premiados da nossa loja.',
    nomeLink: 'CONFERIR PRODUTOS',
    link: '/#produtos-loja'
  }
]

function Carrossel() {
  const [atual, setAtual] = useState(0)
  const [estaPausado, setEstaPausado] = useState(false)

  const proxima = () => {
    if (atual === BANNERS.length - 1) {
      setAtual(0)
    } else {
      setAtual(atual + 1)
    }
  }

  const anterior = () => {
    if (atual === 0) {
      setAtual(BANNERS.length - 1)
    } else {
      setAtual(atual - 1)
    }
  }

  useEffect(() => {
    if (estaPausado) return

    const timer = setInterval(() => {
      setAtual((indice) => (indice === BANNERS.length - 1 ? 0 : indice + 1))
    }, 5500)

    return () => clearInterval(timer)
  }, [estaPausado])

  const bannerAtual = BANNERS[atual]

  return (
    <div
      className="carrossel"
      onMouseEnter={() => setEstaPausado(true)}
      onMouseLeave={() => setEstaPausado(false)}
      aria-roledescription="carousel"
      aria-label="Destaques da Ranch 22"
    >
      <button
        type="button"
        className="seta esquerda"
        onClick={anterior}
        aria-label="Banner anterior"
      >
        ❮
      </button>

      <button
        type="button"
        className="seta direita"
        onClick={proxima}
        aria-label="Próximo banner"
      >
        ❯
      </button>

      <div
        className="banner"
        style={{
          backgroundImage: `url(${bannerAtual.imagem})`,
          backgroundPosition: 'center',
          transition: 'background-image 0.6s ease-in-out'
        }}
      >
        <div className="conteudo-banner">
          <h1>{bannerAtual.titulo}</h1>
          <p>{bannerAtual.texto}</p>
          <br />
          <NavLink className="Coleção" to={bannerAtual.link}>
            {bannerAtual.nomeLink}
          </NavLink>
        </div>
      </div>

      <div className="bolinhas">
        {BANNERS.map((_, index) => (
          <button
            type="button"
            key={index}
            className={atual === index ? 'bolinha ativa' : 'bolinha'}
            onClick={() => setAtual(index)}
            aria-label={`Ir para banner ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default Carrossel
