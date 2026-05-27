import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import HeroSection from '@/components/hero/HeroSection'
import OverviewPreview from '@/components/OverviewPreview'
import StoryPreview from '@/components/StoryPreview'
import SpecialtiesPreview from '@/components/SpecialtiesPreview'
import LocationsPreview from '@/components/LocationsPreview'
import CTASection from '@/components/CTASection'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <OverviewPreview />
      <StoryPreview />
      <SpecialtiesPreview />
      <LocationsPreview />
      <CTASection />
      <Footer />
    </main>
  )
}