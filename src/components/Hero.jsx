import React from 'react'
import { motion } from 'framer-motion'
import reactSvg from '../assets/react.svg'
import vImg from '../assets/v.png'
import './Hero.css'

const heroVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
}

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-inner container">
        <motion.div className="hero-content" initial="hidden" animate="visible" variants={heroVariants}>
          <h1 className="hero-title">Hi, I’m vimalanandh </h1>
          <p className="hero-sub">This is my Portfolio</p>
          <div className="hero-ctas">
            <a className="btn" href="#projects">See Projects</a>
            <a className="btn btn-outline" href="#contact">Contact Me</a>
          </div>
        </motion.div>

        {/* removed right-side avatar to avoid duplicate profile image; About section shows the main avatar */}
      </div>
      <svg className="hero-wave" viewBox="0 0 1440 120" preserveAspectRatio="none"><path fill="var(--bg)" d="M0,96L48,101.3C96,107,192,117,288,106.7C384,96,480,64,576,74.7C672,85,768,139,864,154.7C960,171,1056,149,1152,122.7C1248,96,1344,64,1392,48L1440,32L1440,160L1392,160C1344,160,1248,160,1152,160C1056,160,960,160,864,160C768,160,672,160,576,160C480,160,384,160,288,160C192,160,96,160,48,160L0,160Z"></path></svg>
    </header>
  )
}
