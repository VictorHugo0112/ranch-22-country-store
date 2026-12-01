import { useContext } from 'react'
import CarrinhoContext from './CarrinhoContext'

export default function useCarrinho() {
  const carrinho = useContext(CarrinhoContext)

  if (!carrinho) {
    throw new Error('useCarrinho deve ser usado dentro de CarrinhoProvider.')
  }

  return carrinho
}
