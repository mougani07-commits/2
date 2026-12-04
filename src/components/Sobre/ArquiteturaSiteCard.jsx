const classeCartao = 'h-full rounded-2xl border border-white/[.08] bg-[#17171e] p-5 text-white sm:p-6'

function ArquiteturaSiteCard({ item }) {
  return (
    <article className="revelar-ao-rolar">
      <div className={`${classeCartao} border-l-[3px] border-l-[#8b3dff]`}>
        <strong className="font-mono text-[#d8b4fe]">{item.nome}</strong>
        <p className="mt-1 mb-0 text-sm text-[#b47cff]">{item.tipo}</p>
        <p className="mt-2 mb-0 text-[#c4c4ce]">{item.descricao}</p>
      </div>
    </article>
  )
}

export default ArquiteturaSiteCard
