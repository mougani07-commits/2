import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import logoSquadHub from '../assets/images/logo-squadhub.png'
import SideBarGeral from '../components/SideBarGeral'


function CeuEstrelado() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const contexto = canvas?.getContext('2d')
    if (!canvas || !contexto) return undefined

    const movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)')
    let largura = 0
    let altura = 0
    let estrelas = []
    let quadro = null

    const cancelarAnimacao = () => {
      if (quadro !== null) {
        window.cancelAnimationFrame(quadro)
        quadro = null
      }
    }

    const desenhar = () => {
      quadro = null
      contexto.clearRect(0, 0, largura, altura)

      estrelas.forEach((estrela) => {
        if (!movimentoReduzido.matches) {
          estrela.x += estrela.velocidadeX
          estrela.y += estrela.velocidadeY
          if (estrela.x < 0) estrela.x = largura
          if (estrela.x > largura) estrela.x = 0
          if (estrela.y < 0) estrela.y = altura
          if (estrela.y > altura) estrela.y = 0

          estrela.brilho += estrela.variacao * estrela.sentido
          if (estrela.brilho > 0.9 || estrela.brilho < 0.2) estrela.sentido *= -1
        }

        contexto.beginPath()
        contexto.arc(estrela.x, estrela.y, estrela.tamanho, 0, Math.PI * 2)
        contexto.fillStyle = `rgba(255, 255, 255, ${estrela.brilho})`
        contexto.fill()
      })

      if (!document.hidden && !movimentoReduzido.matches) {
        quadro = window.requestAnimationFrame(desenhar)
      }
    }

    const redimensionar = () => {
      const escala = Math.min(window.devicePixelRatio || 1, 2)
      largura = window.innerWidth
      altura = window.innerHeight
      canvas.width = largura * escala
      canvas.height = altura * escala
      contexto.setTransform(escala, 0, 0, escala, 0, 0)

      const quantidade = largura < 480 ? 60 : largura < 768 ? 100 : 180
      estrelas = Array.from({ length: quantidade }, () => ({
        x: Math.random() * largura,
        y: Math.random() * altura,
        tamanho: Math.random() * 1.1 + 0.4,
        velocidadeX: (Math.random() - 0.5) * 0.25,
        velocidadeY: (Math.random() - 0.5) * 0.25,
        brilho: Math.random() * 0.55 + 0.3,
        variacao: Math.random() * 0.004 + 0.001,
        sentido: Math.random() < 0.5 ? 1 : -1,
      }))

      cancelarAnimacao()
      desenhar()
    }

    const aoMudarVisibilidade = () => {
      cancelarAnimacao()
      if (!document.hidden) desenhar()
    }

    const aoMudarPreferenciaDeMovimento = () => {
      cancelarAnimacao()
      desenhar()
    }

    window.addEventListener('resize', redimensionar)
    document.addEventListener('visibilitychange', aoMudarVisibilidade)
    movimentoReduzido.addEventListener('change', aoMudarPreferenciaDeMovimento)
    redimensionar()

    return () => {
      cancelarAnimacao()
      window.removeEventListener('resize', redimensionar)
      document.removeEventListener('visibilitychange', aoMudarVisibilidade)
      movimentoReduzido.removeEventListener('change', aoMudarPreferenciaDeMovimento)
    }
  }, [])

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-0 h-full w-full" aria-hidden="true" />
}

const Home = () => {
  return (
    <div className="fundo-lobby relative flex min-h-screen flex-col overflow-hidden text-[#f7f4ff]">
      <CeuEstrelado />
      <SideBarGeral />

      <div className="relative z-10 flex min-h-screen flex-1 flex-col">
        <main className="flex min-h-[calc(100vh-72px)] flex-1 animate-lobby-entrada items-center px-4 py-6 motion-reduce:animate-none md:px-6">
          <div className="mx-auto flex w-full max-w-[820px] justify-center">
            <section className="mx-auto w-full max-w-[650px] text-center" aria-labelledby="titulo-inicio">
              <div className="mb-4">
                <img className="mx-auto h-auto w-full max-w-[280px]" src={logoSquadHub} alt="Logo SquadHub" />
              </div>
              <h1 id="titulo-inicio" className="mb-4 text-[clamp(1.6rem,3vw,2.2rem)] font-semibold leading-[1.25]">
                SUA PRÓXIMA PARTIDA <span className="text-[#a020f0]">COMEÇA AQUI!</span>
              </h1>
              <p className="mx-auto mb-5 max-w-[35rem] leading-[1.6] text-[#cccccc]">
                Hub para jogadores encontrarem outras pessoas para jogar, seja para formar equipes ou enfrentar outros players.
              </p>
              <div className="hidden text-[.9rem] text-[#dddddd] lg:block">
                <p className="mb-2"><span className="mr-[.55rem] inline-block h-[.6rem] w-[.6rem] rounded-full bg-[#37d987]" />1.284 jogadores online</p>
                <p className="mb-2"><span className="mr-[.55rem] inline-block h-[.6rem] w-[.6rem] rounded-full bg-[#37d987]" />247 lobbies disponíveis agora</p>
              </div>
              <Link
                to="/lobby"
                className="mt-4 inline-flex items-center rounded-lg bg-[#a020f0] px-4 py-2 text-xl text-white transition-colors hover:bg-[#8a1bd1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff]"
              >
                Ir para o lobby
                <svg className="ml-1 h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </section>
          </div>
        </main>
        <footer className="py-6 text-center text-xs text-[#77718f]">
          SquadHub <span className="px-1 text-[#c66bff]">·</span> Encontre players para jogar
        </footer>
      </div>
    </div>
  )
}

export default Home
