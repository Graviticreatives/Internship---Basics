import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Landing from './pages/Landing.jsx'
import Contact from './pages/Contact.jsx'

export default function App(){
  return (
    <div>
      <header className="site-header">
        <div className="container">
          <Link to="/" className="brand">Graviti Creatives</Link>
          <nav className="nav">
            <a href="#features">Features</a>
            <a href="#process">Process</a>
            <Link className="btn" to="/contact">Start a Project</Link>
          </nav>
        </div>
      </header>

      <main id="main" className="container">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="container">
          <small>© Graviti Creatives</small>
          <nav className="nav"><a href="#" rel="noopener">LinkedIn</a></nav>
        </div>
      </footer>
    </div>
  )
}
