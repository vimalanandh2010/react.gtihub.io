import React from 'react'
import { motion } from 'framer-motion'
import './ProjectCard.css'

const cardVariants = {
  offscreen: { y: 50, opacity: 0 },
  onscreen: { y: 0, opacity: 1, transition: { type: 'spring', bounce: 0.2, duration: 0.6 } }
}

export default function ProjectCard({ title, description, image, tech, link }) {
  let resolvedImage = image
  try {
    if (image && (image.startsWith('./') || image.startsWith('../'))) {
      resolvedImage = new URL(image, import.meta.url).href
    }
  } catch (e) {
    // keep original image string if resolution fails
    resolvedImage = image
  }

  return (
    <motion.article
      className="project-card"
      initial="offscreen"
      whileInView="onscreen"
      viewport={{ once: true, amount: 0.2 }}
      variants={cardVariants}
      whileHover={{ scale: 1.02 }}
    >
      <div className="project-info">
        <h3>{title}</h3>
        <p className="project-desc">{description}</p>
        <p className="project-tech"><strong>Tech:</strong> {tech}</p>
        {link && (
          <p className="project-link"><a href={link} target="_blank" rel="noopener noreferrer">View</a></p>
        )}
      </div>
    </motion.article>
  )
}
