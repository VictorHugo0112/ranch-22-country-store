import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { converterPreco, formatarMoeda } from './moeda.js'

describe('Utilitários de moeda', () => {
  it('converte string formatada em número', () => {
    assert.equal(converterPreco('R$ 900,00'), 900)
    assert.equal(converterPreco('R$ 1.500,50'), 1500.5)
    assert.equal(converterPreco(250), 250)
  })

  it('formata número no padrão BRL', () => {
    const formatado = formatarMoeda(900)
    assert.match(formatado, /R\$\s*900,00/)
  })
})
