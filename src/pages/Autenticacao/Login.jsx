import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import SideBarGeral from '../../components/SideBarGeral'
import logoSquadHub from '../../assets/images/logo-squadhub.png'
import iconeCorreio from '../../assets/images/correio.svg'
import iconeCadeado from '../../assets/images/cadeado.svg'

const EMAIL_DEMONSTRACAO = 'admin@squadhub.com.br'
const SENHA_DEMONSTRACAO = 'SquadHub123!'

function CampoLogin({ id, nome, rotulo, tipo, placeholder, autocomplete, valor, erro, inputRef, onChange, onBlur, icone }) {
  return (
    <div className="mb-3">
      <label htmlFor={id} className="mb-[7px] flex items-center gap-3 text-xs font-normal">
        <img className="h-4 w-4" src={icone} alt="" aria-hidden="true" />
        {rotulo}
      </label>
      <input
        ref={inputRef}
        id={id}
        name={nome}
        type={tipo}
        autoComplete={autocomplete}
        value={valor}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        aria-invalid={Boolean(erro)}
        aria-describedby={erro ? `${id}-erro` : undefined}
        className={`h-[45px] w-full rounded-[6px] border bg-[#292929] px-[18px] text-[11px] text-white placeholder:text-[#999999] focus:border-[#b47cff] focus:outline-none focus:ring-2 focus:ring-[#b47cff]/20 max-[480px]:px-[14px] ${erro ? 'border-transparent ring-1 ring-[#ff6b75]' : 'border-transparent'}`}
      />
      {erro && <p id={`${id}-erro`} className="mt-[5px] text-xs leading-[1.4] text-[#ff8b93]" role="alert">{erro}</p>}
    </div>
  )
}

const Login = () => {
  const navegar = useNavigate()
  const emailRef = useRef(null)
  const senhaRef = useRef(null)
  const fecharErroRef = useRef(null)
  const tentarNovamenteRef = useRef(null)
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [visitados, setVisitados] = useState({})
  const [enviado, setEnviado] = useState(false)
  const [credenciaisInvalidas, setCredenciaisInvalidas] = useState(false)

  const erroEmail = (enviado || visitados.email)
    ? !email.trim()
      ? 'Informe seu e-mail.'
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ? 'Digite um e-mail válido.'
        : ''
    : ''
  const erroSenha = (enviado || visitados.senha) && !senha ? 'Informe sua senha.' : ''

  useEffect(() => {
    if (!credenciaisInvalidas) return undefined

    fecharErroRef.current?.focus()
    const fecharComEscape = (evento) => {
      if (evento.key === 'Escape') {
        setCredenciaisInvalidas(false)
        window.requestAnimationFrame(() => senhaRef.current?.focus())
      } else if (evento.key === 'Tab') {
        const primeiro = fecharErroRef.current
        const ultimo = tentarNovamenteRef.current
        if (evento.shiftKey && document.activeElement === primeiro) {
          evento.preventDefault()
          ultimo?.focus()
        } else if (!evento.shiftKey && document.activeElement === ultimo) {
          evento.preventDefault()
          primeiro?.focus()
        }
      }
    }

    window.addEventListener('keydown', fecharComEscape)
    return () => window.removeEventListener('keydown', fecharComEscape)
  }, [credenciaisInvalidas])

  const atualizarVisitado = (campo) => () => {
    setVisitados((atuais) => ({ ...atuais, [campo]: true }))
  }

  const enviarFormulario = (evento) => {
    evento.preventDefault()
    setEnviado(true)
    setVisitados({ email: true, senha: true })

    if (!email.trim()) {
      emailRef.current?.focus()
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailRef.current?.focus()
      return
    }
    if (!senha) {
      senhaRef.current?.focus()
      return
    }

    if (email === EMAIL_DEMONSTRACAO && senha === SENHA_DEMONSTRACAO) {
      navegar('/')
      return
    }

    setCredenciaisInvalidas(true)
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-black font-sans text-white">
      <SideBarGeral />

      <main className="relative z-0 mx-auto grid min-h-screen w-full max-w-[1140px] flex-1 grid-cols-1 items-center px-4 py-6 lg:grid-cols-2 lg:px-10 lg:py-0">
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_100%_50%,rgba(153,30,197,0.45)_0%,rgba(80,10,100,0.25)_25%,transparent_55%),radial-gradient(circle_at_0%_100%,rgba(120,15,170,0.35)_0%,transparent_40%)]" aria-hidden="true" />

        <section className="flex items-center justify-center px-3 pb-3 pt-4 text-center lg:justify-start lg:pb-0 lg:pl-5 lg:pt-0 lg:text-left" aria-labelledby="boas-vindas">
          <div className="w-full">
            <img className="mx-auto mb-3 block w-1/4 min-w-[90px] max-w-[160px] lg:mx-0" src={logoSquadHub} alt="SquadHub" />
            <h1 id="boas-vindas" className="mb-2 text-[26px] font-medium leading-[1.2] min-[481px]:text-[31px] max-[480px]:text-[26px]">BEM-VINDO DE VOLTA!</h1>
            <p className="mx-auto m-0 max-w-[430px] text-base leading-[1.2] min-[481px]:text-xl lg:mx-0 max-[480px]:text-base">
              ENCONTRE SEU SQUAD E VOLTE A JOGAR.
            </p>
          </div>
        </section>

        <section className="flex items-center justify-center px-3 py-3 lg:py-5" aria-labelledby="titulo-login">
          <form className="w-full max-w-[440px]" noValidate onSubmit={enviarFormulario}>
            <div className="mb-3 lg:mb-4">
              <h2 id="titulo-login" className="m-0 text-[26px] font-semibold leading-[1.1] min-[481px]:text-[32px] max-[480px]:text-[26px]">
                ACESSE SUA <span className="text-[#991ec5]">CONTA</span>
              </h2>
              <p className="mt-[3px] text-[9px] font-light text-[#dddddd]">ENTRE PARA ENCONTRAR SEU PRÓXIMO SQUAD.</p>
            </div>

            <CampoLogin
              id="email"
              nome="email"
              rotulo="EMAIL"
              tipo="email"
              autocomplete="email"
              placeholder="DIGITE SEU EMAIL"
              icone={iconeCorreio}
              valor={email}
              erro={erroEmail}
              inputRef={emailRef}
              onChange={(evento) => setEmail(evento.target.value)}
              onBlur={atualizarVisitado('email')}
            />

            <CampoLogin
              id="senha"
              nome="senha"
              rotulo="SENHA"
              tipo="password"
              autocomplete="current-password"
              placeholder="DIGITE SUA SENHA"
              icone={iconeCadeado}
              valor={senha}
              erro={erroSenha}
              inputRef={senhaRef}
              onChange={(evento) => setSenha(evento.target.value)}
              onBlur={atualizarVisitado('senha')}
            />

            <div className="mb-4 text-right">
              <Link to="/em-breve" className="text-[13px] text-[#b47cff] no-underline hover:text-[#d2adff] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b47cff]">
                Esqueceu sua senha?
              </Link>
            </div>

            <button type="submit" className="mx-auto mb-[22px] flex min-h-[52px] w-full items-center justify-center rounded-[15px] bg-[#72118f] text-xs font-semibold text-white transition-colors hover:-translate-y-0.5 hover:bg-[#8d18b0] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#b47cff]">
              ENTRAR
            </button>

            <p className="mb-0 text-center text-[13px] text-[#dddddd]">
              Ainda não tem uma conta?{' '}
              <Link to="/cadastro" className="text-[#b47cff] no-underline hover:text-[#d2adff] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b47cff]">
                Criar conta
              </Link>
            </p>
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

      {credenciaisInvalidas && (
        <div className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/70 p-4" role="presentation">
          <section role="alertdialog" aria-modal="true" aria-labelledby="titulo-erro-login" className="relative w-full max-w-md rounded-2xl border border-white/10 bg-[#17171e] p-6 text-center text-white shadow-2xl sm:p-8">
            <button
              ref={fecharErroRef}
              type="button"
              onClick={() => {
                setCredenciaisInvalidas(false)
                window.requestAnimationFrame(() => senhaRef.current?.focus())
              }}
              className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#aaa6b5] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff]"
              aria-label="Fechar aviso"
            >
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#ff6b75]/15 text-3xl text-[#ff8b93]" aria-hidden="true">!</div>
            <h2 id="titulo-erro-login" className="mb-2 text-2xl font-semibold">Não foi possível entrar</h2>
            <p className="mb-6 text-[#d8d8df]">E-mail ou senha incorretos.</p>
            <button ref={tentarNovamenteRef} type="button" onClick={() => {
              setCredenciaisInvalidas(false)
              window.requestAnimationFrame(() => senhaRef.current?.focus())
            }} className="w-full rounded-xl bg-[#a020f0] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#8a1bd1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff]">
              Tentar novamente
            </button>
          </section>
        </div>
      )}
    </div>
  )
}

export default Login
