import { Link, NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
    <aside className="fixed inset-y-0 left-0 z-[1020] hidden h-screen w-[220px] flex-col border-r border-[rgba(198,107,255,.16)] bg-[#09090c] p-2 text-white xl:flex">
      <Link to="/" className="mb-3 flex shrink-0 flex-col items-center text-white" aria-label="SquadHub"><img className="h-auto w-[84px] max-w-full object-contain p-2" src="/imagens/logo-squadhub.png" alt="SquadHub" /></Link>
      <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-color:rgba(198,107,255,.16)_transparent] [scrollbar-width:thin]" aria-label="Navegação principal">
        <div className="mt-2 flex flex-col gap-2">
          <span className="block px-3 py-1 text-[.65rem] font-semibold tracking-[.1em] text-[#aaaaaa]">NAVEGAÇÃO</span>
          <NavLink to="/" end className="flex items-center gap-[.7rem] rounded-[.65rem] px-3 py-[.6rem] text-sm text-[#c5bfdc] transition-colors hover:bg-[#8e19f622] hover:text-white"><span className="w-[1.1rem] text-center" aria-hidden="true">⌂</span>Home</NavLink>
          <NavLink to="/lobby" className="flex items-center gap-[.7rem] rounded-[.65rem] bg-[#7414c8] px-3 py-[.6rem] text-sm text-white transition-colors hover:brightness-110"><span className="w-[1.1rem] text-center" aria-hidden="true">⌘</span>Lobby</NavLink>
          <NavLink to="/estatisticas" className="flex items-center gap-[.7rem] rounded-[.65rem] px-3 py-[.6rem] text-sm text-[#c5bfdc] transition-colors hover:bg-[#8e19f622] hover:text-white"><span className="w-[1.1rem] text-center" aria-hidden="true">▥</span>Estatísticas</NavLink>
          <NavLink to="/em-breve" className="flex items-center gap-[.7rem] rounded-[.65rem] px-3 py-[.6rem] text-sm text-[#c5bfdc] transition-colors hover:bg-[#8e19f622] hover:text-white"><span className="w-[1.1rem] text-center" aria-hidden="true">♧</span><span className="flex flex-col">Grupos<small className="text-white/50">Em breve</small></span></NavLink>
          <NavLink to="/em-breve" className="flex items-center gap-[.7rem] rounded-[.65rem] px-3 py-[.6rem] text-sm text-[#c5bfdc] transition-colors hover:bg-[#8e19f622] hover:text-white"><span className="w-[1.1rem] text-center" aria-hidden="true">⌕</span><span className="flex flex-col">Buscar jogadores<small className="text-white/50">Em breve</small></span></NavLink>
          <NavLink to="/em-breve" className="flex items-center gap-[.7rem] rounded-[.65rem] px-3 py-[.6rem] text-sm text-[#c5bfdc] transition-colors hover:bg-[#8e19f622] hover:text-white"><span className="w-[1.1rem] text-center" aria-hidden="true">⚙</span><span className="flex flex-col">Configurações<small className="text-white/50">Em breve</small></span></NavLink>
        </div>
        <div className="mt-4 flex flex-col gap-2">
          <span className="block px-3 py-1 text-[.65rem] font-semibold tracking-[.1em] text-[#aaaaaa]">SOBRE O SQUADHUB</span>
          <NavLink to="/sobre/conteudo-adicional" className="flex items-center gap-[.7rem] rounded-[.65rem] px-3 py-[.6rem] text-sm text-[#c5bfdc] transition-colors hover:bg-[#8e19f622] hover:text-white"><span className="w-[1.1rem] text-center" aria-hidden="true">▤</span>Conteúdo adicional</NavLink>
          <NavLink to="/sobre/informacoes-tecnicas" className="flex items-center gap-[.7rem] rounded-[.65rem] px-3 py-[.6rem] text-sm text-[#c5bfdc] transition-colors hover:bg-[#8e19f622] hover:text-white"><span className="w-[1.1rem] text-center" aria-hidden="true">ⓘ</span>Informações técnicas</NavLink>
        </div>
      </nav>
      <div className="mt-auto shrink-0 border-t border-white/[.08] px-1 pb-1 pt-4">
        <p className="mb-2 px-2 text-[.65rem] font-semibold tracking-[.1em] text-[#aaaaaa]">CADASTRO</p>
        <Link to="/cadastro" className="relative mb-2 flex w-full items-center justify-center rounded-lg border border-transparent bg-[#a020f0] px-3 py-2 text-sm text-white transition-colors hover:bg-[#8a1bd1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff] active:brightness-90"><span className="absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true">＋</span><span className="w-full text-center">Criar conta</span></Link>
        <Link to="/login" className="relative flex w-full items-center justify-center rounded-lg border border-white/35 bg-transparent px-3 py-2 text-sm text-white transition-colors hover:bg-[#8e19f622] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff] active:brightness-90"><span className="absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true">↪</span><span className="w-full text-center">Entrar</span></Link>
      </div>
    </aside>
  )
}

export default Sidebar