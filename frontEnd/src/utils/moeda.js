export function converterPreco(preco) {
  if (typeof preco === 'number') {
    return preco
  }

  const centavos = preco.replace(/\D/g, '')
  return Number(centavos) / 100
}

export function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })
}
