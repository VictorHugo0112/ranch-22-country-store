import { Routes, Route } from 'react-router-dom'

import { CarrinhoProvider } from './context/CarrinhoContext.jsx'
import MenuFixo from './components/MenuFixo'
import Footer from './components/Footer'

import Inicio from './pages/Inicio'
import DetalheProduto from './pages/DetalheProduto'
import Masculino from './pages/Masculino'

import Feminino from './pages/Feminino'
import Acessorios from './pages/Acessorios'
import Botas from './pages/Botas'
import Jaquetas from './pages/Jaquetas'
import Chapeus from './pages/Chapeus'

import Sobre from './pages/Sobre'
import Contato from './pages/Contato'
import Trocas from './pages/Trocas'
import Politica from './pages/Politica'
import Servicos from './pages/Servicos'
import Carrinho from './pages/Carrinho'
import Login from './pages/Login'
import Perfil from './pages/Perfil'
import Pesquisa from './pages/Pesquisa'
import CadastrarProduto from './pages/CadastrarProduto'
import NaoEncontrada from './pages/NaoEncontrada'

function App() {
  return (
    <CarrinhoProvider>
      <MenuFixo />

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/produto/:id" element={<DetalheProduto />} />
        <Route path="/CARRINHO" element={<Carrinho />} />
        <Route path="/carrinho" element={<Carrinho />} />

        <Route path="/LOGIN" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/PERFIL" element={<Perfil />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/CADASTRO" element={<Login />} />
        <Route path="/cadastro" element={<Login />} />
        <Route path="/PESQUISA" element={<Pesquisa />} />

        <Route path="/cadastrar-produto" element={<CadastrarProduto />} />
        <Route path="/CADASTRAR-PRODUTO" element={<CadastrarProduto />} />
        <Route path="/admin" element={<CadastrarProduto />} />

        <Route path="/MASCULINO" element={<Masculino />} />
        <Route path="/masculino" element={<Masculino />} />

        <Route path="/FEMININO" element={<Feminino />} />
        <Route path="/feminino" element={<Feminino />} />
        <Route path="/ACESSÓRIOS" element={<Acessorios />} />
        <Route path="/acessorios" element={<Acessorios />} />
        <Route path="/BOTAS" element={<Botas />} />
        <Route path="/JAQUETAS" element={<Jaquetas />} />
        <Route path="/botas" element={<Botas />} />
        <Route path="/CHAPEUS" element={<Chapeus />} />
        <Route path="/chapeus" element={<Chapeus />} />

        <Route path="/SERVICOS" element={<Servicos />} />
        <Route path="/servicos" element={<Servicos />} />
        <Route path="/SOBRE" element={<Sobre />} />
        <Route path="/CONTATO" element={<Contato />} />
        <Route path="/TROCAS" element={<Trocas />} />
        <Route path="/POLITICA" element={<Politica />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Routes>

      <Footer />
    </CarrinhoProvider>
  )
}

export default App
