const classeCartao = 'h-full rounded-2xl border border-white/[.08] bg-[#17171e] p-5 text-white sm:p-6'
const classeDescricao = 'mb-0 leading-[1.7] text-[#c4c4ce]'

function IconeTecnico({ nome }) {
  return (
    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[rgba(139,61,255,.12)] text-[#b47cff]">
      <span className="text-sm font-semibold" aria-hidden="true">{nome.slice(0, 2).toUpperCase()}</span>
    </span>
  )
}

function TecnologiaCard({ tecnologia }) {
  return (
    <article className="revelar-ao-rolar">
      <div className={`${classeCartao} flex gap-3`}>
        <IconeTecnico nome={tecnologia.nome} />
        <div>
          <h3 className="mt-1 mb-1 text-xl font-medium">{tecnologia.nome}</h3>
          {tecnologia.categoria && <p className="mb-2 text-sm text-[#b47cff]">{tecnologia.categoria}</p>}
          {tecnologia.versao && <p className="mb-2 text-sm text-white/60">Versão {tecnologia.versao}</p>}
          <p className={classeDescricao}>{tecnologia.descricao}</p>
        </div>
      </div>
    </article>
  )
}

export default TecnologiaCard
