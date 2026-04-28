'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { TESTIMONIALS } from '@/data/testimonials'

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0)

  const next = () => {
    setCurrent((prev) => (prev + 1) % TESTIMONIALS.length)
  }

  const prev = () => {
    setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  const testimonial = TESTIMONIALS[current]

  // Show 3 cards on desktop, current in middle
  const getCardIndices = () => {
    const indices = []
    for (let i = -1; i <= 1; i++) {
      indices.push((current + i + TESTIMONIALS.length) % TESTIMONIALS.length)
    }
    return indices
  }

  return (
    <section className="py-section-lg bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <SectionLabel text="Testimonials" />
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-navy-900">
            What Our Customers Say
          </h2>
        </motion.div>

        {/* Desktop: 3-card carousel */}
        <div className="hidden lg:grid grid-cols-3 gap-8 mb-12">
          {getCardIndices().map((index, position) => {
            const card = TESTIMONIALS[index]
            const isCenter = position === 1

            return (
              <motion.div
                key={index}
                layout
                initial={{ opacity: 0, scale: isCenter ? 1 : 0.9 }}
                animate={{ opacity: isCenter ? 1 : 0.6, scale: isCenter ? 1 : 0.9 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                <Card className={isCenter ? 'ring-2 ring-copper-500' : ''}>
                  <div className="flex gap-1 mb-4">
                    {Array(5).fill(0).map((_, i) => (
                      <span key={i} className={i < card.rating ? 'text-copper-500' : 'text-gray-300'}>
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-text-primary mb-4 leading-relaxed italic">
                    "{card.text}"
                  </p>
                  <p className="font-semibold text-navy-900">{card.name}</p>
                  <p className="text-text-muted text-sm">{card.city}</p>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Mobile: Single card */}
        <div className="lg:hidden mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <Card>
                <div className="flex gap-1 mb-4">
                  {Array(5).fill(0).map((_, i) => (
                    <span key={i} className={i < testimonial.rating ? 'text-copper-500' : 'text-gray-300'}>
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-text-primary mb-4 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <p className="font-semibold text-navy-900">{testimonial.name}</p>
                <p className="text-text-muted text-sm">{testimonial.city}</p>
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={prev}
            className="p-3 rounded-full border-2 border-copper-500 text-copper-500 hover:bg-copper-500 hover:text-white transition-all"
            aria-label="Previous testimonial"
          >
            ←
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrent(index)}
                className={`h-2 rounded-full transition-all ${
                  index === current
                    ? 'bg-copper-500 w-6'
                    : 'bg-gray-300 w-2 hover:bg-gray-400'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="p-3 rounded-full border-2 border-copper-500 text-copper-500 hover:bg-copper-500 hover:text-white transition-all"
            aria-label="Next testimonial"
          >
            →
          </button>
        </div>

        {/* Counter */}
        <p className="text-center text-text-muted mt-6">
          {current + 1} of {TESTIMONIALS.length}
        </p>
      </div>
    </section>
  )
}
