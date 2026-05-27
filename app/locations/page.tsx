import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHeader from '@/components/PageHeader'
import LocationsContent from '@/components/LocationsContent'

export const metadata = {
  title: 'Locations | PT JOKOPI INDONESIA GROUP',
  description: 'Jokopi locations and presence across Indonesia - Keputran, Dinoyo, Merr, Malang, GWalk, Jogja, Tunjungan, and ALVA.',
}

export default function LocationsPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <PageHeader
        title="Kehadiran Jokopi"
        subtitle="Lokasi Kami"
        description="Beberapa area dan gerai yang menjadi bagian dari kehadiran Jokopi."
      />
      <LocationsContent />
      <Footer />
    </main>
  )
}