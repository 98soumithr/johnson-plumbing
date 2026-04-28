export interface NavLink {
  label: string
  href: string
  children?: NavLink[]
}

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Water Heater Repair", href: "/services/water-heater-repair" },
      { label: "Residential Plumbing", href: "/services/residential-plumbing" },
      { label: "Hydro Jetting", href: "/services/hydro-jetting-services" },
      { label: "Bathroom Plumbing", href: "/services/bathroom-plumbing-services" },
      { label: "Bathroom Remodeling", href: "/services/bathroom-remodeling" },
      { label: "Drain Cleaning", href: "/services/drain-cleaning" },
      { label: "Faucet & Leak Repair", href: "/services/faucet-and-leak-repair" },
      { label: "Gas Line Services", href: "/services/gas-line-services" },
      { label: "Water Filtration", href: "/services/water-filtration" },
    ],
  },
  { label: "Reviews", href: "/reviews" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
]
