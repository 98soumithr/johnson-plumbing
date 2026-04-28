'use client'

import { motion } from 'framer-motion'

export function StatsBar() {
  const stats = [
    { number: '30+', label: 'Years Experience' },
    { number: '1000+', label: 'Happy Customers' },
    { number: '24/7', label: 'Emergency Service' },
    { number: '6', label: 'Service Areas' },
  ]

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  }

  return (
    <motion.div
      className="bg-cream-100 py-section-md"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={containerVariants}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              className="text-center"
              variants={itemVariants}
            >
              <p className="text-5xl lg:text-6xl font-display font-bold text-navy-900 mb-2">
                {stat.number}
              </p>
              <p className="text-text-muted font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
