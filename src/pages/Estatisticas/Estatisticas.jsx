import { useEffect, useState } from 'react'
import Sidebar from '../../components/Lobby/Sidebar'
import Footer from '../../components/Footer'
import { buscarEstatisticasComJogador } from '../../services/api'

const jogos = [
  { id: 'fc', nome: 'EA SPORTS FC' },
  { id: 'cs', nome: 'Counter-Strike 2' },
  { id: 'valorant', nome: 'Valorant' },
]

const taxaDeVitoria = (e) => Math.round((e.vitorias / e.partidas) * 100)

const Estatisticas = () => {
  const [estatisticas, setEstatisticas] = useState([])
  const [jogoAtivo, setJogoAtivo] = useState('fc')
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(false)

  useEffect(() => {
    const carregar = async () => {
      try {
        const dados = await buscarEstatisticasComJogador()
        setEstatisticas(dados)
      } catch {
        setErro(true)
      } finally {
        setCarregando(false)
      }
    }

    carregar()
  }, [])

  // Só o jogo da aba ativa, do que mais jogou para o que menos jogou
  const doJogo = estatisticas
    .filter((e) => e.jogo === jogoAtivo)
    .sort((a, b) => b.horasJogadas - a.horasJogadas)

  const melhores = doJogo.slice(0, 3)

  return (
    <div className="fundo-lobby min-h-screen text-[#f7f4ff]">
      <Sidebar />

      <div className="flex min-h-screen flex-col xl:ml-[220px]">
        <main className="w-full flex-1 px-3 py-6 md:px-6">
          <div className="mx-auto max-w-[1100px]">
            <h1 className="mb-1 text-2xl font-semibold">Estatísticas dos jogadores</h1>
            <p className="mb-5 text-sm text-[#aaaaaa]">Rank e horas jogadas por jogo</p>

            {/* Abas por jogo */}
            <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Jogos">
              {jogos.map((jogo) => (
                <button
                  key={jogo.id}
                  role="tab"
                  aria-selected={jogoAtivo === jogo.id}
                  onClick={() => setJogoAtivo(jogo.id)}
                  className={`rounded-lg px-4 py-2 text-sm transition-colors ${
                    jogoAtivo === jogo.id
                      ? 'bg-[#7414c8] text-white'
                      : 'bg-[#17171e] text-[#c5bfdc] hover:bg-[#8e19f622]'
                  }`}
                >
                  {jogo.nome}
                </button>
              ))}
            </div>

            {carregando && <p className="text-[#c5bfdc]">Carregando estatísticas...</p>}

            {erro && (
              <p className="rounded-xl bg-[#17171e] p-4 text-[#ff9baa]">
                Não foi possível carregar os dados. Confira se a API está rodando (npm run api).
              </p>
            )}

            {!carregando && !erro && (
              <>
                {/* Cards dos 3 que mais jogaram */}
                <div className="mb-6 grid grid-cols-1 gap-3 md:grid-cols-3">
                  {melhores.map((e, i) => (
                    <article key={e.id} className="rounded-2xl bg-[#17171e] p-4">
                      <p className="text-xs font-semibold uppercase tracking-[.12em] text-[#c66bff]">
                        #{i + 1} em horas
                      </p>
                      <h2 className="mt-1 text-lg font-medium">{e.nick}</h2>
                      <p className="text-sm text-white/60">{e.rank}</p>
                      <p className="mt-2 text-sm text-[#d9b4ff]">
                        {e.horasJogadas.toLocaleString('pt-BR')} h jogadas
                      </p>
                    </article>
                  ))}
                </div>

                {/* Tabela completa */}
                <div className="overflow-x-auto rounded-2xl bg-[#17171e] p-4">
                  <table className="w-full min-w-[520px] text-left text-sm">
                    <thead className="text-xs uppercase tracking-[.08em] text-[#aaaaaa]">
                      <tr>
                        <th className="py-2">Jogador</th>
                        <th className="py-2">Rank</th>
                        <th className="py-2">Horas</th>
                        <th className="py-2">Partidas</th>
                        <th className="py-2">Vitórias</th>
                      </tr>
                    </thead>
                    <tbody>
                      {doJogo.map((e) => (
                        <tr key={e.id} className="border-t border-[rgba(198,107,255,.16)]">
                          <td className="py-3 font-medium">{e.nick}</td>
                          <td className="py-3">{e.rank}</td>
                          <td className="py-3">{e.horasJogadas.toLocaleString('pt-BR')} h</td>
                          <td className="py-3">{e.partidas}</td>
                          <td className="py-3">{e.vitorias} ({taxaDeVitoria(e)}%)</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {doJogo.length === 0 && (
                    <p className="py-4 text-[#aaaaaa]">Nenhum jogador com estatísticas neste jogo.</p>
                  )}
                </div>
              </>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default Estatisticas