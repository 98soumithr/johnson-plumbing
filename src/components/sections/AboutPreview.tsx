'use client'

import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { SectionLabel } from '@/components/ui/SectionLabel'

export function AboutPreview() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // Image moves at 0.6x scroll speed
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 120])

  // Background decorative geometry at 0.25x
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 50])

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
    <div ref={ref} className="relative py-section-md bg-cream-100 overflow-hidden">
      {/* Background decorative geometry */}
      <motion.div
        style={{ y: bgY }}
        className="absolute top-0 right-0 w-96 h-96 bg-copper-300 rounded-full opacity-5 blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image with parallax */}
          <motion.div
            style={{ y: imageY }}
            className="relative h-96 lg:h-[500px] rounded-lg overflow-hidden shadow-lg"
          >
            <img
              src="https://placehold.co/500x600?text=About+Johnson+%26+Sons"
              alt="Johnson & Sons Plumbing Team"
              className="w-full h-full object-cover"
            />
            {/* Rooster watermark style overlay */}
            <div className="absolute top-8 right-8 text-6xl opacity-20">🐓</div>
          </motion.div>

          {/* Right: Text content with stagger */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants}>
              <SectionLabel text="About Us" />
            </motion.div>

            <motion.h2
              className="text-4xl lg:text-5xl font-display font-bold text-navy-900 mb-6"
              variants={itemVariants}
            >
              30 Years of Trusted Service
            </motion.h2>

            <motion.p
              className="text-lg text-text-muted mb-6 leading-relaxed"
              variants={itemVariants}
            >
              Johnson & Sons Plumbing was founded on a simple principle: honest work,
              fair pricing, and customer care that goes beyond the job. For three decades,
              we've been Sarasota's trusted choice for everything from emergency repairs
              to complete renovations.
            </motion.p>

            <motion.p
              className="text-lg text-text-muted mb-8 leading-relaxed"
              variants={itemVariants}
            >
              Our team of licensed, insured professionals brings expertise, respect for
              your home, and a commitment to getting it right the first time. Whether
              you're facing a burst pipe at 3 AM or planning a bathroom remodel, we're here
              to help.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              variants={itemVariants}
            >
              <Link href="/about">
                <Button>Learn Our Story</Button>
              </Link>
              <Link href="/contact">
                <Button variant="secondary">Get in Touch</Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
