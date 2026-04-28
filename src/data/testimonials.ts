export interface Testimonial {
  name: string
  city: string
  rating: number
  text: string
  service?: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "James M.",
    city: "Sarasota",
    rating: 5,
    text: "Johnson & Sons fixed our water heater in under 2 hours on a Saturday. The technician was professional, knowledgeable, and the price was fair. Highly recommend!",
    service: "Water Heater Repair",
  },
  {
    name: "Sarah T.",
    city: "Bradenton",
    rating: 5,
    text: "We had a burst pipe in our wall. They located it quickly with their camera system and had it fixed before it caused major damage. Fantastic emergency service!",
    service: "Leak Repair",
  },
  {
    name: "Robert K.",
    city: "Lakewood Ranch",
    rating: 5,
    text: "Called for a clogged drain that we couldn't clear ourselves. They arrived same-day with hydro jetting equipment and cleaned it completely. No more slow drains!",
    service: "Drain Cleaning",
  },
  {
    name: "Patricia L.",
    city: "Siesta Key",
    rating: 5,
    text: "Steven and his team remodeled our entire bathroom. They handled all the plumbing work professionally and on schedule. The new fixtures look amazing!",
    service: "Bathroom Remodeling",
  },
  {
    name: "Michael D.",
    city: "Palmetto",
    rating: 5,
    text: "Excellent experience from start to finish. They installed a new water softener and filtration system. Our water tastes better and our skin feels healthier!",
    service: "Water Filtration",
  },
  {
    name: "Linda H.",
    city: "Sarasota",
    rating: 5,
    text: "Had them install a gas line for our new grill. Everything was done safely and up to code. Great attention to detail and safety!",
    service: "Gas Line Services",
  },
  {
    name: "David R.",
    city: "Bradenton",
    rating: 5,
    text: "Called for a leaking faucet and they fixed it quickly. Professional, clean, and honest pricing. We've already called them back for other work!",
    service: "Faucet Repair",
  },
  {
    name: "Jennifer W.",
    city: "Palmer Ranch",
    rating: 5,
    text: "Johnson & Sons performed a full plumbing inspection before we bought our house. They identified several issues that need addressing. Very thorough and fair recommendations.",
    service: "Plumbing Inspection",
  },
]
