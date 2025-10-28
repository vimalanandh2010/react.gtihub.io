import React from 'react'
import { motion } from 'framer-motion'
import projects from '../data/projects.json'
import ProjectCard from './ProjectCard'
import './Projects.css'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12
    }
  }
}

export default function Projects() {
  return (
    <motion.section id="projects" className="projects section" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants}>
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((p, idx) => (
          <ProjectCard key={idx} {...p} />
        ))}
      </div>
    </motion.section>
  )
}
