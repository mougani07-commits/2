import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logoSquadHub from '../assets/images/logo-squadhub.png'

const linksNavegacao = [
  { icone: 'inicio', texto: 'Início', destino: '/' },
  { icone: 'lobby', texto: 'Lobby', destino: '/lobby' },
  { icone: 'grupos', texto: 'Grupos', complemento: 'Em breve', destino: '/em-breve' },
  { icone: 'buscar', texto: 'Buscar jogadores', complemento: 'Em breve', destino: '/em-breve' },
  { icone: 'configuracoes', texto: 'Configurações', complemento: 'Em breve', destino: '/em-breve' },
]

const linksSobre = [
  { icone: 'conteudo', texto: 'Conteúdo adicional', destino: '/sobre/conteudo-adicional' },
  { icone: 'informacoes', texto: 'Informações técnicas', destino: '/sobre/informacoes-tecnicas' },
]

function IconeMenu({ nome }) {
  const simbolos = {
    inicio: '⌂',
    lobby: '⌘',
    grupos: '♧',
    buscar: '⌕',
    configuracoes: '⚙',
    conteudo: '▤',
    informacoes: 'ⓘ',
    cadastro: '＋',
    entrar: '↪',
  }

  return <span className="w-[1.1rem] shrink-0 text-center" aria-hidden="true">{simbolos[nome]}</span>
}

function SideBarGeral() {
  const [menuMontado, setMenuMontado] = useState(false)
  const [fechando, setFechando] = useState(false)
  const temporizadorFechamento = useRef(null)
  const localizacao = useLocation()

  const abrirMenu = () => {
    window.clearTimeout(temporizadorFechamento.current)
    setMenuMontado(true)
    setFechando(false)
  }

  const fecharMenu = () => {
    if (!menuMontado || fechando) return
    setFechando(true)
    temporizadorFechamento.current = window.setTimeout(() => {
      setMenuMontado(false)
      setFechando(false)
    }, 240)
  }

  useEffect(() => {
    fecharMenu()
  }, [localizacao.pathname])

  useEffect(() => {
    if (!menuMontado || fechando) return undefined

    const fecharComEscape = (evento) => {
      if (evento.key === 'Escape') fecharMenu()
    }

    window.addEventListener('keydown', fecharComEscape)
    return () => window.removeEventListener('keydown', fecharComEscape)
  }, [menuMontado, fechando])

  useEffect(() => () => window.clearTimeout(temporizadorFechamento.current), [])

  const linkClasses = (destino) =>
    `flex min-h-10 items-center gap-3 rounded-[.65rem] px-3 py-[.6rem] text-sm transition-colors ${
      destino !== '/em-breve' && localizacao.pathname === destino
        ? 'bg-[#7414c8] text-white'
        : 'text-[#c5bfdc] hover:bg-[#8e19f622] hover:text-white'
    }`

  return (
    <>
      <style>{`
        @keyframes sidebar-fundo-entra { from { opacity: 0; } to { opacity: 1; } }
        @keyframes sidebar-fundo-sai { from { opacity: 1; } to { opacity: 0; } }
        @keyframes sidebar-painel-entra { from { opacity: 0; transform: translateX(-100%); } to { opacity: 1; transform: translateX(0); } }
        @keyframes sidebar-painel-sai { from { opacity: 1; transform: translateX(0); } to { opacity: 0; transform: translateX(-100%); } }
        .sidebar-fundo-entra { animation: sidebar-fundo-entra 240ms ease-out both; }
        .sidebar-fundo-sai { animation: sidebar-fundo-sai 240ms ease-in both; }
        .sidebar-painel-entra { animation: sidebar-painel-entra 240ms cubic-bezier(.2,.8,.2,1) both; }
        .sidebar-painel-sai { animation: sidebar-painel-sai 240ms ease-in both; }
        @media (prefers-reduced-motion: reduce) {
          .sidebar-fundo-entra, .sidebar-fundo-sai, .sidebar-painel-entra, .sidebar-painel-sai { animation-duration: 1ms; }
        }
      `}</style>
      <button
        type="button"
        className="fixed left-4 top-4 z-40 inline-flex h-10 w-10 items-center justify-center rounded-md  bg-[#ffffff00] text-white shadow-sm transition-colors hover:bg-[#343a40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff]"
        aria-label={menuMontado && !fechando ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={menuMontado && !fechando}
        aria-controls="sidebar-geral"
        onClick={() => menuMontado && !fechando ? fecharMenu() : abrirMenu()}
      >
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          {menuMontado && !fechando
            ? <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            : <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />}
        </svg>
      </button>

      {menuMontado && (
        <>
          <button
            type="button"
            className={`fixed inset-0 z-40 cursor-default bg-black/60 ${fechando ? 'sidebar-fundo-sai' : 'sidebar-fundo-entra'}`}
            aria-label="Fechar menu"
            onClick={fecharMenu}
          />
          <aside
            id="sidebar-geral"
            className={`fixed inset-y-0 left-0 z-50 flex h-screen w-[220px] flex-col border-r border-[rgba(198,107,255,.16)] bg-[#09090c] p-2 text-white shadow-2xl ${fechando ? 'sidebar-painel-sai' : 'sidebar-painel-entra'}`}
            aria-label="Menu principal"
          >
            <div className="relative mb-3 flex shrink-0 justify-center">
              <Link to="/" className="flex flex-col items-center text-white" aria-label="SquadHub, página inicial" onClick={() => fecharMenu()}>
                <img className="h-auto w-[84px] max-w-full object-contain p-2" src={logoSquadHub} alt="SquadHub" />
              </Link>
              <button
                type="button"
                className="absolute right-0 top-1 inline-flex h-8 w-8 items-center justify-center rounded text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff]"
                aria-label="Fechar menu"
                onClick={(evento) => {
                  evento.preventDefault()
                  evento.stopPropagation()
                  fecharMenu()
                }}
              >
                <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </button>
            </div>
            <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-color:rgba(198,107,255,.16)_transparent] [scrollbar-width:thin]" aria-label="Navegação principal">
              <div className="mt-2 flex flex-col gap-2">
                <span className="block px-3 py-1 text-[.65rem] font-semibold tracking-[.1em] text-[#aaaaaa]">NAVEGAÇÃO</span>
                {linksNavegacao.map(({ icone, texto, complemento, destino }) => (
                  <Link key={texto} to={destino} className={linkClasses(destino)} onClick={() => fecharMenu()}>
                    <IconeMenu nome={icone} />
                    <span className="flex min-w-0 flex-col">{texto}{complemento && <small className="text-white/50">{complemento}</small>}</span>
                  </Link>
                ))}
              </div>
              <div className="mt-4 flex flex-col gap-2">
                <span className="block px-3 py-1 text-[.65rem] font-semibold tracking-[.1em] text-[#aaaaaa]">SOBRE O SQUADHUB</span>
                {linksSobre.map(({ icone, texto, destino }) => (
                  <Link key={destino} to={destino} className={linkClasses(destino)} onClick={() => fecharMenu()}><IconeMenu nome={icone} />{texto}</Link>
                ))}
              </div>
            </nav>
            <div className="mt-auto shrink-0 border-t border-white/[.08] px-1 pb-1 pt-4">
              <p className="mb-2 px-2 text-[.65rem] font-semibold tracking-[.1em] text-[#aaaaaa]">CADASTRO</p>
              <Link to="/cadastro" onClick={() => fecharMenu()} className="relative mb-2 flex w-full items-center justify-center rounded-lg border border-transparent bg-[#a020f0] px-3 py-2 text-sm text-white transition-colors hover:bg-[#8a1bd1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff] active:brightness-90">
                <span className="absolute left-3 flex items-center"><IconeMenu nome="cadastro" /></span>
                <span className="w-full text-center">Criar conta</span>
              </Link>
              <Link to="/login" onClick={() => fecharMenu()} className="relative flex w-full items-center justify-center rounded-lg border border-white/35 bg-transparent px-3 py-2 text-sm text-white transition-colors hover:bg-[#8e19f622] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff] active:brightness-90">
                <span className="absolute left-3 flex items-center"><IconeMenu nome="entrar" /></span>
                <span className="w-full text-center">Entrar</span>
              </Link>
            </div>
          </aside>
        </>
      )}
    </>
  )
}

export default SideBarGeral
