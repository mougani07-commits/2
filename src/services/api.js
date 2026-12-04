// Endereço da API simulada (json-server). Para trocar de servidor no futuro, mude só aqui.
const API_URL = 'http://localhost:3000'

// Função base: faz o fetch, confere se deu certo e devolve o JSON
const buscar = async (caminho) => {
  const resposta = await fetch(`${API_URL}${caminho}`)

  if (!resposta.ok) {
    throw new Error(`Erro ${resposta.status} ao buscar ${caminho}`)
  }

  return resposta.json()
}

export const buscarJogadores = () => buscar('/jogadores')

export const buscarEstatisticas = () => buscar('/estatisticas')

// Junta cada estatística ao jogador dono dela (pelo jogadorId)
export const buscarEstatisticasComJogador = async () => {
  const [jogadores, estatisticas] = await Promise.all([
    buscarJogadores(),
    buscarEstatisticas(),
  ])

  return estatisticas.map((estatistica) => ({
    ...estatistica,
    nick: jogadores.find((jogador) => jogador.id === estatistica.jogadorId)?.nick ?? 'Desconhecido',
  }))
}