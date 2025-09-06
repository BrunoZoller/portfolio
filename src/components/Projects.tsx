import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, Play, Eye } from 'lucide-react'

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all')

  const projects = [
    {
      id: 1,
      title: 'Neural Network Visualizer',
      description: 'Interactive web application for visualizing and understanding neural network architectures and training processes.',
      category: 'ai',
      image: '/api/placeholder/400/300',
      tech: ['React', 'D3.js', 'Python', 'TensorFlow'],
      demoUrl: '#',
      codeUrl: '#',
      featured: true
    },
    {
      id: 2,
      title: 'Immersive VR Adventure',
      description: 'A story-driven VR experience combining puzzle-solving with emotional narrative elements.',
      category: 'game',
      image: '/api/placeholder/400/300',
      tech: ['Unity', 'C#', 'VR SDK', 'Blender'],
      demoUrl: '#',
      codeUrl: '#',
      featured: true
    },
    {
      id: 3,
      title: 'Ambient Soundscape Album',
      description: 'A collection of atmospheric compositions designed for relaxation and focus.',
      category: 'music',
      image: '/api/placeholder/400/300',
      tech: ['Ableton Live', 'Field Recording', 'Sound Design'],
      demoUrl: '#',
      featured: false
    },
    {
      id: 4,
      title: 'Brand Identity System',
      description: 'Complete visual identity design for a sustainable technology startup.',
      category: 'design',
      image: '/api/placeholder/400/300',
      tech: ['Illustrator', 'Photoshop', 'Figma'],
      demoUrl: '#',
      featured: true
    },
    {
      id: 5,
      title: 'AI-Powered Music Generator',
      description: 'Machine learning model that generates original music based on style preferences.',
      category: 'ai',
      image: '/api/placeholder/400/300',
      tech: ['Python', 'PyTorch', 'MIDI', 'React'],
      demoUrl: '#',
      codeUrl: '#',
      featured: false
    },
    {
      id: 6,
      title: 'Multiplayer Strategy Game',
      description: 'Real-time strategy game with advanced AI opponents and online multiplayer.',
      category: 'game',
      image: '/api/placeholder/400/300',
      tech: ['Unity', 'C#', 'Photon', 'AI Pathfinding'],
      demoUrl: '#',
      codeUrl: '#',
      featured: false
    }
  ]

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'game', label: 'Game Dev' },
    { id: 'ai', label: 'AI/ML' },
    { id: 'music', label: 'Music' },
    { id: 'design', label: 'Design' }
  ]

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter)

  return (
    <section id="projects" className="section-padding bg-white/30">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="heading-secondary text-gray-800 mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-large max-w-3xl mx-auto">
            A showcase of my latest work across different disciplines, demonstrating 
            technical expertise and creative vision.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filter) => (
            <motion.button
              key={filter.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'glass-card text-gray-600 hover:text-primary-600'
              }`}
            >
              {filter.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card rounded-2xl overflow-hidden hover-lift group"
              >
                {/* Project Image */}
                <div className="relative h-48 bg-gradient-to-br from-primary-100 to-secondary-100 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                      <Eye size={24} className="text-white/70" />
                    </div>
                  </div>
                  {project.featured && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary-600 text-white text-xs font-medium px-3 py-1 rounded-full">
                        Featured
                      </span>
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-primary-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <motion.a
                      href={project.demoUrl}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 bg-primary-600 text-white text-center py-2 px-4 rounded-lg font-medium hover:bg-primary-700 transition-colors flex items-center justify-center gap-2"
                    >
                      {project.category === 'music' ? <Play size={16} /> : <ExternalLink size={16} />}
                      {project.category === 'music' ? 'Listen' : 'View'}
                    </motion.a>
                    
                    {project.codeUrl && (
                      <motion.a
                        href={project.codeUrl}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-2 glass-card rounded-lg text-gray-600 hover:text-primary-600 transition-colors"
                      >
                        <Github size={20} />
                      </motion.a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All Projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="button-secondary inline-flex items-center gap-2"
          >
            View All Projects
            <ExternalLink size={20} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
