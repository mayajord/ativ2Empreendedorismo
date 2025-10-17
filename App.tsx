import React, { useEffect } from 'react'
import { Routes, Route, Link, Outlet } from 'react-router-dom'
import './App.css'

function Layout() {
  return (
    <div className="app">
      <nav className="nav">
        <h1>Meu Site</h1>
        <div className="links">
          <Link to="/">Home</Link>
          <Link to="/sobre">Sobre</Link>
          <Link to="/contato">Contato</Link>
        </div>
      </nav>

      <main className="main">
        <Outlet />
      </main>

      <footer className="footer">
        <p>© 2024 - Meu Site</p>
      </footer>
    </div>
  )
}

function Home() {
  return (
    <div className="page">
      <h2>🏠 Home</h2>
      <p>Bem-vindo à página inicial!</p>
    </div>
  )
}

function Sobre() {
  return (
    <div className="page">
      <h2>👨‍💻 Sobre</h2>
      <p>Esta é a página sobre.</p>
    </div>
  )
}

function Contato() {
  return (
    <div className="page">
      <h2>📞 Contato</h2>
      <p>Fale conosco.</p>
    </div>
  )
}

export default function App() {
  useEffect(() => {
    console.log('App.tsx montado')
  }, [])

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="sobre" element={<Sobre />} />
        <Route path="contato" element={<Contato />} />
      </Route>
    </Routes>
  )
}
