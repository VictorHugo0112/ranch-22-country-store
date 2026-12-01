export const CATEGORIAS_LOJA = [
  { id: 'todos', nome: 'Todas as Peças' },
  { id: 'camisas', nome: 'Camisas' },
  { id: 'botas', nome: 'Botas' },
  { id: 'jaquetas', nome: 'Jaquetas' },
  { id: 'calcas', nome: 'Calças' },
  { id: 'chapeus', nome: 'Chapéus' },
  { id: 'acessorios', nome: 'Acessórios' },
  { id: 'outros', nome: 'Outros' }
]

export function categoriasProduto(produto) {
  return (produto.categorias ?? [produto.categoria]).filter(Boolean).map(c => c.trim().toLowerCase())
}

export function tamanhosProduto(produto) {
  const categorias = categoriasProduto(produto)
  if (categorias.includes('calcas')) return ['34', '36', '38', '40', '42', '44', '46', '48', '50', '52']
  if (categorias.some(c => ['camisas', 'jaquetas'].includes(c))) return ['PP', 'P', 'M', 'G', 'GG', 'XG']
  return []
}
