import { CATEGORIAS_LOJA } from './produtos'

export const departamentos = [
  { id: 'masculino', nome: 'Masculino', rota: '/MASCULINO', filtros: CATEGORIAS_LOJA },
  { id: 'feminino', nome: 'Feminino', rota: '/FEMININO', filtros: CATEGORIAS_LOJA },
  {
    id: 'acessorios', nome: 'Acessórios', rota: '/acessorios',
    filtros: [
      CATEGORIAS_LOJA[0],
      { id: 'masculino', nome: 'Masculino' },
      { id: 'feminino', nome: 'Feminino' },
      ...CATEGORIAS_LOJA.filter(c => ['chapeus', 'botas'].includes(c.id))
    ]
  }
]

export function rotaFiltro(departamento, tipo) {
  return departamento.rota + (tipo === 'todos' ? '' : '?tipo=' + tipo)
}
