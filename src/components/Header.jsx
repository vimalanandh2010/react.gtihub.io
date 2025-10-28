import React from 'react'
import { motion } from 'framer-motion'
import './Header.css'

const navVariants = {
  hidden: { y: -30, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
}

export default function Header({ toggleTheme, darkMode }) {
  return (
    <motion.header initial="hidden" animate="visible" variants={navVariants}>
      <nav>
        <h1>My Portfolio</h1>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <div>
          <button onClick={toggleTheme} aria-label="Toggle theme" className="btn">
            {darkMode ? 'Light' : 'Dark'}
          </button>
        </div>
      </nav>
    </motion.header>
  )
}
