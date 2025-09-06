import React from 'react'
import { motion } from 'framer-motion'

const About: React.FC = () => {
  const disciplines = [
    {
      title: 'Game Development',
      description: 'Creating immersive interactive experiences with cutting-edge game engines and technologies.',
      highlight: '5+ Years Experience'
    },
    {
      title: 'AI & Machine Learning',
      description: 'Developing intelligent systems and algorithms that solve complex real-world problems.',
      highlight: 'Research Published'
    },
    {
      title: 'Music Production',
      description: 'Composing and producing original soundtracks, beats, and immersive audio experiences.',
      highlight: '100+ Tracks Created'
    },
    {
      title: 'Graphic Design',
      description: 'Crafting compelling visual narratives and brand experiences that resonate with audiences.',
      highlight: 'Award-Winning Work'
    }
  ]

  return (
    <section id="about" className="section-padding" style={{ background: 'rgba(255, 255, 255, 0.3)' }}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="heading-secondary text-gray-800 mb-6">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-large max-w-4xl mx-auto">
            I'm a passionate multi-disciplinary creative who thrives at the intersection 
            of technology and artistry. With expertise spanning game development, AI, 
            music production, and graphic design, I bring a unique perspective to every project.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {disciplines.map((discipline, index) => (
            <motion.div
              key={discipline.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-2xl hover-lift group"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                  {discipline.title}
                </h3>
                <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                  {discipline.highlight}
                </span>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {discipline.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="glass-card p-8 rounded-2xl max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">My Philosophy</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              "I believe that the most impactful creations emerge when technical excellence 
              meets artistic vision. Every project is an opportunity to push boundaries, 
              explore new possibilities, and create something that truly matters."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
