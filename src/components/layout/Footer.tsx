import Link from 'next/link'
import { COMPANY } from '@/data/company'
import { NAV_LINKS } from '@/data/navigation'

export function Footer() {
  return (
    <footer className="bg-navy-900 text-text-inverse py-section-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-display font-bold mb-4">
              Johnson &amp; Sons
            </h3>
            <p className="text-text-inverse/80 mb-4">
              {COMPANY.yearsInBusiness}+ years of trusted plumbing service in Sarasota.
            </p>
            <a
              href={`tel:${COMPANY.phone}`}
              className="text-copper-300 font-semibold hover:text-copper-200 transition-colors"
            >
              📞 {COMPANY.phone}
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-copper-300">Quick Links</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-inverse/80 hover:text-copper-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4 text-copper-300">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/services/water-heater-repair"
                  className="text-text-inverse/80 hover:text-copper-300 transition-colors"
                >
                  Water Heater Repair
                </Link>
              </li>
              <li>
                <Link
                  href="/services/drain-cleaning"
                  className="text-text-inverse/80 hover:text-copper-300 transition-colors"
                >
                  Drain Cleaning
                </Link>
              </li>
              <li>
                <Link
                  href="/services/hydro-jetting-services"
                  className="text-text-inverse/80 hover:text-copper-300 transition-colors"
                >
                  Hydro Jetting
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-text-inverse/80 hover:text-copper-300 transition-colors"
                >
                  All Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-copper-300">Contact</h4>
            <div className="space-y-3 text-text-inverse/80">
              <p>📍 {COMPANY.address}</p>
              <p>📧 {COMPANY.email}</p>
              <p>⏰ {COMPANY.hours.emergency}</p>
              <p className="text-sm">
                All major service areas in Sarasota County
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-navy-700 pt-8 text-center text-text-inverse/60 text-sm">
          <p>
            © {new Date().getFullYear()} Johnson &amp; Sons Plumbing. All rights reserved.
          </p>
          <p className="mt-2">
            Licensed • Insured • Bonded • Available 24/7 for Emergencies
          </p>
        </div>
      </div>
    </footer>
  )
}
