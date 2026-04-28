'use client'

import { motion } from 'framer-motion'

export function TrustBar() {
  const items = [
    '✓ Licensed & Insured',
    '✓ 30+ Years Experience',
    '✓ 24/7 Emergency Service',
    "✓ Sarasota's #1 Choice",
  ]

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  }

  return (
    <motion.div
      className="bg-navy-900 text-text-inverse py-6"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={containerVariants}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
          {items.map((item) => (
            <motion.div
              key={item}
              className="text-center lg:text-left font-semibold text-copper-300"
              variants={itemVariants}
            >
              {item}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
