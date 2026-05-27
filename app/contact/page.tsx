import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PageHeader from '@/components/PageHeader'
import ContactContent from '@/components/ContactContent'

export const metadata = {
  title: 'Contact | PT JOKOPI INDONESIA GROUP',
  description: 'Contact PT JOKOPI INDONESIA GROUP - Connect with Jokopi through official Instagram.',
}

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <PageHeader
        title="Contact"
        subtitle="Hubungi Kami"
        description="Terhubung dengan Jokopi melalui kanal resmi kami."
      />
      <ContactContent />
      <Footer />
    </main>
  )
}