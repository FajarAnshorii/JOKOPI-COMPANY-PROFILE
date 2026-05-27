import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHeader from '@/components/PageHeader'
import OverviewContent from '@/components/OverviewContent'

export const metadata = {
  title: 'Overview | PT JOKOPI INDONESIA GROUP',
  description: 'Company overview of PT JOKOPI INDONESIA GROUP - Food and Beverage Services company founded in 2018.',
}

export default function OverviewPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <PageHeader
        title="Company Overview"
        subtitle="Profil Singkat"
        description="Informasi lengkap tentang PT JOKOPI INDONESIA GROUP sebagai perusahaan food & beverage services."
      />
      <OverviewContent />
      <Footer />
    </main>
  )
}