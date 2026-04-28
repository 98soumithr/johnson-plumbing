'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { NAV_LINKS } from '@/data/navigation'
import { COMPANY } from '@/data/company'
import { MobileNav } from './MobileNav'

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <h1 className="text-xl font-display font-bold text-navy-900">
              Johnson &amp; Sons
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <div key={link.href} className="relative group">
                <Link
                  href={link.href}
                  className="text-text-primary hover:text-copper-500 transition-colors text-sm font-medium"
                >
                  {link.label}
                </Link>

                {link.children && (
                  <div className="hidden group-hover:block absolute left-0 mt-0 w-48 bg-white rounded-lg shadow-lg py-2">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-text-primary hover:bg-cream-100 hover:text-copper-500"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Phone CTA and Mobile Menu */}
          <div className="flex items-center gap-4">
            <a
              href={`tel:${COMPANY.phone}`}
              className="hidden sm:flex items-center gap-2 text-copper-500 font-semibold hover:text-copper-400 transition-colors"
            >
              📞 {COMPANY.phone}
            </a>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-text-primary hover:text-copper-500"
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <MobileNav onClose={() => setIsMobileMenuOpen(false)} />
      )}
    </header>
  )
}
