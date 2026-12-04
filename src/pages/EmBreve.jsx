import { Link } from 'react-router-dom'
import logoSquadHub from '../assets/images/logo-squadhub.png'

const linksDisponiveis = [
  { texto: 'Home', destino: '/' },
  { texto: 'Lobby', destino: '/lobby' },
  { texto: 'Login', destino: '/login' },
  { texto: 'Cadastro', destino: '/cadastro' },
  { texto: 'Informações técnicas', destino: '/sobre/informacoes-tecnicas' },
  { texto: 'Conteúdo adicional', destino: '/sobre/conteudo-adicional' },
]

const EmBreve = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0b0b0f] font-sans text-white">
      <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-2 py-8">
        <div className="pointer-events-none absolute -left-[120px] -top-[180px] h-[500px] w-[500px] rounded-full bg-[rgba(160,32,240,0.18)] blur-[130px]" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-[180px] -right-[100px] h-[450px] w-[450px] rounded-full bg-[rgba(198,107,255,0.10)] blur-[120px]" aria-hidden="true" />

        <section className="relative z-10 flex w-[92%] max-w-[800px] flex-col items-center rounded-[18px] border border-white/[.08] bg-[rgba(23,23,30,0.72)] px-[22px] py-[38px] text-center shadow-[0_20px_70px_rgba(0,0,0,0.45)] backdrop-blur-[18px] min-[601px]:w-[90%] min-[601px]:rounded-[24px] min-[601px]:px-10 min-[601px]:py-12">
          <img className="mb-6 h-auto w-[130px] max-w-[80%] object-contain min-[601px]:mb-7 min-[601px]:w-40" src={logoSquadHub} alt="Logo do SquadHub" />

          <h1 className="mb-3 max-w-[700px] text-[2.2rem] font-semibold uppercase leading-[1.05] min-[601px]:text-[clamp(2.2rem,5vw,4.2rem)]">
            Página disponível em breve!
          </h1>

          <div className="mt-5 flex w-full max-w-[560px] flex-col items-center gap-3 border-t border-white/[.08] pt-6 min-[601px]:mt-6">
            <h2 className="mb-1 text-sm font-medium uppercase tracking-[2px] text-[#c66bff]">
              Páginas disponíveis
            </h2>
            {linksDisponiveis.map(({ texto, destino }) => (
              <Link
                key={destino}
                to={destino}
                className="flex min-h-12 w-full max-w-[400px] items-center justify-center rounded-[10px] border border-[rgba(160,32,240,0.45)] bg-white/[.02] px-5 py-3 text-[.8rem] font-bold tracking-[.5px] text-white no-underline transition duration-200 hover:-translate-y-[3px] hover:border-[#a020f0] hover:bg-[rgba(160,32,240,0.15)] hover:shadow-[0_8px_25px_rgba(139,61,255,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff] min-[601px]:text-[.9rem]"
              >
                {texto}
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default EmBreve
