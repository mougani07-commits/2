const AreaBuscarCodigo = () => {
  return (
    <section className="mb-6 rounded-2xl bg-[linear-gradient(100deg,#24132d,#111)] p-4 md:p-6" aria-labelledby="titulo-entrada-lobby">
      <div className="grid items-center gap-4 lg:grid-cols-[5fr_7fr]">
        <div className="flex items-center gap-3">
          <svg className="h-8 w-8 shrink-0 text-[#c66bff]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m6-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm6-7.8a4 4 0 0 1 0 7.6M20 15a4 4 0 0 1 2 3.5V21" /></svg>
          <div>
            <h2 id="titulo-entrada-lobby" className="mb-1 text-base font-semibold">Já tem um código de lobby?</h2>
            <p className="text-sm text-[#aaaaaa]">A busca por código estará disponível em breve.</p>
          </div>
        </div>
        <div className="flex min-w-0 items-center gap-2">
          <label className="sr-only" htmlFor="codigo-lobby">Código do lobby</label>
          <input id="codigo-lobby" type="text" placeholder="Ex.: ABCD-1234" maxLength={9} disabled className="min-h-11 min-w-0 flex-1 rounded-md border border-white/10 bg-[#292929] px-3 text-sm text-white placeholder:text-[#88819e] disabled:cursor-not-allowed disabled:opacity-70" />
          <button type="button" disabled className="shrink-0 rounded-md bg-[#a020f0] px-4 py-2.5 text-sm text-white disabled:cursor-not-allowed disabled:opacity-70">Em breve</button>
        </div>
      </div>
    </section>
  )
}

export default AreaBuscarCodigo
