import Link from 'next/link'
import { NAV_LINKS } from '@/data/navigation'
import { COMPANY } from '@/data/company'

interface MobileNavProps {
  onClose: () => void
}

export function MobileNav({ onClose }: MobileNavProps) {
  return (
    <div className="md:hidden bg-navy-900 text-text-inverse">
      <nav className="flex flex-col py-4">
        {NAV_LINKS.map((link) => (
          <div key={link.href}>
            <Link
              href={link.href}
              onClick={onClose}
              className="block px-6 py-3 hover:bg-navy-800 transition-colors"
            >
              {link.label}
            </Link>
            {link.children && (
              <div className="bg-navy-800">
                {link.children.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    onClick={onClose}
                    className="block px-9 py-2 text-sm hover:bg-navy-700 transition-colors"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
        <a
          href={`tel:${COMPANY.phone}`}
          className="block px-6 py-3 text-copper-300 font-semibold hover:bg-navy-800 transition-colors border-t border-navy-700"
        >
          📞 Call: {COMPANY.phone}
        </a>
      </nav>
    </div>
  )
}
