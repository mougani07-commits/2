const classeCartao = 'h-full rounded-[18px] border border-white/[.08] bg-[#17171e] p-6 text-white'

function FuncionalidadeFuturaCard({ funcionalidade }) {
  return (
    <article className="revelar-ao-rolar">
      <div className={classeCartao}>
        <span className="mb-3 inline-block text-sm font-semibold text-[#c66bff]" aria-hidden="true">✦</span>
        <p className="mb-1 text-sm text-[#b47cff]">{funcionalidade.tipo}</p>
        <h3 className="mb-2 text-xl font-medium">{funcionalidade.nome}</h3>
        <p className="mb-0 leading-[1.7] text-[#c4c4ce]">{funcionalidade.descricao}</p>
      </div>
    </article>
  )
}

export default FuncionalidadeFuturaCard
