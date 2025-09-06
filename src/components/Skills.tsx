import React from 'react'
import { motion } from 'framer-motion'
import { Gamepad2, Brain, Music, Palette, Code, Database, Headphones, Brush } from 'lucide-react'

const Skills: React.FC = () => {
  const skillCategories = [
    {
      icon: Gamepad2,
      title: 'Game Development',
      color: 'from-blue-500 to-blue-600',
      skills: ['Unity', 'Unreal Engine', 'C#', 'C++', 'Game Design', 'VR/AR']
    },
    {
      icon: Brain,
      title: 'AI & Machine Learning',
      color: 'from-purple-500 to-purple-600',
      skills: ['Python', 'TensorFlow', 'PyTorch', 'Computer Vision', 'NLP', 'Deep Learning']
    },
    {
      icon: Music,
      title: 'Music Production',
      color: 'from-green-500 to-green-600',
      skills: ['Ableton Live', 'Logic Pro', 'Sound Design', 'Mixing', 'Mastering', 'Composition']
    },
    {
      icon: Palette,
      title: 'Graphic Design',
      color: 'from-pink-500 to-pink-600',
      skills: ['Adobe Creative Suite', 'Figma', 'UI/UX Design', 'Branding', '3D Design', 'Typography']
    }
  ]

  const technologies = [
    { icon: Code, name: 'Programming', items: ['JavaScript', 'TypeScript', 'Python', 'C#', 'C++', 'Rust'] },
    { icon: Database, name: 'Frameworks', items: ['React', 'Node.js', 'Unity', 'TensorFlow', 'Express', 'Next.js'] },
    { icon: Headphones, name: 'Audio Tools', items: ['Ableton Live', 'Logic Pro', 'Pro Tools', 'Reaper', 'Max/MSP', 'Pure Data'] },
    { icon: Brush, name: 'Design Tools', items: ['Photoshop', 'Illustrator', 'After Effects', 'Figma', 'Blender', 'Cinema 4D'] }
  ]

  return (
    <section id="skills" className="section-padding">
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
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-large max-w-3xl mx-auto">
            A comprehensive toolkit built through years of dedicated learning and practical application
          </p>
        </motion.div>

        {/* Main Skills */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mb-20">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-6 rounded-2xl hover-lift group"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={28} className="text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-primary-600 transition-colors">
                  {category.title}
                </h3>
                
                <div className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: (index * 0.1) + (skillIndex * 0.05) }}
                      viewport={{ once: true }}
                      className="text-sm text-gray-600 bg-gray-50 px-3 py-1 rounded-full inline-block mr-2 mb-2"
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass-card p-8 rounded-2xl"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            Technologies & Tools
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            {technologies.map((tech, index) => {
              const Icon = tech.icon
              return (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon size={24} className="text-primary-600" />
                  </div>
                  
                  <h4 className="font-semibold text-gray-800 mb-3">{tech.name}</h4>
                  
                  <div className="space-y-1">
                    {tech.items.map((item, itemIndex) => (
                      <motion.p
                        key={item}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.4, delay: (index * 0.1) + (itemIndex * 0.05) }}
                        viewport={{ once: true }}
                        className="text-sm text-gray-600"
                      >
                        {item}
                      </motion.p>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
