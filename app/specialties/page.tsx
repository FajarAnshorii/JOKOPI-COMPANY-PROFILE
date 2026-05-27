import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHeader from '@/components/PageHeader'
import SpecialtiesContent from '@/components/SpecialtiesContent'

export const metadata = {
  title: 'Specialties | PT JOKOPI INDONESIA GROUP',
  description: 'Specialties and services of PT JOKOPI INDONESIA GROUP - Coffee, Coffee Shop, Food and Beverage, Espresso Based.',
}

export default function SpecialtiesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <PageHeader
        title="Specialties"
        subtitle="Fokus Layanan"
        description="Fokus layanan dan identitas produk yang menjadikan Jokopi sebagai brand food & beverage pilihan utama."
      />
      <SpecialtiesContent />
      <Footer />
    </main>
  )
}