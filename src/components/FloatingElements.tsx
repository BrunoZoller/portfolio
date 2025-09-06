import React from 'react'
import { motion } from 'framer-motion'

const FloatingElements: React.FC = () => {
  const elements = [
    { size: 80, delay: 0, duration: 20, x: '10%', y: '10%' },
    { size: 60, delay: 2, duration: 25, x: '80%', y: '20%' },
    { size: 40, delay: 4, duration: 30, x: '20%', y: '80%' },
    { size: 100, delay: 6, duration: 22, x: '90%', y: '70%' },
    { size: 50, delay: 8, duration: 28, x: '60%', y: '40%' },
  ]

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((element, index) => (
        <motion.div
          key={index}
          className="absolute rounded-full bg-gradient-to-br from-primary-200/20 to-secondary-200/20 backdrop-blur-sm"
          style={{
            width: element.size,
            height: element.size,
            left: element.x,
            top: element.y,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: element.duration,
            delay: element.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
      
      {/* Gradient Overlays */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-radial from-primary-200/30 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-radial from-secondary-200/30 to-transparent rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-conic from-primary-100/20 via-secondary-100/20 to-primary-100/20 rounded-full blur-3xl animate-spin" style={{ animationDuration: '60s' }} />
    </div>
  )
}

export default FloatingElements
