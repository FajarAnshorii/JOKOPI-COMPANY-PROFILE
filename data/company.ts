export const companyData = {
  name: 'PT JOKOPI INDONESIA GROUP',
  brandName: 'Jokopi / JOKOPI INDONESIA',
  industry: 'Food and Beverage Services',
  companySize: '51–200 employees',
  associatedMembers: 50,
  headquarters: 'Keputran, Jawa Timur',
  founded: 2018,
  serviceCategories: ['Coffee', 'Coffee Shop', 'Food and Beverage', 'Espresso Based'],
  instagram: {
    username: 'jo.ko.pi',
    url: 'https://www.instagram.com/jo.ko.pi/',
  },
  hashtag: '#BerceritaDanMembudaya',
  overview:
    'Jokopi berupaya menjadi sebuah wadah untuk menginspirasi, bercerita, dan membangun budaya positif melalui sebuah medium komoditas universal yaitu kopi.',
  brandStory: {
    title: 'Tentang Jokopi',
    mainCopy:
      'Jokopi berupaya menjadi sebuah wadah untuk menginspirasi, bercerita, dan membangun budaya positif melalui sebuah medium komoditas universal yaitu kopi.',
    expandedNarrative: [
      'Jokopi bukan sekadar kedai kopi biasa. Lebih dari itu, Jokopi adalah ruang untuk bercerita, terhubung, dan membangun hubungan yang bermakna antara setiap individu.',
      'Kopi menjadi medium universal yang mempertemukan orang-orang dengan cerita, gagasan, dan pengalaman mereka masing-masing. Di setiap cangkir, tercipta percakapan yang memperkaya.',
      'Sebagai brand food & beverage modern Indonesia, Jokopi hadir dengan identitas lokal yang kuat namun tetap relevan dengan zaman. Kami percaya bahwa budaya positif bisa dibangun dari hal-hal sederhana seperti secangkir kopi.',
      'Jokopi membawa semangat untuk membudayakan kebiasaan positif melalui ruang yang nyaman, rasa yang autentik, dan pelayanan yang dekat dengan keseharian masyarakat Indonesia.',
    ],
  },
  philosophy: [
    {
      title: 'Bercerita',
      description:
        'Kopi menjadi medium percakapan yang mempertemukan manusia, gagasan, dan pengalaman.',
      icon: 'MessageCircle',
    },
    {
      title: 'Membudaya',
      description:
        'Jokopi menghadirkan kebiasaan positif melalui ruang, rasa, dan pelayanan yang dekat dengan keseharian.',
      icon: 'Heart',
    },
    {
      title: 'Menginspirasi',
      description:
        'Setiap pengalaman dirancang untuk menumbuhkan energi, kreativitas, dan hubungan yang bermakna.',
      icon: 'Sparkles',
    },
  ],
  specialties: [
    {
      title: 'Coffee',
      description: 'Penyajian kopi berkualitas dengan berbagai pilihan beans dan teknik brewing terbaik.',
      icon: 'Coffee',
    },
    {
      title: 'Coffee Shop',
      description: 'Ruang nyaman untuk bekerja, berkumpul, dan menikmati momen bersama.',
      icon: 'Store',
    },
    {
      title: 'Food and Beverage',
      description: 'Menu lengkap makanan dan minuman yang menemani setiap cerita Anda.',
      icon: 'UtensilsCrossed',
    },
    {
      title: 'Espresso Based',
      description: 'Variasi klasik espresso hingga specialty drinks dengan racikan khas Jokopi.',
      icon: 'CupSoda',
    },
  ],
  locations: [
    { name: 'Keputran', note: 'Area Referensi' },
    { name: 'Dinoyo', note: 'Area Referensi' },
    { name: 'Merr', note: 'Area Referensi' },
    { name: 'Malang', note: 'Area Referensi' },
    { name: 'GWalk', note: 'Area Referensi' },
    { name: 'Jogja', note: 'Area Referensi' },
    { name: 'Tunjungan', note: 'Area Referensi' },
    { name: 'ALVA', note: 'Gerai Jokopi ALVA | 07.30 – 21.30' },
  ],
  companyFacts: [
    { label: 'Founded', value: '2018' },
    { label: 'Employees', value: '51–200' },
    { label: 'Associated Members', value: '50+' },
    { label: 'Industry', value: 'Food & Beverage Services' },
    { label: 'Hashtag', value: '#BerceritaDanMembudaya' },
  ],
  gallery: [
    { title: 'Coffee Experience', image: '/images/gallery-1.png' },
    { title: 'Store Ambience', image: '/images/gallery-2.png' },
    { title: 'Signature Cup Design', image: '/images/gallery-3.jpg' },
    { title: 'Community Space', image: '/images/gallery-4.png' },
    { title: 'Menu Highlight', image: '/images/gallery-5.png' },
    { title: 'Brand Culture', image: '/images/gallery-6.png' },
  ],
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'Overview', href: '/overview' },
    { label: 'Story', href: '/story' },
    { label: 'Specialties', href: '/specialties' },
    { label: 'Locations', href: '/locations' },
    { label: 'Culture', href: '/culture' },
    { label: 'Contact', href: '/contact' },
  ],
}

export type CompanyData = typeof companyData
