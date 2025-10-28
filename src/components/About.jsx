import React from 'react'
import { motion } from 'framer-motion'
import './About.css'
// Resolve asset from src/assets — use v.png if present as a fallback/profile image
import myImage from '../assets/v.png'



const aboutVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

export default function About() {
  return (
    <motion.section id="about" className="section about" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={aboutVariants}>
      <img src={myImage} alt="profile" className="about-avatar" onError={(e)=>{e.currentTarget.onerror=null;e.currentTarget.src=new URL('../assets/react.svg', import.meta.url).href}} />

      <h2>About Me</h2>
      <p>
        I’m a passionate web developer learning React and building awesome websites!
      </p>
      <p>
        I love building interactive and responsive web applications using
        technologies like <strong>React, JavaScript, HTML, CSS, and Tailwind CSS</strong>.
      </p>

      <p>
        My goal is to become a full-stack developer and create real-world
        projects that make an impact. I enjoy learning new technologies, solving
        problems, and continuously improving my skills every day.
      </p>
      <p className="quote">
        “Code is not just code; it’s creativity made visible.” 💻
      </p>
    </motion.section>
  )
}
