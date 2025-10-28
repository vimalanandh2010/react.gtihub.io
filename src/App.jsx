import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark-mode', darkMode)
  }, [darkMode])

  const toggleTheme = () => setDarkMode(prev => !prev)

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <Header toggleTheme={toggleTheme} darkMode={darkMode} />
      <Hero />
      <main>
        <div className="container">
          <About />
          <Projects />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default App
