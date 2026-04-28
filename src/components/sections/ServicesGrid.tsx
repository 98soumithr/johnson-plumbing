'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { SERVICES } from '@/data/services'

export function ServicesGrid() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  }

  const serviceIcons: Record<string, string> = {
    'water-heater-repair': '🔥',
    'residential-plumbing': '🏠',
    'hydro-jetting-services': '💦',
    'bathroom-plumbing-services': '🚿',
    'bathroom-remodeling': '✨',
    'drain-cleaning': '🔧',
    'faucet-and-leak-repair': '🪛',
    'gas-line-services': '⚙️',
    'water-filtration': '💧',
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
          <SectionLabel text="Our Services" />
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-navy-900">
            Complete Plumbing Solutions
          </h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          {SERVICES.map((service) => (
            <motion.div key={service.slug} variants={itemVariants}>
              <Link href={`/services/${service.slug}`}>
                <Card className="h-full border-2 border-transparent hover:border-copper-500">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl mt-1">
                      {serviceIcons[service.slug] || '🔧'}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-navy-900 mb-3 group-hover:text-copper-500 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-text-muted text-sm mb-4 line-clamp-2">
                        {service.heroBody}
                      </p>
                      <div className="text-copper-500 font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                        Learn more
                        <span>→</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
