import { useEffect, useState } from 'react'
import SideBarGeral from '../../components/SideBarGeral'
import Footer from '../../components/Footer'
import TecnologiaCard from '../../components/Sobre/TecnologiaCard'
import ArquiteturaSiteCard from '../../components/Sobre/ArquiteturaSiteCard'

const classeCartao = 'h-full rounded-2xl border border-white/[.08] bg-[#17171e] p-5 text-white sm:p-6'
const classeDescricao = 'mb-0 leading-[1.7] text-[#c4c4ce]'


// API SIMULADA BUSCANDO DO JSON
const InformacoesTecnicas = () => {
  const [tecnologiasUtilizadas, setTecnologiasUtilizadas] = useState([])
  const [EstruturaSite, SetEstruturaSite] = useState([])

  useEffect(() => {
    const buscarTecnologias = async () => {
      const resposta = await fetch('/data/TecnologiasUtilizadas.json')
      const dados = await resposta.json()
      setTecnologiasUtilizadas(dados.tecnologias)
    }

    buscarTecnologias()

    const BuscarEstruturaSite = async () => {
      const resposta = await fetch('/data/EstruturaSite.json')
      const dados = await resposta.json()
      SetEstruturaSite(dados.arquitetura)
    }

    BuscarEstruturaSite()
  }, [])

  return (
    <div className="min-h-screen bg-[#0b0b0f] font-sans leading-[1.6] text-white">

      <SideBarGeral />

      <main className="mx-auto w-full max-w-[1140px] animate-lobby-entrada px-4 motion-reduce:animate-none">

        <section className="py-12 revelar-ao-rolar" aria-labelledby="titulo-informacoes-tecnicas">
          <div className="py-4 lg:py-8">
            <span className="text-[.76rem] font-bold tracking-[.12em] text-[#c66bff]">DESENVOLVIMENTO</span>
            <h1 id="titulo-informacoes-tecnicas" className="mt-2 mb-3 text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.1]">
              INFORMAÇÕES <span className="text-[#c66bff]">TÉCNICAS</span>
            </h1>
            <p className="mb-0 max-w-[850px] text-lg leading-[1.6] text-[#c4c4ce]">
              Conheça como o SquadHub foi estruturado, quais tecnologias utiliza e o que o protótipo já demonstra.
            </p>
          </div>
        </section>

        <section className="border-t border-white/[.12] py-12 revelar-ao-rolar" aria-labelledby="sobre-projeto-titulo">
          <div className="mb-6">
            <span className="text-[.76rem] font-bold tracking-[.12em] text-[#c66bff]">VISÃO GERAL</span>
            <h2 id="sobre-projeto-titulo" className="mt-2 mb-2 text-[clamp(1.8rem,3.5vw,3rem)] font-semibold leading-tight">Sobre o projeto</h2>
          </div>
          <div className="max-w-[850px] space-y-4 text-white">
            <p className="mb-0">O SquadHub é uma plataforma que busca aproximar jogadores, facilitar a formação de equipes e organizar lobbies para partidas online.</p>
            <p className="mb-0">A proposta é reunir em uma interface os espaços para explorar salas e conhecer a ideia de uma comunidade gamer. Esta versão apresenta a estrutura visual e interações frontend demonstrativas.</p>
          </div>
        </section>


        {/* Tecnologias Utilizadas - Dinamico */}
        <section className="border-t border-white/[.12] py-12 revelar-ao-rolar" aria-labelledby="tecnologias-titulo">
          <div className="mb-6">
            <span className="text-[.76rem] font-bold tracking-[.12em] text-[#c66bff]">FERRAMENTAS</span>
            <h2 id="tecnologias-titulo" className="mt-2 mb-2 text-[clamp(1.8rem,3.5vw,3rem)] font-semibold leading-tight">Tecnologias utilizadas</h2>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">

            {tecnologiasUtilizadas.map((tecnologia) => (
              <TecnologiaCard key={tecnologia.nome} tecnologia={tecnologia} />
            ))}
            
          </div>
        </section>

        {/* Arquitetura - Dinamico */}
        <section className="border-t border-white/[.12] py-12 revelar-ao-rolar" aria-labelledby="estrutura-titulo">
          <div className="mb-6">
            <span className="text-[.76rem] font-bold tracking-[.12em] text-[#c66bff]">ARQUITETURA</span>
            <h2 id="estrutura-titulo" className="mt-2 mb-2 text-[clamp(1.8rem,3.5vw,3rem)] font-semibold leading-tight">Organização dos arquivos</h2>
            <p className="mb-0 text-[#c4c4ce]">As pastas separam páginas, recursos compartilhados e partes específicas da experiência.</p>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">

            {EstruturaSite.map((item) => (
              <ArquiteturaSiteCard key={`${item.tipo}-${item.nome}`} item={item} />
            ))}

          </div>
          <div className="mt-4 flex items-start gap-3 rounded-xl border border-[rgba(198,107,255,.25)] bg-[rgba(139,61,255,.12)] p-4 text-[#e9d5ff]" role="note">
            <svg className="mt-0.5 h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></svg>
            <span>No Lobby, dados, componentes visuais e lógica JavaScript ficam em pastas distintas, facilitando a manutenção e evitando misturar responsabilidades.</span>
          </div>
        </section>

        <section className="border-t border-white/[.12] py-12 revelar-ao-rolar" aria-labelledby="recursos-titulo">
          <div className="mb-6">
            <span className="text-[.76rem] font-bold tracking-[.12em] text-[#c66bff]">JAVASCRIPT NA PRÁTICA</span>
            <h2 id="recursos-titulo" className="mt-2 mb-2 text-[clamp(1.8rem,3.5vw,3rem)] font-semibold leading-tight">Funcionalidades e recursos técnicos</h2>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <article className="revelar-ao-rolar"><div className={classeCartao}><h3 className="mb-2 text-lg font-medium"><span className="mr-2 text-[#c66bff]" aria-hidden="true">◈</span>Formulário de cadastro</h3><p className={classeDescricao}>O script verifica tamanho mínimo, maiúscula, minúscula, número e caractere especial; compara senha e confirmação; e permite exibir ou ocultar os campos.</p></div></article>
            <article className="revelar-ao-rolar"><div className={classeCartao}><h3 className="mb-2 text-lg font-medium"><span className="mr-2 text-[#c66bff]" aria-hidden="true">▦</span>Lobby montado dinamicamente</h3><p className={classeDescricao}>Dados de exemplo são transformados em seções e cards. Cada carrossel horizontal navega por sua própria trilha.</p></div></article>
            <article className="revelar-ao-rolar"><div className={classeCartao}><h3 className="mb-2 text-lg font-medium"><span className="mr-2 text-[#c66bff]" aria-hidden="true">♙</span>Jogadores online demonstrativos</h3><p className={classeDescricao}>Uma lista definida localmente é renderizada na interface; ela não representa usuários conectados a um serviço real.</p></div></article>
            <article className="revelar-ao-rolar"><div className={classeCartao}><h3 className="mb-2 text-lg font-medium"><span className="mr-2 text-[#c66bff]" aria-hidden="true">♜</span>Cálculo do ranking</h3><p className="mb-2 text-[#c4c4ce]">A função calcula pontos, ordena os jogadores e atribui posições:</p><code className="inline-block rounded-lg bg-[rgba(139,61,255,.15)] px-3 py-2 text-base text-[#e9d5ff]">P(x) = 100x + 50</code><p className="mt-2 mb-0 text-[#c4c4ce]">Cada vitória acrescenta 100 pontos; há uma pontuação inicial de 50. Dados e classificação são demonstrativos.</p></div></article>
            <article className="md:col-span-2 revelar-ao-rolar"><div className={classeCartao}><h3 className="mb-2 text-lg font-medium"><span className="mr-2 text-[#c66bff]" aria-hidden="true">ƒ</span>Funções com responsabilidades separadas</h3><p className={classeDescricao}>O código separa verificação de senha, criação de componentes, navegação das trilhas e cálculo/renderização do ranking para reaproveitar operações e reduzir repetição.</p></div></article>
          </div>
        </section>

        <section className="border-t border-white/[.12] py-12 revelar-ao-rolar" aria-labelledby="limites-titulo">
          <div className="grid gap-4 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-8">
              <div className="mb-6">
                <span className="text-[.76rem] font-bold tracking-[.12em] text-[#c66bff]">ESTADO ATUAL</span>
                <h2 id="limites-titulo" className="mt-2 mb-2 text-[clamp(1.8rem,3.5vw,3rem)] font-semibold leading-tight">Limitações técnicas</h2>
              </div>
              <p className="mb-0 text-[#c4c4ce]">A versão atual é um protótipo frontend. Não há autenticação real nem banco de dados conectado. Jogadores, lobbies e pontuações são demonstrativos; recursos que dependem de servidor ainda não estão conectados.</p>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-[rgba(198,107,255,.25)] bg-[rgba(139,61,255,.12)] p-4 text-[#e9d5ff] lg:col-span-4" role="note">
              <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></svg>
              <span>As interfaces de login e cadastro não criam nem salvam contas reais.</span>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default InformacoesTecnicas
