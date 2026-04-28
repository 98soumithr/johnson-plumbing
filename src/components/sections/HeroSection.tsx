'use client'

import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { COMPANY } from '@/data/company'

export function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  // Layer 1: Background gradient mesh at 0.2x speed
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 80])

  // Layer 2: Copper orbs at 0.35x speed
  const orbY = useTransform(scrollYProgress, [0, 1], [0, 140])

  // Layer 3: Hero image at 0.5x speed
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 200])

  return (
    <div ref={ref} className="relative min-h-screen overflow-hidden bg-white">
      {/* Layer 1: Gradient mesh background */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 opacity-95" />
        <svg
          className="absolute inset-0 w-full h-full opacity-10"
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <filter id="blur">
              <feGaussianBlur in="SourceGraphic" stdDeviation="40" />
            </filter>
          </defs>
          <circle cx="200" cy="100" r="150" fill="#E8B07A" filter="url(#blur)" />
          <circle cx="1000" cy="700" r="200" fill="#C17D3C" filter="url(#blur)" />
        </svg>
      </motion.div>

      {/* Layer 2: Blurred copper orbs */}
      <motion.div
        style={{ y: orbY }}
        className="absolute inset-0 z-1 pointer-events-none"
      >
        <div className="absolute top-20 right-10 w-96 h-96 bg-copper-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-copper-500 rounded-full mix-blend-screen filter blur-3xl opacity-15" />
      </motion.div>

      {/* Layer 3: Hero image */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 z-2 opacity-40"
      >
        <img
          src="https://placehold.co/1200x800?text=Professional+Plumbing"
          alt="Johnson & Sons Plumbing"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Layer 4: Content (no parallax, natural scroll) */}
      <motion.div
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="max-w-4xl text-center">
          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-white mb-6 leading-tight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Trusted Plumbing for Sarasota
          </motion.h1>

          <motion.p
            className="text-xl sm:text-2xl text-text-inverse/90 mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            30+ years of expert service. Emergency or routine — we're here 24/7.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <Link href="/contact">
              <Button className="px-8 py-4 text-lg">Get a Free Quote</Button>
            </Link>
            <a href={`tel:${COMPANY.phone}`}>
              <Button variant="secondary" className="px-8 py-4 text-lg">
                📞 {COMPANY.phone}
              </Button>
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Layer 5: Floating badge cards with 0.7x parallax */}
      <motion.div
        style={{
          y: useTransform(scrollYProgress, [0, 1], [0, 140]),
        }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 w-full max-w-4xl px-4"
      >
        <div className="grid grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-white/95 rounded-lg p-4 sm:p-6 text-center shadow-lg backdrop-blur">
            <p className="text-3xl sm:text-4xl font-display font-bold text-navy-900 mb-1">30+</p>
            <p className="text-sm sm:text-base text-text-muted">Years Experience</p>
          </div>
          <div className="bg-white/95 rounded-lg p-4 sm:p-6 text-center shadow-lg backdrop-blur">
            <p className="text-3xl sm:text-4xl font-display font-bold text-navy-900 mb-1">1000+</p>
            <p className="text-sm sm:text-base text-text-muted">Happy Customers</p>
          </div>
          <div className="bg-white/95 rounded-lg p-4 sm:p-6 text-center shadow-lg backdrop-blur">
            <p className="text-3xl sm:text-4xl font-display font-bold text-navy-900 mb-1">24/7</p>
            <p className="text-sm sm:text-base text-text-muted">Emergency Service</p>
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <p className="text-white/60 text-sm mb-2">Scroll to explore</p>
        <svg
          className="w-5 h-5 text-white/60 mx-auto"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </div>
  )
}
