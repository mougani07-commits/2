import { Link } from 'react-router-dom'

const temaDosJogos = {
  fc: {
    icone: 'bg-[#24d67e1f] text-[#62efa4]',
    cartao: 'bg-[radial-gradient(ellipse_at_18%_20%,rgba(39,148,83,.16),transparent_50%)]',
    sigla: 'bg-[linear-gradient(135deg,rgba(36,214,126,.28),rgba(8,10,14,.92))] text-[#8fffc3] shadow-[0_0_18px_rgba(36,214,126,.16)]',
  },
  cs: {
    icone: 'bg-[#ffa41c1f] text-[#ffc04d]',
    cartao: 'bg-[radial-gradient(ellipse_at_80%_15%,rgba(164,104,36,.14),transparent_50%)]',
    sigla: 'bg-[linear-gradient(135deg,rgba(255,164,28,.3),rgba(8,10,14,.92))] text-[#ffd27a] shadow-[0_0_18px_rgba(255,164,28,.16)]',
  },
  valorant: {
    icone: 'bg-[#ff345f1f] text-[#ff6682]',
    cartao: 'bg-[radial-gradient(ellipse_at_80%_15%,rgba(182,28,69,.14),transparent_50%)]',
    sigla: 'bg-[linear-gradient(135deg,rgba(255,52,95,.3),rgba(8,10,14,.92))] text-[#ff9baa] shadow-[0_0_18px_rgba(255,52,95,.18)]',
  },
}

const LobbiesSugeridos = ({ jogos, botaoLobby }) => {
  if (!botaoLobby) return null

  return (
    <>
      {jogos.map((jogo) => {
        const tema = temaDosJogos[jogo.tema] || temaDosJogos.fc

        return (
          <section key={jogo.id} id={jogo.id} className="mb-4 pb-5" aria-labelledby={`${jogo.id}-title`}>
            <div className="mb-3 flex items-center gap-3 max-sm:gap-[.6rem]">
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-[1.4rem] ${tema.icone}`} aria-hidden="true">
                {jogo.icone}
              </span>
              <div className="min-w-0">
                <h2 id={`${jogo.id}-title`} className="text-lg font-semibold max-sm:text-base">{jogo.nome}</h2>
                <p className="text-sm text-[#aaaaaa] max-sm:text-xs">{jogo.descricao}</p>
              </div>
              <span className="ml-auto shrink-0 text-xs text-[#aaaaaa]">{jogo.quantidadeLobbies} lobbies</span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3">
              {jogo.salas.map((sala) => (
                <article key={sala.id} className="revelar-ao-rolar">
                  <div className={`flex min-h-[172px] flex-col rounded-2xl bg-[#17171e] p-4 ${tema.cartao}`}>
                    <span className={`grid h-10 w-10 place-items-center rounded-xl  text-xs font-bold ${tema.sigla}`} aria-label={`Ícone de ${jogo.nome}`}>
                      {jogo.sigla}
                    </span>
                    <h3 className="mt-3 text-[.95rem]">{sala.nome}</h3>
                    <p className="my-2 text-xs text-[#d1cce3]">{sala.jogadores}/{sala.capacidade} jogadores</p>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
                      <span className="text-xs text-[#d2b3ff]">{sala.categoria} · {sala.plataforma}</span>
                      <div className="flex" aria-label={`${sala.participantes.length} participantes`}>
                        {sala.participantes.map((participante, index) => (
                          <span
                            key={`${sala.id}-${participante}-${index}`}
                            className={`grid h-6 w-6 place-items-center rounded-full bg-[#685b80] text-xs ${index ? '-ml-1' : ''}`}
                            aria-hidden="true"
                          >
                            {participante}
                          </span>
                        ))}
                      </div>
                      <Link to={botaoLobby.destino} className="rounded bg-[#a020f0] px-2 py-1 text-xs text-white transition-colors hover:bg-[#8a1bd1]">
                        {botaoLobby.rotulo} →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )
      })}
    </>
  )
}

export default LobbiesSugeridos
