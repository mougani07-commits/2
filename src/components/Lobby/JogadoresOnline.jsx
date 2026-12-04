const JogadoresOnline = () => {
  return (
    <section className="h-full rounded-2xl bg-[#17171e] p-4" aria-labelledby="titulo-jogadores-online">
      <div className="mb-4 flex items-center justify-between"><h2 id="titulo-jogadores-online" className="flex items-center gap-2 text-base font-medium"><span className="h-2 w-2 rounded-full bg-[#4ce39b] shadow-[0_0_9px_#4ce39b99]" aria-hidden="true" />Jogadores online</h2><span className="text-sm text-[#bdb5d7]">128</span></div>
      <ul className="m-0 flex list-none flex-col gap-3 p-0">
        <li className="flex min-w-0 items-center gap-[.6rem]"><span className="grid h-[2.15rem] w-[2.15rem] shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#236a73,#1b273f)] text-xs font-semibold">Z</span><span className="flex min-w-0 flex-1 flex-col leading-[1.35]"><strong className="text-[.8rem] font-medium">zNinja</strong><span className="truncate text-[.68rem] text-[#aaaaaa]">Jogando CS2</span></span><span className="text-base text-[#b8a0e7]" aria-hidden="true">⊕</span></li>
        <li className="flex min-w-0 items-center gap-[.6rem]"><span className="grid h-[2.15rem] w-[2.15rem] shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#6d42a0,#25223c)] text-xs font-semibold">L</span><span className="flex min-w-0 flex-1 flex-col leading-[1.35]"><strong className="text-[.8rem] font-medium">Lukz</strong><span className="truncate text-[.68rem] text-[#aaaaaa]">No lobby - EA FC</span></span><span className="text-base text-[#b8a0e7]" aria-hidden="true">⌘</span></li>
        <li className="flex min-w-0 items-center gap-[.6rem]"><span className="grid h-[2.15rem] w-[2.15rem] shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#a33a51,#292139)] text-xs font-semibold">M</span><span className="flex min-w-0 flex-1 flex-col leading-[1.35]"><strong className="text-[.8rem] font-medium">M4thz</strong><span className="truncate text-[.68rem] text-[#aaaaaa]">Jogando Valorant</span></span><span className="text-base text-[#b8a0e7]" aria-hidden="true">ϟ</span></li>
        <li className="flex min-w-0 items-center gap-[.6rem]"><span className="grid h-[2.15rem] w-[2.15rem] shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#28765b,#20283c)] text-xs font-semibold">C</span><span className="flex min-w-0 flex-1 flex-col leading-[1.35]"><strong className="text-[.8rem] font-medium">CarolFPS</strong><span className="truncate text-[.68rem] text-[#aaaaaa]">Online agora</span></span><span className="text-base text-[#b8a0e7]" aria-hidden="true">+</span></li>
        <li className="flex min-w-0 items-center gap-[.6rem]"><span className="grid h-[2.15rem] w-[2.15rem] shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#9a642d,#282039)] text-xs font-semibold">G</span><span className="flex min-w-0 flex-1 flex-col leading-[1.35]"><strong className="text-[.8rem] font-medium">iTzGabs</strong><span className="truncate text-[.68rem] text-[#aaaaaa]">No lobby - CS2</span></span><span className="text-base text-[#b8a0e7]" aria-hidden="true">⊕</span></li>
      </ul>
      <div className="mt-3 inline-flex items-center gap-1 text-[.8rem] text-[#c8a9ff]">Jogadores em breve <span aria-hidden="true">›</span></div>
    </section>
  )
}

export default JogadoresOnline
