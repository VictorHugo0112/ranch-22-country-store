const conversaLoja = 'https://wa.me/553497769103'

export function linkWhatsApp(mensagem = '') {
  return mensagem ? conversaLoja + '?text=' + encodeURIComponent(mensagem) : conversaLoja
}
