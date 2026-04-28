'use client'

import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { SectionLabel } from '@/components/ui/SectionLabel'

export function WhyChooseUs() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // Background pipe texture drifts at 0.3x
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 80])

  const pillars = [
    {
      icon: '🎯',
      title: 'Expert Technicians',
      description:
        'Licensed, insured, and trained on the latest plumbing techniques. Every job is done to code and done right.',
    },
    {
      icon: '⏰',
      title: 'Always Available',
      description:
        'Emergency at 2 AM on a Sunday? We answer. 24/7 availability means your plumbing crisis is our priority.',
    },
    {
      icon: '💰',
      title: 'Transparent Pricing',
      description:
        'Free estimates, no hidden fees, and upfront quotes. You know exactly what you're paying before we start.',
    },
  ]

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  }

  return (
    <div ref={ref} className="relative py-section-lg bg-navy-900 text-text-inverse overflow-hidden">
      {/* Background texture at 0.3x parallax */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 opacity-10 pointer-events-none"
      >
        <svg
          className="w-full h-full"
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id="pipes" x="100" y="100" width="200" height="200" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="200" y2="200" stroke="#E8B07A" strokeWidth="2" />
              <line x1="200" y1="0" x2="0" y2="200" stroke="#E8B07A" strokeWidth="2" />
            </pattern>
          </defs>
          <rect width="1200" height="800" fill="url(#pipes)" />
        </svg>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <SectionLabel text="Why Choose Us" />
          <h2 className="text-4xl lg:text-5xl font-display font-bold mb-4">
            The Johnson & Sons Difference
          </h2>
        </motion.div>

        {/* Pillars Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          {pillars.map((pillar) => (
            <motion.div
              key={pillar.title}
              className="text-center"
              variants={itemVariants}
            >
              <div className="text-6xl mb-6 inline-block">{pillar.icon}</div>
              <h3 className="text-2xl font-semibold mb-4 text-copper-300">
                {pillar.title}
              </h3>
              <p className="text-text-inverse/80 leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
