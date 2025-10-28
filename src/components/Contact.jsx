import React from 'react'
import { motion } from 'framer-motion'

const contactVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

export default function Contact() {
  return (
    <motion.section id="contact" className="section contact" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={contactVariants}>
      <h2>7806817527</h2>
      <p>Email: vimalanandh78068@example.com</p>
    </motion.section>
  )
}
