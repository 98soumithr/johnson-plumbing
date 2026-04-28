import { HeroSection } from '@/components/sections/HeroSection'
import { TrustBar } from '@/components/sections/TrustBar'
import { AboutPreview } from '@/components/sections/AboutPreview'
import { ServicesGrid } from '@/components/sections/ServicesGrid'
import { WhyChooseUs } from '@/components/sections/WhyChooseUs'
import { StatsBar } from '@/components/sections/StatsBar'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { PartnerLogos } from '@/components/sections/PartnerLogos'
import { CtaBanner } from '@/components/sections/CtaBanner'

export const metadata = {
  title: 'Johnson & Sons Plumbing | Sarasota Plumber Services',
  description:
    '30+ years of trusted plumbing service in Sarasota. Available 24/7 for emergencies. Free estimates on all services.',
  openGraph: {
    title: 'Johnson & Sons Plumbing | Trusted Service Since 1994',
    description: 'Expert plumbing services in Sarasota, Bradenton & surrounding areas.',
    url: 'https://johnsonandsonsplumbing.com',
    type: 'website',
  },
}

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <TrustBar />
      <AboutPreview />
      <ServicesGrid />
      <WhyChooseUs />
      <StatsBar />
      <TestimonialsSection />
      <PartnerLogos />
      <CtaBanner />
    </main>
  )
}
