import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SideBarGeral from '../../components/SideBarGeral'
import logoSquadHub from '../../assets/images/logo-squadhub.png'
import iconePessoa from '../../assets/images/pessoa.svg'
import iconeCorreio from '../../assets/images/correio.svg'
import iconeCadeado from '../../assets/images/cadeado.svg'

const requisitosSenha = [
  { id: 'tamanho', texto: 'Pelo menos 8 caracteres', validar: (senha) => senha.length >= 8 },
  { id: 'maiuscula', texto: 'Uma letra maiúscula', validar: (senha) => /[A-Z]/.test(senha) },
  { id: 'minuscula', texto: 'Uma letra minúscula', validar: (senha) => /[a-z]/.test(senha) },
  { id: 'numero', texto: 'Um número', validar: (senha) => /[0-9]/.test(senha) },
  { id: 'especial', texto: 'Um caractere especial', validar: (senha) => /[^A-Za-z0-9]/.test(senha) },
]

function validarFormulario(valores) {
  const erros = {}

  if (!valores.usuario.trim()) erros.usuario = 'Informe seu nome de usuário.'
  if (!valores.email.trim()) {
    erros.email = 'Informe seu e-mail.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valores.email)) {
    erros.email = 'Digite um e-mail válido.'
  }

  if (!valores.senha) {
    erros.senha = 'Informe uma senha.'
  } else {
    const requisitoNaoCumprido = requisitosSenha.find(({ validar }) => !validar(valores.senha))
    if (requisitoNaoCumprido) {
      const mensagens = {
        tamanho: 'Use pelo menos 8 caracteres.',
        maiuscula: 'Inclua uma letra maiúscula.',
        minuscula: 'Inclua uma letra minúscula.',
        numero: 'Inclua um número.',
        especial: 'Inclua um caractere especial.',
      }
      erros.senha = mensagens[requisitoNaoCumprido.id]
    }
  }

  if (!valores.confirmacaoSenha) {
    erros.confirmacaoSenha = 'Confirme sua senha.'
  } else if (valores.confirmacaoSenha !== valores.senha) {
    erros.confirmacaoSenha = 'As senhas não coincidem.'
  }

  if (!valores.termos) erros.termos = 'Aceite os termos para continuar.'
  return erros
}

function IconeOlho({ visivel = false }) {
  return visivel ? (
    <svg className="h-full w-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m3 3 18 18" />
      <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
      <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a15.5 15.5 0 0 1-4 4.8" />
      <path d="M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7a10.8 10.8 0 0 0 3-.4" />
    </svg>
  ) : (
    <svg className="h-full w-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function CampoTexto({ id, nome, rotulo, placeholder, icone, tipo = 'text', autoComplete, valor, erro, invalido, descricao, inputRef, onChange, onBlur, onFocus, children }) {
  return (
    <div className="mb-3">
      <label htmlFor={id} className="mb-[7px] flex items-center gap-3 text-xs font-normal">
        <img className="h-4 w-4" src={icone} alt="" aria-hidden="true" />
        {rotulo}
      </label>
      <div className="relative">
        <input
          ref={inputRef}
          id={id}
          name={nome}
          type={tipo}
          autoComplete={autoComplete}
          value={valor}
          onChange={onChange}
          onBlur={onBlur}
          onFocus={onFocus}
          placeholder={placeholder}
          aria-invalid={Boolean(invalido ?? erro)}
          aria-describedby={[descricao, erro ? `${id}-erro` : null].filter(Boolean).join(' ') || undefined}
          className={`h-[45px] w-full rounded-[6px] border-0 bg-[#292929] px-[18px] text-xs text-white placeholder:text-[#999999] focus:bg-[#292929] focus:outline-none focus:ring-1 focus:ring-[#991ec5] max-[480px]:px-[14px] ${children ? 'pr-12' : ''} ${invalido ?? erro ? 'ring-1 ring-[#ff6b75]' : ''}`}
        />
        {children}
      </div>
      {erro && <p id={`${id}-erro`} className="mt-[5px] text-xs leading-[1.4] text-[#ff8b93]" role="alert">{erro}</p>}
    </div>
  )
}

const Cadastro = () => {
  const navegar = useNavigate()
  const formularioRef = useRef(null)
  const secaoFormularioRef = useRef(null)
  const secaoApresentacaoRef = useRef(null)
  const congelarPosicoesRef = useRef(false)
  const botaoEnviarRef = useRef(null)
  const botaoFecharDialogoRef = useRef(null)
  const botaoLoginDialogoRef = useRef(null)
  const refsCampos = {
    usuario: useRef(null),
    email: useRef(null),
    senha: useRef(null),
    confirmacaoSenha: useRef(null),
    termos: useRef(null),
  }
  const [valores, setValores] = useState({ usuario: '', email: '', senha: '', confirmacaoSenha: '', termos: false })
  const [visitados, setVisitados] = useState({})
  const [enviado, setEnviado] = useState(false)
  const [senhaVisivel, setSenhaVisivel] = useState(false)
  const [confirmacaoVisivel, setConfirmacaoVisivel] = useState(false)
  const [senhaEmFoco, setSenhaEmFoco] = useState(false)
  const [sucesso, setSucesso] = useState(false)
  const [medidasLayout, setMedidasLayout] = useState({
    apresentacaoInicial: 0,
    formularioInicial: 0,
    apresentacaoAtual: 0,
    formularioAtual: 0,
  })

  const fecharPopupSucesso = useCallback(() => {
    sessionStorage.setItem('squadhub:cadastro:topo', '1')
    sessionStorage.setItem('squadhub:cadastro:scroll-restoration', window.history.scrollRestoration)
    window.history.scrollRestoration = 'manual'
    window.location.reload()
  }, [])

  useLayoutEffect(() => {
    const recarregarNoTopo = sessionStorage.getItem('squadhub:cadastro:topo') === '1'
    if (recarregarNoTopo) {
      const restauracaoAnterior = sessionStorage.getItem('squadhub:cadastro:scroll-restoration')
      sessionStorage.removeItem('squadhub:cadastro:topo')
      sessionStorage.removeItem('squadhub:cadastro:scroll-restoration')
      window.history.scrollRestoration = 'manual'
      window.scrollTo(0, 0)
      window.requestAnimationFrame(() => {
        window.scrollTo(0, 0)
        window.history.scrollRestoration = restauracaoAnterior === 'manual' ? 'manual' : 'auto'
      })
    }

    const atualizarMedidas = () => {
      const alturaApresentacao = secaoApresentacaoRef.current?.getBoundingClientRect().height ?? 0
      const alturaFormulario = secaoFormularioRef.current?.getBoundingClientRect().height ?? 0

      setMedidasLayout((atuais) => ({
        apresentacaoInicial: congelarPosicoesRef.current ? atuais.apresentacaoInicial : alturaApresentacao,
        formularioInicial: congelarPosicoesRef.current ? atuais.formularioInicial : alturaFormulario,
        apresentacaoAtual: alturaApresentacao,
        formularioAtual: alturaFormulario,
      }))
    }

    atualizarMedidas()
    const observador = new ResizeObserver(atualizarMedidas)
    if (secaoApresentacaoRef.current) observador.observe(secaoApresentacaoRef.current)
    if (secaoFormularioRef.current) observador.observe(secaoFormularioRef.current)
    return () => observador.disconnect()
  }, [])

  useEffect(() => {
    if (!sucesso) return undefined

    botaoFecharDialogoRef.current?.focus()
    const controlarDialogo = (evento) => {
      if (evento.key === 'Escape') {
        fecharPopupSucesso()
      } else if (evento.key === 'Tab') {
        const primeiro = botaoFecharDialogoRef.current
        const ultimo = botaoLoginDialogoRef.current
        if (evento.shiftKey && document.activeElement === primeiro) {
          evento.preventDefault()
          ultimo?.focus()
        } else if (!evento.shiftKey && document.activeElement === ultimo) {
          evento.preventDefault()
          primeiro?.focus()
        }
      }
    }

    window.addEventListener('keydown', controlarDialogo)
    return () => window.removeEventListener('keydown', controlarDialogo)
  }, [sucesso, fecharPopupSucesso])

  const erros = validarFormulario(valores)
  const mostrarRequisitos = senhaEmFoco || valores.senha.length > 0
  const erroVisivel = (campo) => (enviado || visitados[campo] ? erros[campo] : '')
  const erroConfirmacao = erroVisivel('confirmacaoSenha')
  const feedbackConfirmacao = !valores.confirmacaoSenha
    ? ''
    : !valores.senha
      ? 'Digite a senha acima primeiro.'
      : valores.senha !== valores.confirmacaoSenha
        ? '✕ As senhas não coincidem.'
        : '✓ As senhas coincidem.'

  const atualizarCampo = (evento) => {
    const { name, value, checked, type } = evento.target
    setValores((atuais) => ({ ...atuais, [name]: type === 'checkbox' ? checked : value }))
  }

  const marcarVisitado = (campo) => () => {
    setVisitados((atuais) => ({ ...atuais, [campo]: true }))
  }

  const enviarFormulario = (evento) => {
    evento.preventDefault()
    congelarPosicoesRef.current = true
    setEnviado(true)
    setVisitados({ usuario: true, email: true, senha: true, confirmacaoSenha: true, termos: true })

    const errosAtuais = validarFormulario(valores)
    const primeiroCampoInvalido = Object.keys(refsCampos).find((campo) => errosAtuais[campo])
    if (primeiroCampoInvalido) {
      window.requestAnimationFrame(() => refsCampos[primeiroCampoInvalido].current?.focus())
      return
    }

    setSucesso(true)
  }

  const descricoesSenha = [mostrarRequisitos ? 'requisitos-senha' : null]
    .filter(Boolean)
    .join(' ') || undefined
  const topoApresentacao = `max(0px, calc((100vh - ${medidasLayout.apresentacaoInicial}px) / 2))`
  const topoFormulario = `max(0px, calc((100vh - ${medidasLayout.formularioInicial}px) / 2))`
  const alturaMinimaMain = `max(100vh, calc(var(--presentation-top) + ${Math.ceil(medidasLayout.apresentacaoAtual + 24)}px), calc(var(--form-top) + ${Math.ceil(medidasLayout.formularioAtual + 24)}px))`

  return (
    <div className="relative flex min-h-screen flex-col bg-black font-sans text-white">
      <SideBarGeral />

      <main
        className="relative z-0 mx-auto grid min-h-screen w-full max-w-[1140px] flex-1 grid-cols-1 content-start items-center px-4 py-6 lg:block lg:min-h-[var(--main-height)] lg:px-10 lg:py-0"
        style={{ '--presentation-top': topoApresentacao, '--form-top': topoFormulario, '--main-height': alturaMinimaMain }}
      >
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_100%_50%,rgba(153,30,197,0.45)_0%,rgba(80,10,100,0.25)_25%,transparent_55%),radial-gradient(circle_at_0%_100%,rgba(120,15,170,0.35)_0%,transparent_40%)]" aria-hidden="true" />

        <section ref={secaoApresentacaoRef} className="flex items-center justify-center px-3 pb-3 pt-4 text-center lg:absolute lg:left-0 lg:top-[var(--presentation-top)] lg:w-1/2 lg:justify-start lg:pb-0 lg:pl-5 lg:pt-0 lg:text-left" aria-labelledby="titulo-boas-vindas">
          <div className="w-full">
            <img className="mx-auto mb-4 block w-1/4 min-w-[90px] max-w-[160px] lg:mx-0" src={logoSquadHub} alt="SquadHub" />
            <h1 id="titulo-boas-vindas" className="mb-2 text-[25px] font-medium leading-[1.2] min-[481px]:text-[30px] text-[#991ec5]">BEM-VINDO!</h1>
            <p className="mx-auto m-0 max-w-[430px] text-[15px] font-normal leading-[1.2] min-[481px]:text-lg lg:mx-0">
              ENCONTRE JOGADORES, FORME SQUAD<br className="hidden lg:block" /> E EVOLUA NO JOGO.
            </p>
          </div>
        </section>

        <section
          ref={secaoFormularioRef}
          className="flex items-center justify-center px-3 py-3 lg:absolute lg:left-1/2 lg:top-[var(--form-top)] lg:w-1/2 lg:items-start lg:py-5"
          aria-labelledby="titulo-formulario"
        >
          <form
            ref={formularioRef}
            className="w-full max-w-[440px]"
            noValidate
            onFocusCapture={() => { congelarPosicoesRef.current = true }}
            onChangeCapture={() => { congelarPosicoesRef.current = true }}
            onSubmit={enviarFormulario}
          >
            <div className="mb-3 lg:mb-4">
              <h2 id="titulo-formulario" className="m-0 text-[26px] font-semibold leading-[1.1] min-[481px]:text-[32px]">
                CRIE SUA <span className="text-[#991ec5]">CONTA</span>
              </h2>
              <p className="mt-[3px] text-[9px] font-light text-[#dddddd]">
                DÊ O PRIMEIRO PASSO PARA FAZER<br /> PARTE DO SQUADHUB
              </p>
            </div>

            <CampoTexto
              id="usuario"
              nome="usuario"
              rotulo="NOME DE USUÁRIO"
              placeholder="DIGITE SEU NOME DE USUÁRIO"
              icone={iconePessoa}
              autoComplete="username"
              valor={valores.usuario}
              erro={erroVisivel('usuario')}
              inputRef={refsCampos.usuario}
              onChange={atualizarCampo}
              onBlur={marcarVisitado('usuario')}
            />

            <CampoTexto
              id="email"
              nome="email"
              rotulo="EMAIL"
              placeholder="DIGITE SEU EMAIL"
              icone={iconeCorreio}
              tipo="email"
              autoComplete="email"
              valor={valores.email}
              erro={erroVisivel('email')}
              inputRef={refsCampos.email}
              onChange={atualizarCampo}
              onBlur={marcarVisitado('email')}
            />

            <div className="mb-3" onFocus={() => setSenhaEmFoco(true)} onBlur={(evento) => {
              if (!evento.currentTarget.contains(evento.relatedTarget) && !valores.senha) setSenhaEmFoco(false)
            }}>
              <CampoTexto
                id="senha"
                nome="senha"
                rotulo="SENHA"
                placeholder="DIGITE SUA SENHA"
                icone={iconeCadeado}
                tipo={senhaVisivel ? 'text' : 'password'}
                autoComplete="new-password"
                valor={valores.senha}
                erro={erroVisivel('senha')}
                inputRef={refsCampos.senha}
                onChange={atualizarCampo}
                onBlur={marcarVisitado('senha')}
                descricao={descricoesSenha}
              >
                <button
                  type="button"
                  className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center justify-center rounded-md p-1.5 text-[#aaa6b5] transition-colors hover:bg-[#292333] hover:text-[#b47cff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b47cff]"
                  aria-label={senhaVisivel ? 'Ocultar senha' : 'Exibir senha'}
                  aria-pressed={senhaVisivel}
                  onClick={() => setSenhaVisivel((visivel) => !visivel)}
                >
                  <span className="inline-flex h-5 w-5"><IconeOlho visivel={senhaVisivel} /></span>
                </button>
              </CampoTexto>

              {mostrarRequisitos && (
                <div id="requisitos-senha" className="mt-3 rounded-xl border border-[#33313d] bg-[#17171e] p-4 focus-within:border-[#8b3dff]">
                  <p className="mb-3 text-sm font-semibold">Sua senha deve ter:</p>
                  <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                    {requisitosSenha.map(({ id, texto, validar }) => {
                      const valido = validar(valores.senha)
                      return (
                        <li key={id} className={`flex items-center gap-2.5 text-[13px] leading-[1.5] transition-colors max-[576px]:text-xs ${valido ? 'text-[#d8c0ff]' : 'text-[#b0adb9]'}`}>
                          <span className={`inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border text-[11px] font-bold transition-colors ${valido ? 'border-[#8b3dff] bg-[#8b3dff] text-white' : 'border-[#65616f] text-transparent'}`} aria-hidden="true">✓</span>
                          {texto}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )}
            </div>

            <CampoTexto
              id="confirmacao-senha"
              nome="confirmacaoSenha"
              rotulo="CONFIRMAR SENHA"
              placeholder="CONFIRME SUA SENHA"
              icone={iconeCadeado}
              tipo={confirmacaoVisivel ? 'text' : 'password'}
              autoComplete="new-password"
              valor={valores.confirmacaoSenha}
              erro={erroConfirmacao === 'As senhas não coincidem.' ? '' : erroConfirmacao}
              invalido={Boolean(erroConfirmacao)}
              inputRef={refsCampos.confirmacaoSenha}
              onChange={atualizarCampo}
              onBlur={marcarVisitado('confirmacaoSenha')}
              descricao="retorno-senhas"
            >
              <button
                type="button"
                className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center justify-center rounded-md p-1.5 text-[#aaa6b5] transition-colors hover:bg-[#292333] hover:text-[#b47cff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b47cff]"
                aria-label={confirmacaoVisivel ? 'Ocultar confirmação da senha' : 'Exibir confirmação da senha'}
                aria-pressed={confirmacaoVisivel}
                onClick={() => setConfirmacaoVisivel((visivel) => !visivel)}
              >
                <span className="inline-flex h-5 w-5"><IconeOlho visivel={confirmacaoVisivel} /></span>
              </button>
            </CampoTexto>
            <p id="retorno-senhas" aria-live="polite" className={`${feedbackConfirmacao ? '-mt-2 mb-3 text-[13px] leading-[1.5]' : 'hidden'} ${valores.senha === valores.confirmacaoSenha ? 'text-[#b47cff]' : 'text-[#ff8585]'}`}>
              {feedbackConfirmacao}
            </p>

            <div className="mb-4 flex items-start gap-[5px] text-[.6rem] text-[#aaaaaa]">
              <input
                ref={refsCampos.termos}
                id="termos"
                name="termos"
                type="checkbox"
                checked={valores.termos}
                onChange={atualizarCampo}
                onBlur={marcarVisitado('termos')}
                aria-invalid={Boolean(erroVisivel('termos'))}
                aria-describedby={erroVisivel('termos') ? 'termos-erro' : undefined}
                className={`mt-0 h-[13px] w-[13px] shrink-0 accent-[#991ec5] ${erroVisivel('termos') ? 'outline outline-1 outline-[#ff6b75]' : ''}`}
              />
              <div>
                <label htmlFor="termos" className="cursor-pointer">EU ACEITO OS TERMOS DE USO E A POLÍTICA DE PRIVACIDADE.</label>
                {erroVisivel('termos') && <p id="termos-erro" className="mt-1 text-xs text-[#ff8b93]" role="alert">{erroVisivel('termos')}</p>}
              </div>
            </div>

            <button ref={botaoEnviarRef} type="submit" className="mx-auto mb-[25px] flex h-[52px] w-full items-center justify-center gap-3 rounded-[15px] bg-[#72118f] text-xs font-semibold text-white transition-colors hover:-translate-y-0.5 hover:bg-[#8d18b0] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#b47cff]">
              CRIAR CONTA <span className="text-[22px] font-light">→</span>
            </button>
          </form>
        </section>

      </main>

      <footer className="flex flex-col items-center justify-between gap-3 px-6 py-6 text-center text-sm text-[#aaaaaa] md:flex-row md:text-left">
        <div>
          <strong className="text-white">SquadHub</strong>
          <p className="mb-0">Encontre sua squad. Jogue junto.</p>
        </div>
        <p className="mb-0">Projeto FIAP <span className="px-1 text-[#c66bff]">·</span> 2026</p>
      </footer>

      {sucesso && (
        <div className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/70 p-4" role="presentation">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-cadastro-sucesso"
            className="relative w-full max-w-md rounded-2xl border border-white/10 bg-[#17171e] p-6 text-center text-white shadow-2xl sm:p-8"
          >
            <button
              ref={botaoFecharDialogoRef}
              type="button"
              onClick={fecharPopupSucesso}
              className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#aaa6b5] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff]"
              aria-label="Fechar popup"
            >
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#8b3dff]/20 text-3xl text-[#c66bff]" aria-hidden="true">✓</div>
            <h2 id="titulo-cadastro-sucesso" className="mb-2 text-2xl font-semibold">Cadastro concluído!</h2>
            <p className="mb-6 text-[#d8d8df]">Sua conta de demonstração está pronta.</p>
            <button ref={botaoLoginDialogoRef} type="button" onClick={() => navegar('/login')} className="w-full rounded-xl bg-[#a020f0] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#8a1bd1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff]">
              Login
            </button>
          </section>
        </div>
      )}
    </div>
  )
}

export default Cadastro
