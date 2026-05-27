import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHeader from '@/components/PageHeader'
import CultureContent from '@/components/CultureContent'
import GallerySection from '@/components/GallerySection'

export const metadata = {
  title: 'Culture | PT JOKOPI INDONESIA GROUP',
  description: 'Jokopi culture - Coffee, Culture, and Conversation. A meeting point, storytelling space, and community-friendly coffee brand.',
}

export default function CulturePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <PageHeader
        title="Coffee, Culture, and Conversation"
        subtitle="Budaya Kami"
        description="Jokopi bukan hanya tentang kopi, tapi tentang pengalaman, komunitas, dan membangun budaya positif."
      />
      <CultureContent />
      <GallerySection />
      <Footer />
    </main>
  )
}