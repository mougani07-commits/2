const AcoesRapidas = () => {
  return (
    <section className="h-full rounded-2xl bg-[#17171e] p-4" aria-labelledby="titulo-acoes-rapidas">
      <h2 id="titulo-acoes-rapidas" className="mb-3 flex items-center gap-2 text-base font-medium"><span className="text-[#c66bff]" aria-hidden="true">ϟ</span>Ações rápidas</h2>
      <div className="flex flex-col">
        <div className="flex items-center gap-[.7rem] rounded-lg py-[.6rem]"><span className="grid h-[2.3rem] w-[2.3rem] shrink-0 place-items-center rounded-full bg-[#7724c833] text-xl text-[#c66bff]" aria-hidden="true">＋</span><span className="flex min-w-0 flex-1 flex-col"><strong className="text-[.8rem] font-medium">Criar um lobby</strong><small className="text-[.68rem] text-[#aaaaaa]">Disponível em breve</small></span><span className="text-xs text-[#81759f]" aria-hidden="true">›</span></div>
        <div className="flex items-center gap-[.7rem] rounded-lg py-[.6rem]"><span className="grid h-[2.3rem] w-[2.3rem] shrink-0 place-items-center rounded-full bg-[#7724c833] text-xl text-[#c66bff]" aria-hidden="true">⌕</span><span className="flex min-w-0 flex-1 flex-col"><strong className="text-[.8rem] font-medium">Buscar jogadores</strong><small className="text-[.68rem] text-[#aaaaaa]">Disponível em breve</small></span><span className="text-xs text-[#81759f]" aria-hidden="true">›</span></div>
        <div className="flex items-center gap-[.7rem] rounded-lg py-[.6rem]"><span className="grid h-[2.3rem] w-[2.3rem] shrink-0 place-items-center rounded-full bg-[#7724c833] text-xl text-[#c66bff]" aria-hidden="true">▦</span><span className="flex min-w-0 flex-1 flex-col"><strong className="text-[.8rem] font-medium">Explorar lobbies</strong><small className="text-[.68rem] text-[#aaaaaa]">Veja grupos por jogo</small></span><span className="text-xs text-[#81759f]" aria-hidden="true">›</span></div>
      </div>
    </section>
  )
}

export default AcoesRapidas
