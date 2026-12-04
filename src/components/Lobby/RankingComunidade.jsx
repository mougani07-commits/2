import { useState, useEffect } from "react"

const calcularPontuacao = (vitorias) => {
  return 100 * vitorias + 50
}

const ordenarRanking = (jogadores) => {
  return [...jogadores].sort((a, b) => {
    return calcularPontuacao(b.vitorias) - calcularPontuacao(a.vitorias)
  })
}

const RankingComunidade = () => {

  const [jogadores, setJogadores] = useState([])

  useEffect(() => {
    const buscarRanking = async () => {
      const resposta = await fetch('/data/JogadorVitorias.json')
      const dados = await resposta.json()
      
      setJogadores(ordenarRanking(dados))
    }

    buscarRanking()
  }, [])

  return (
    <section className="h-full rounded-2xl bg-[#17171e] p-4" aria-labelledby="titulo-ranking">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
        <div><h2 id="titulo-ranking" className="mb-1 text-lg font-medium">Ranking da Comunidade</h2></div>
      </div>
      <ol className="m-0 list-none p-0" aria-label="Jogadores ordenados por pontuação">
        {jogadores.map((jogador, index) => (
          <li
            key={jogador.nome}
            className={`flex items-center gap-3 py-3 ${index !== jogadores.length - 1
                ? 'border-b border-[rgba(198,107,255,.16)]'
                : ''
              }`}
          >
            <span
              aria-label={`Posição ${index + 1}`}
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#7724c833] text-sm font-semibold text-[#e2c6ff]"
            >
              {index + 1}
            </span>

            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-medium">{jogador.nome}</h3>
              <p className="text-sm text-white/50">
                {jogador.vitorias} vitórias
              </p>
            </div>

            <strong className="whitespace-nowrap text-sm text-[#d9b4ff]">
              {calcularPontuacao(jogador.vitorias).toLocaleString('pt-BR')} pts
            </strong>
          </li>
        ))}</ol>
    </section>
  )
}

export default RankingComunidade
