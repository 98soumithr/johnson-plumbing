export interface FAQ {
  question: string
  answer: string
}

export interface ProcessStep {
  number: number
  title: string
  description: string
}

export interface Pillar {
  title: string
  description: string
  icon: string
}

export interface Service {
  slug: string
  title: string
  metaTitle: string
  metaDescription: string
  heroImage: string
  heroBody: string
  whatIs: { heading: string; body: string }
  process?: ProcessStep[]
  benefits?: string[]
  warningSigns: string[]
  whyTrustUs: Pillar[]
  faqs: FAQ[]
  relatedServices: string[]
}

export const SERVICES: Service[] = [
  {
    slug: "water-heater-repair",
    title: "Water Heater Repair & Replacement",
    metaTitle: "Water Heater Repair in Sarasota | 24/7 Emergency Service",
    metaDescription: "Expert water heater repair and replacement. Fast service, same-day solutions. Licensed plumbers serving Sarasota.",
    heroImage: "/images/hero-water-heater.jpg",
    heroBody: "Your water heater is one of the most essential systems in your home. When it fails, we're here to fix it—fast.",
    whatIs: {
      heading: "What is Water Heater Repair?",
      body: "Water heater repair involves diagnosing and fixing issues with your home's water heating system. Common problems include leaks, no hot water, strange noises, and sediment buildup. We repair tank-based and tankless systems.",
    },
    benefits: [
      "Restore hot water quickly",
      "Extend the life of your system",
      "Improve energy efficiency",
      "Prevent water damage from leaks",
      "Save money on energy bills",
    ],
    warningSigns: [
      "No hot water",
      "Lukewarm water only",
      "Rusty water",
      "Strange noises or rumbling",
      "Leaking water around the tank",
      "Water pooling under the heater",
    ],
    whyTrustUs: [
      {
        title: "30+ Years Experience",
        description: "We've been serving Sarasota for three decades with proven expertise.",
        icon: "⏰",
      },
      {
        title: "24/7 Emergency Service",
        description: "We're available around the clock for urgent water heater issues.",
        icon: "🚨",
      },
      {
        title: "Licensed & Insured",
        description: "All our plumbers are fully licensed, certified, and insured.",
        icon: "✓",
      },
    ],
    faqs: [
      {
        question: "How long does a water heater repair take?",
        answer: "Most repairs take 1-3 hours. Replacements typically take 2-4 hours depending on the system type.",
      },
      {
        question: "Do you replace water heaters?",
        answer: "Yes, we install both traditional tank and modern tankless water heaters with warranties.",
      },
      {
        question: "How much does water heater repair cost?",
        answer: "Repairs range from $150-$500 depending on the issue. We offer free estimates.",
      },
      {
        question: "Is there a warranty on repairs?",
        answer: "Yes, all repairs come with a 1-year parts and labor warranty.",
      },
    ],
    relatedServices: ["residential-plumbing", "water-filtration", "faucet-and-leak-repair"],
  },
  {
    slug: "residential-plumbing",
    title: "Residential Plumbing Services",
    metaTitle: "Residential Plumbing in Sarasota | Full Home Services",
    metaDescription: "Complete residential plumbing solutions. Repairs, installations, inspections. Licensed plumbers available 24/7.",
    heroImage: "/images/hero-residential.jpg",
    heroBody: "From routine maintenance to emergency repairs, we handle all your home's plumbing needs.",
    whatIs: {
      heading: "What is Residential Plumbing?",
      body: "Residential plumbing encompasses all the piping, fixtures, and systems that bring water into your home and remove waste. We handle repairs, maintenance, upgrades, and new installations.",
    },
    warningSigns: [
      "Slow drains",
      "Low water pressure",
      "Leaking pipes",
      "Water stains on walls or ceilings",
      "Mold or mildew growth",
      "Sewage smell",
    ],
    whyTrustUs: [
      {
        title: "Comprehensive Services",
        description: "We handle every aspect of residential plumbing.",
        icon: "🏠",
      },
      {
        title: "Quick Response",
        description: "Same-day service for most emergency calls.",
        icon: "⚡",
      },
      {
        title: "Transparent Pricing",
        description: "No hidden fees, free estimates on all work.",
        icon: "💰",
      },
    ],
    faqs: [
      {
        question: "How often should I have my plumbing inspected?",
        answer: "We recommend annual inspections, or before buying/selling a home.",
      },
      {
        question: "What causes low water pressure?",
        answer: "Common causes include mineral buildup, leaks, or water main issues. We diagnose and fix the root cause.",
      },
      {
        question: "Do you offer plumbing maintenance plans?",
        answer: "Yes, we offer preventative maintenance packages to keep your system running smoothly.",
      },
    ],
    relatedServices: ["water-heater-repair", "drain-cleaning", "faucet-and-leak-repair"],
  },
  {
    slug: "hydro-jetting-services",
    title: "Hydro Jetting Services",
    metaTitle: "Hydro Jetting in Sarasota | Deep Drain Cleaning",
    metaDescription: "Professional hydro jetting removes stubborn clogs and buildup. Fast, effective, environmentally safe.",
    heroImage: "/images/hero-hydro-jetting.jpg",
    heroBody: "Hydro jetting blasts away grease, tree roots, and debris that clog your drains.",
    whatIs: {
      heading: "What is Hydro Jetting?",
      body: "Hydro jetting uses high-pressure water (up to 4000 PSI) to clean pipes from the inside. It removes years of buildup, tree roots, and stubborn blockages without chemicals.",
    },
    process: [
      {
        number: 1,
        title: "Camera Inspection",
        description: "We inspect your pipes with a video camera to identify the clog and pipe condition.",
      },
      {
        number: 2,
        title: "Pressure Assessment",
        description: "We determine the right water pressure for your pipe material and condition.",
      },
      {
        number: 3,
        title: "Hydro Jetting",
        description: "High-pressure water jets clean the pipe walls completely, removing all buildup.",
      },
      {
        number: 4,
        title: "Final Inspection",
        description: "We verify the clog is gone and pipes are clean with a follow-up camera inspection.",
      },
    ],
    warningSigns: [
      "Recurring clogs",
      "Multiple slow drains throughout the home",
      "Sewage backups",
      "Gurgling sounds in drains",
      "Foul odors from drains",
    ],
    whyTrustUs: [
      {
        title: "Advanced Equipment",
        description: "State-of-the-art hydro jetting equipment for thorough cleaning.",
        icon: "⚙️",
      },
      {
        title: "Safe & Eco-Friendly",
        description: "No harsh chemicals—just water and pressure.",
        icon: "🌱",
      },
      {
        title: "Long-Lasting Results",
        description: "Hydro jetting keeps drains clear longer than traditional methods.",
        icon: "✓",
      },
    ],
    faqs: [
      {
        question: "Is hydro jetting safe for all pipes?",
        answer: "Hydro jetting is safe for most pipes, but we always inspect first. Very old or damaged pipes may need different solutions.",
      },
      {
        question: "How long does hydro jetting take?",
        answer: "Most jobs take 1-2 hours, including inspection and cleanup.",
      },
      {
        question: "Will the clog come back?",
        answer: "Hydro jetting removes buildup thoroughly, so clogs are less likely to return soon.",
      },
    ],
    relatedServices: ["drain-cleaning", "residential-plumbing"],
  },
  {
    slug: "bathroom-plumbing-services",
    title: "Bathroom Plumbing Services",
    metaTitle: "Bathroom Plumbing in Sarasota | Expert Installation & Repair",
    metaDescription: "Complete bathroom plumbing services. Fixtures, rough-in, repair. Quality work, fast service.",
    heroImage: "/images/hero-bathroom-plumbing.jpg",
    heroBody: "From toilet repairs to full bathroom remodels, we handle all your bathroom plumbing.",
    whatIs: {
      heading: "What is Bathroom Plumbing?",
      body: "Bathroom plumbing includes all fixtures and pipes related to sinks, toilets, showers, and tubs. We repair, replace, and install all bathroom plumbing components.",
    },
    warningSigns: [
      "Running toilets",
      "Leaking faucets",
      "Slow drains",
      "Water around the toilet base",
      "Mold in shower areas",
      "Low water pressure to fixtures",
    ],
    whyTrustUs: [
      {
        title: "Fixture Expertise",
        description: "We work with all major bathroom fixture brands.",
        icon: "🚿",
      },
      {
        title: "Efficient Installation",
        description: "Minimal disruption to your home during installation.",
        icon: "⚡",
      },
      {
        title: "Remodel Ready",
        description: "We handle rough-in and finished plumbing for bathroom remodels.",
        icon: "🏠",
      },
    ],
    faqs: [
      {
        question: "How much does it cost to install a new bathroom sink?",
        answer: "Installation typically costs $200-$500 including labor, depending on complexity.",
      },
      {
        question: "Do you replace toilets?",
        answer: "Yes, we install modern, efficient toilets and remove old ones.",
      },
      {
        question: "Can you repair a running toilet?",
        answer: "In most cases yes. We'll diagnose the issue and repair or replace components as needed.",
      },
    ],
    relatedServices: ["bathroom-remodeling", "faucet-and-leak-repair", "water-heater-repair"],
  },
  {
    slug: "bathroom-remodeling",
    title: "Bathroom Remodeling",
    metaTitle: "Bathroom Remodeling in Sarasota | Premium Designs & Installation",
    metaDescription: "Complete bathroom remodels from design to completion. Expert plumbing, quality fixtures, fast completion.",
    heroImage: "/images/hero-bathroom-remodeling.jpg",
    heroBody: "Transform your bathroom into a luxurious retreat with our expert remodeling services.",
    whatIs: {
      heading: "What is Bathroom Remodeling?",
      body: "Bathroom remodeling involves complete renovation of your bathroom, including plumbing updates, fixture installation, waterproofing, and more. We handle everything from design to final installation.",
    },
    process: [
      {
        number: 1,
        title: "Design Consultation",
        description: "We discuss your vision, budget, and timeline for the remodel.",
      },
      {
        number: 2,
        title: "Plumbing Plans",
        description: "We layout new plumbing rough-in for your chosen fixture locations.",
      },
      {
        number: 3,
        title: "Installation",
        description: "Professional installation of all plumbing and fixtures.",
      },
      {
        number: 4,
        title: "Inspection & Cleanup",
        description: "Final inspection ensures everything works perfectly and is clean.",
      },
    ],
    warningSigns: [
      "Outdated fixtures",
      "Constant plumbing issues",
      "Mold or water damage",
      "Poor water pressure",
      "Aesthetic concerns",
    ],
    whyTrustUs: [
      {
        title: "Full Service",
        description: "We handle all plumbing aspects of your bathroom remodel.",
        icon: "🔧",
      },
      {
        title: "Quality Fixtures",
        description: "We use premium fixtures and materials.",
        icon: "✨",
      },
      {
        title: "Timely Completion",
        description: "We complete remodels on schedule and on budget.",
        icon: "⏱️",
      },
    ],
    faqs: [
      {
        question: "How long does a bathroom remodel take?",
        answer: "Most bathroom remodels take 2-4 weeks depending on scope. We work efficiently to minimize disruption.",
      },
      {
        question: "Do you offer design services?",
        answer: "We provide plumbing design and layout expertise. For full design, we can refer trusted partners.",
      },
      {
        question: "Can you work with my contractor?",
        answer: "Absolutely. We coordinate with contractors and other trades as needed.",
      },
    ],
    relatedServices: ["bathroom-plumbing-services", "water-heater-repair", "faucet-and-leak-repair"],
  },
  {
    slug: "drain-cleaning",
    title: "Drain Cleaning Services",
    metaTitle: "Drain Cleaning in Sarasota | Fast, Effective Solutions",
    metaDescription: "Professional drain cleaning for clogs and slow drains. Same-day service available.",
    heroImage: "/images/hero-drain-cleaning.jpg",
    heroBody: "Clogged drains slowing you down? We clear them fast with proven methods.",
    whatIs: {
      heading: "What is Drain Cleaning?",
      body: "Drain cleaning removes obstructions from your pipes caused by hair, soap, grease, and other debris. We use several methods from plunging to professional jetting.",
    },
    process: [
      {
        number: 1,
        title: "Diagnosis",
        description: "We determine the clog location and severity.",
      },
      {
        number: 2,
        title: "Method Selection",
        description: "We choose the best cleaning method for your situation.",
      },
      {
        number: 3,
        title: "Cleaning",
        description: "We remove the clog using our selected method.",
      },
      {
        number: 4,
        title: "Verification",
        description: "We test to ensure the drain flows properly.",
      },
    ],
    warningSigns: [
      "Slow drains",
      "Standing water",
      "Gurgling sounds",
      "Foul odors",
      "Recurring clogs",
    ],
    whyTrustUs: [
      {
        title: "Multiple Methods",
        description: "We use plunging, snaking, and hydro jetting as needed.",
        icon: "🔧",
      },
      {
        title: "Fast Response",
        description: "Same-day drain cleaning available most days.",
        icon: "⚡",
      },
      {
        title: "Affordable",
        description: "Competitive pricing on all drain cleaning services.",
        icon: "💰",
      },
    ],
    faqs: [
      {
        question: "How much does drain cleaning cost?",
        answer: "Basic drain cleaning typically costs $150-$300. Hydro jetting costs more but lasts longer.",
      },
      {
        question: "What's your fastest method?",
        answer: "For simple clogs, a plunger or hand snake works fast. For stubborn clogs, hydro jetting is more effective.",
      },
      {
        question: "Do you guarantee results?",
        answer: "Yes, if the clog isn't resolved, we stand behind our work.",
      },
    ],
    relatedServices: ["hydro-jetting-services", "residential-plumbing"],
  },
  {
    slug: "faucet-and-leak-repair",
    title: "Faucet & Leak Repair",
    metaTitle: "Faucet Repair in Sarasota | Stop Leaks Today",
    metaDescription: "Expert faucet and leak repair. Fix dripping taps and water leaks quickly. Same-day service.",
    heroImage: "/images/hero-faucet-leak.jpg",
    heroBody: "A small drip wastes thousands of gallons yearly. We fix leaks fast.",
    whatIs: {
      heading: "What is Faucet & Leak Repair?",
      body: "Faucet and leak repair addresses dripping taps, water leaks under sinks, and other water loss issues. Repairs can often be done by replacing internal components without full replacement.",
    },
    warningSigns: [
      "Dripping faucets",
      "Water under sinks",
      "Staining around fixtures",
      "Water on ceilings or walls",
      "Hissing sounds in pipes",
      "Unusually high water bills",
    ],
    whyTrustUs: [
      {
        title: "Water Conservation",
        description: "We help you save water and reduce bills.",
        icon: "💧",
      },
      {
        title: "Fast Fixes",
        description: "Most faucet repairs are quick and same-day.",
        icon: "⚡",
      },
      {
        title: "Parts & Labor Warranty",
        description: "We guarantee our repairs with a 1-year warranty.",
        icon: "✓",
      },
    ],
    faqs: [
      {
        question: "How much does it cost to fix a dripping faucet?",
        answer: "Faucet repairs typically cost $75-$200 depending on the type and issue.",
      },
      {
        question: "Should I replace or repair my faucet?",
        answer: "We'll assess your faucet and recommend repair or replacement based on age and condition.",
      },
      {
        question: "Can you fix leaks in walls?",
        answer: "Yes, we locate and repair hidden leaks in walls and under floors.",
      },
    ],
    relatedServices: ["bathroom-plumbing-services", "water-heater-repair", "residential-plumbing"],
  },
  {
    slug: "gas-line-services",
    title: "Gas Line Services",
    metaTitle: "Gas Line Installation & Repair in Sarasota | Licensed",
    metaDescription: "Professional gas line services. Installation, repair, inspection. Licensed and certified. Safe service.",
    heroImage: "/images/hero-gas-line.jpg",
    heroBody: "Gas lines require expertise. We handle installation, repair, and safety testing.",
    whatIs: {
      heading: "What is Gas Line Service?",
      body: "Gas line services include installation, repair, testing, and safety inspection of natural gas lines throughout your home. All work meets code and safety standards.",
    },
    warningSigns: [
      "Rotten egg smell (gas odor)",
      "Hissing sounds",
      "Dead vegetation over buried lines",
      "Visible damage to gas lines",
      "Pilot light issues",
      "Gas stove/heater not igniting",
    ],
    whyTrustUs: [
      {
        title: "Licensed & Certified",
        description: "Our plumbers are certified for gas line work.",
        icon: "✓",
      },
      {
        title: "Safety First",
        description: "We follow all safety codes and test thoroughly.",
        icon: "🛡️",
      },
      {
        title: "Full Service",
        description: "We handle residential and commercial gas line needs.",
        icon: "🏢",
      },
    ],
    faqs: [
      {
        question: "Is gas line installation safe?",
        answer: "Absolutely. All work is done by certified professionals following strict safety codes.",
      },
      {
        question: "How much does gas line installation cost?",
        answer: "Costs vary based on distance and complexity. We provide free estimates.",
      },
      {
        question: "What should I do if I smell gas?",
        answer: "Leave the area immediately, call 911 and your gas company first, then call us.",
      },
    ],
    relatedServices: ["water-heater-repair", "residential-plumbing"],
  },
  {
    slug: "water-filtration",
    title: "Water Filtration & Treatment",
    metaTitle: "Water Filtration in Sarasota | Clean, Safe Drinking Water",
    metaDescription: "Water filtration and treatment systems. Improve water quality. Expert installation and maintenance.",
    heroImage: "/images/hero-water-filtration.jpg",
    heroBody: "Enjoy clean, safe water with our filtration and treatment solutions.",
    whatIs: {
      heading: "What is Water Filtration?",
      body: "Water filtration removes contaminants, sediment, and minerals from your water. Treatment systems improve taste, odor, and safety. Options include whole-house filters, softeners, and reverse osmosis systems.",
    },
    benefits: [
      "Improve water taste and odor",
      "Reduce contaminants",
      "Protect appliances from mineral buildup",
      "Softer skin and hair",
      "Better tasting coffee and food",
      "Healthier drinking water",
    ],
    warningSigns: [
      "Cloudy water",
      "Rusty or brown water",
      "Foul taste or smell",
      "Dry skin and hair",
      "Staining on fixtures",
      "Water heater issues from sediment",
    ],
    whyTrustUs: [
      {
        title: "System Expertise",
        description: "We recommend and install the right system for your water.",
        icon: "💧",
      },
      {
        title: "Maintenance Plans",
        description: "We provide filter replacement and system maintenance.",
        icon: "⚙️",
      },
      {
        title: "Better Water",
        description: "Quality water for your whole home.",
        icon: "✨",
      },
    ],
    faqs: [
      {
        question: "How do I know if I need water filtration?",
        answer: "If you notice taste, odor, or appearance issues, we can test your water.",
      },
      {
        question: "What's the difference between a filter and a softener?",
        answer: "Filters remove contaminants; softeners remove minerals that cause hardness. Most homes benefit from both.",
      },
      {
        question: "How often do filters need replacement?",
        answer: "Typically every 6-12 months depending on water quality and usage.",
      },
    ],
    relatedServices: ["water-heater-repair", "residential-plumbing"],
  },
]
