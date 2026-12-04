import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Páginas principais
import Home from './pages/Home'
import Lobby from './pages/Lobby/Lobby'
import Estatisticas from './pages/Estatisticas/Estatisticas'
import EmBreve from './pages/EmBreve'

// Autenticação
import Login from './pages/Autenticacao/Login'
import Cadastro from './pages/Autenticacao/Cadastro'

// Sobre
import ConteudoAdicional from './pages/Sobre/ConteudoAdicional'
import InformacoesTecnicas from './pages/Sobre/InformacoesTecnicas'


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Paginas Principais */}
        <Route path="/" element={<Home />} />
        <Route path="/lobby" element={<Lobby />} />
        <Route path="/estatisticas" element={<Estatisticas />} />

        {/* Autenticação */}
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />

        {/* Outras páginas */}
        <Route path="/em-breve" element={<EmBreve />} />
        <Route path="/sobre/conteudo-adicional" element={<ConteudoAdicional />} />
        <Route path="/sobre/informacoes-tecnicas" element={<InformacoesTecnicas />} />


      </Routes>
    </BrowserRouter>
  )
}

export default App