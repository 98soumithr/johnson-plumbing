'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { COMPANY } from '@/data/company'

export function CtaBanner() {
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
    <motion.section
      className="bg-navy-900 text-text-inverse py-section-lg"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={containerVariants}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          className="text-4xl lg:text-5xl font-display font-bold mb-6"
          variants={itemVariants}
        >
          Need a Plumber Now?
        </motion.h2>

        <motion.p
          className="text-xl text-text-inverse/80 mb-10 max-w-2xl mx-auto"
          variants={itemVariants}
        >
          Available 24/7 for emergencies. Call us now or request a free quote online.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
          variants={itemVariants}
        >
          <a href={`tel:${COMPANY.phone}`}>
            <Button className="px-8 py-4 text-lg bg-copper-500 hover:bg-copper-400">
              📞 {COMPANY.phone}
            </Button>
          </a>

          <Link href="/contact">
            <Button variant="secondary" className="px-8 py-4 text-lg border-2 border-copper-300 text-copper-300 hover:bg-copper-300 hover:text-navy-900">
              Get a Free Quote
            </Button>
          </Link>
        </motion.div>

        <motion.p
          className="mt-8 text-text-inverse/60 text-sm"
          variants={itemVariants}
        >
          Licensed • Insured • Bonded • All service areas in Sarasota County
        </motion.p>
      </div>
    </motion.section>
  )
}
