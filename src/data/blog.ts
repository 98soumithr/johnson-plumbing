export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  date: string
  author: string
  content: string
  category: string
  image?: string
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "signs-you-need-water-heater-replacement",
    title: "6 Signs You Need Water Heater Replacement",
    excerpt: "Learn when it's time to replace your water heater and avoid emergency breakdowns.",
    date: "2024-04-15",
    author: "Steven Johnson",
    category: "Water Heaters",
    content: "Your water heater is one of the hardest working appliances in your home. Most water heaters last 8-12 years with proper maintenance. But how do you know when replacement is necessary? Here are six warning signs...",
    image: "/images/blog-water-heater.jpg",
  },
  {
    slug: "how-to-prevent-frozen-pipes",
    title: "How to Prevent Frozen Pipes During Winter",
    excerpt: "Protect your plumbing from winter damage with these expert prevention tips.",
    date: "2024-03-20",
    author: "Steven Johnson",
    category: "Maintenance",
    content: "Frozen pipes can cause thousands of dollars in damage. In Florida's mild climate, freezes are rare but can happen. Here's how to protect your plumbing system during cold snaps...",
    image: "/images/blog-frozen-pipes.jpg",
  },
  {
    slug: "benefits-of-hydro-jetting",
    title: "Why Hydro Jetting is Better Than Traditional Drain Cleaning",
    excerpt: "Discover why high-pressure water jetting is the superior solution for stubborn clogs.",
    date: "2024-02-28",
    author: "Johnson & Sons Team",
    category: "Drain Cleaning",
    content: "Traditional drain snaking has been used for decades, but modern hydro jetting offers significant advantages. Learn why this technology is revolutionizing drain cleaning...",
    image: "/images/blog-hydro-jetting.jpg",
  },
  {
    slug: "water-softener-benefits",
    title: "Is a Water Softener Worth It? The Benefits Explained",
    excerpt: "Hard water problems? Find out if a water softener is the right solution for your home.",
    date: "2024-02-10",
    author: "Steven Johnson",
    category: "Water Filtration",
    content: "Hard water affects many homes in Florida. If you're experiencing dry skin, stiff hair, or scale buildup on fixtures, a water softener might be the solution. Here's what you need to know...",
    image: "/images/blog-water-softener.jpg",
  },
  {
    slug: "emergency-plumbing-preparedness",
    title: "Plumbing Emergency Checklist: Are You Prepared?",
    excerpt: "Know what to do when plumbing emergencies strike with this comprehensive guide.",
    date: "2024-01-25",
    author: "Johnson & Sons Team",
    category: "Emergency Service",
    content: "Plumbing emergencies can happen anytime. Being prepared can minimize damage and reduce stress. Here's a comprehensive checklist of what every homeowner should know...",
    image: "/images/blog-emergency.jpg",
  },
  {
    slug: "common-bathroom-plumbing-mistakes",
    title: "5 Common Bathroom Plumbing Mistakes Homeowners Make",
    excerpt: "Avoid these costly mistakes when planning your bathroom remodel or repairs.",
    date: "2024-01-10",
    author: "Steven Johnson",
    category: "Bathroom Plumbing",
    content: "We see it all the time—homeowners trying to DIY bathroom plumbing and running into problems. Here are five mistakes we'd like to help you avoid...",
    image: "/images/blog-bathroom-mistakes.jpg",
  },
]
