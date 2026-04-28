'use client'

import { motion } from 'framer-motion'

export function PartnerLogos() {
  const partners = [
    { name: 'HALO', logo: 'https://placehold.co/150x60?text=HALO' },
    { name: 'Viega', logo: 'https://placehold.co/150x60?text=Viega' },
    { name: 'State Water Heaters', logo: 'https://placehold.co/150x60?text=State' },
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  }

  return (
    <section className="py-section-md bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          className="text-center text-text-muted font-semibold mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          Trusted by leading brands
        </motion.p>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-12 lg:gap-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          {partners.map((partner) => (
            <motion.div
              key={partner.name}
              className="grayscale hover:grayscale-0 transition-all duration-300"
              variants={itemVariants}
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="h-16 object-contain opacity-70 hover:opacity-100 transition-opacity"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
