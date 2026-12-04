const classeCartao = 'h-full rounded-[18px] border border-white/[.08] bg-[#17171e] p-6 text-white'

function FuncionalidadeImplementadaCard({ funcionalidade, numero }) {
  return (
    <article className="revelar-ao-rolar">
      <div className={classeCartao}>
        <span className="text-[.82rem] font-bold tracking-[.08em] text-[#c66bff]">{numero}</span>
        <p className="mt-2 mb-1 text-sm text-[#b47cff]">{funcionalidade.tipo}</p>
        <h3 className="mb-2 text-lg font-medium">{funcionalidade.nome}</h3>
        <p className="mb-0 leading-[1.7] text-[#c4c4ce]">{funcionalidade.descricao}</p>
      </div>
    </article>
  )
}

export default FuncionalidadeImplementadaCard
