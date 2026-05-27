import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHeader from '@/components/PageHeader'
import StoryContent from '@/components/StoryContent'
import PhilosophySection from '@/components/PhilosophySection'

export const metadata = {
  title: 'Story | PT JOKOPI INDONESIA GROUP',
  description: 'Story and history of PT JOKOPI INDONESIA GROUP - a coffee brand that builds culture through conversation.',
}

export default function StoryPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <PageHeader
        title="Tentang Jokopi"
        subtitle="Cerita Kami"
        description="Jokopi berupaya menjadi sebuah wadah untuk menginspirasi, bercerita, dan membangun budaya positif melalui sebuah medium komoditas universal yaitu kopi."
      />
      <StoryContent />
      <PhilosophySection />
      <Footer />
    </main>
  )
}