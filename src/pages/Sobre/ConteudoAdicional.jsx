import { useEffect, useState } from 'react'
import SideBarGeral from '../../components/SideBarGeral'
import Footer from '../../components/Footer'
import FuncionalidadeImplementadaCard from '../../components/Sobre/FuncionalidadeImplementadaCard'
import FuncionalidadeFuturaCard from '../../components/Sobre/FuncionalidadeFuturaCard'

const classeDescricao = 'mb-0 leading-[1.7] text-[#c4c4ce]'

const ConteudoAdicional = () => {
  const [funcionalidadesImplementadas, setFuncionalidadesImplementadas] = useState([])
  const [funcionalidadesFuturas, setFuncionalidadesFuturas] = useState([])

  useEffect(() => {
    const buscarFuncionalidades = async () => {
      const resposta = await fetch('/data/Funcionalidades.json')
      const dados = await resposta.json()
      setFuncionalidadesImplementadas(dados.funcionalidadesImplementadas)
      setFuncionalidadesFuturas(dados.funcionalidadesFuturas)
    }

    buscarFuncionalidades()
  }, [])

  return (
    <div className="min-h-screen bg-[#0b0b0f] font-sans leading-[1.6] text-white">
      <SideBarGeral />

      <main className="mx-auto w-full max-w-[1140px] animate-lobby-entrada px-4 motion-reduce:animate-none">
        <section className="py-12 revelar-ao-rolar" aria-labelledby="titulo-conteudo-adicional">
          <span className="text-[.76rem] font-bold tracking-[.12em] text-[#c66bff]">POR TRÁS DO SQUADHUB</span>
          <h1 id="titulo-conteudo-adicional" className="mt-2 mb-3 text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.1]">
            Mais sobre o <span className="text-[#c66bff]">projeto</span>
          </h1>
          <p className="mb-0 max-w-[850px] text-lg leading-[1.6] text-[#c4c4ce]">
            Veja o que o protótipo já apresenta e os próximos objetivos para a evolução da plataforma.
          </p>
        </section>

        <section className="border-t border-white/[.12] py-12 revelar-ao-rolar" aria-labelledby="implementadas-titulo">
          <div className="mb-4">
            <span className="text-[.76rem] font-bold tracking-[.12em] text-[#c66bff]">NO PROTÓTIPO</span>
            <h2 id="implementadas-titulo" className="mt-2 mb-2 text-[clamp(1.8rem,3.5vw,3rem)] font-semibold leading-tight">Funcionalidades implementadas</h2>
            <p className="mb-0 text-[#c4c4ce]">Recursos presentes na interface atual, com dados e interações demonstrativos.</p>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {funcionalidadesImplementadas.map((funcionalidade, index) => (
              <FuncionalidadeImplementadaCard
                key={funcionalidade.nome}
                funcionalidade={funcionalidade}
                numero={String(index + 1).padStart(2, '0')}
              />
            ))}
          </div>
        </section>

        <section className="border-t border-white/[.12] py-12 revelar-ao-rolar" aria-labelledby="futuras-titulo">
          <div className="mb-4">
            <span className="text-[.76rem] font-bold tracking-[.12em] text-[#c66bff]">ROADMAP</span>
            <h2 id="futuras-titulo" className="mt-2 mb-2 text-[clamp(1.8rem,3.5vw,3rem)] font-semibold leading-tight">Funcionalidades futuras</h2>
            <p className="mb-0 text-[#c4c4ce]">Objetivos planejados para versões futuras; ainda não estão implementados ou conectados.</p>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {funcionalidadesFuturas.map((funcionalidade) => (
              <FuncionalidadeFuturaCard key={funcionalidade.nome} funcionalidade={funcionalidade} />
            ))}
          </div>

          <p className="mt-3 mb-0 flex items-start gap-2 text-sm text-[#d8b4fe]">
            <svg className="mt-0.5 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></svg>
            Todos os itens desta seção são planejados e dependem de desenvolvimento futuro.
          </p>
        </section>

        <section className="border-t border-white/[.12] py-12 revelar-ao-rolar" aria-labelledby="evolucao-titulo">
          <div className="rounded-[18px] border border-white/[.08] bg-[radial-gradient(circle_at_100%_0,rgba(160,32,240,0.2),transparent_55%),#17171e] p-6 lg:p-12">
            <span className="text-[.76rem] font-bold tracking-[.12em] text-[#c66bff]">PRÓXIMOS PASSOS</span>
            <h2 id="evolucao-titulo" className="mt-2 mb-3 text-[clamp(1.8rem,3.5vw,3rem)] font-semibold leading-tight">Evolução do projeto</h2>
            <p className={classeDescricao}>O SquadHub está sendo desenvolvido gradualmente, começando pela estrutura visual e pelas funcionalidades frontend. No futuro, poderá evoluir para uma plataforma conectada a serviços reais.</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default ConteudoAdicional
