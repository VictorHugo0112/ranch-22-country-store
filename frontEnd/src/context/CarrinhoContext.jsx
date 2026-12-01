import { useEffect, useState } from 'react'
import CarrinhoContext from './CarrinhoContext.js'
import { converterPreco } from '../utils/moeda'

const CARRINHO_STORAGE_KEY = 'ranch22_carrinho'

function carregarCarrinhoSalvo() {
  try {
    const salvo = localStorage.getItem(CARRINHO_STORAGE_KEY)
    if (!salvo) return []
    const parsed = JSON.parse(salvo)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function CarrinhoProvider({ children }) {
  const [itens, setItens] = useState(carregarCarrinhoSalvo)

  useEffect(() => {
    try {
      localStorage.setItem(CARRINHO_STORAGE_KEY, JSON.stringify(itens))
    } catch {
      // Ignora erro caso o localStorage esteja indisponível ou cheio
    }
  }, [itens])

  function adicionarItem(produto, quantidade = 1) {
    const preco = converterPreco(produto.preco)
    const id = produto.tamanho
      ? JSON.stringify([produto.id, preco, produto.tamanho])
      : `${produto.titulo}-${preco}`
    const item = { ...produto, id, preco, quantidade }

    setItens((itensAtuais) => {
      const itemExistente = itensAtuais.find((itemAtual) => itemAtual.id === id)

      if (itemExistente) {
        return itensAtuais.map((itemAtual) =>
          itemAtual.id === id
            ? { ...itemAtual, quantidade: itemAtual.quantidade + quantidade }
            : itemAtual
        )
      }

      return [...itensAtuais, item]
    })
  }

  function alterarQuantidade(id, variacao) {
    setItens((itensAtuais) =>
      itensAtuais.map((item) =>
        item.id === id
          ? { ...item, quantidade: Math.max(1, item.quantidade + variacao) }
          : item
      )
    )
  }

  function removerItem(id) {
    setItens((itensAtuais) => itensAtuais.filter((item) => item.id !== id))
  }

  const totalItens = itens.reduce((total, item) => total + item.quantidade, 0)
  const totalPreco = itens.reduce(
    (total, item) => total + item.preco * item.quantidade,
    0
  )

  return (
    <CarrinhoContext.Provider
      value={{
        itens,
        adicionarItem,
        alterarQuantidade,
        removerItem,
        totalItens,
        totalPreco
      }}
    >
      {children}
    </CarrinhoContext.Provider>
  )
}
