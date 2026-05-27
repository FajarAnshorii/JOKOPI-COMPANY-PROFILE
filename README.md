# Jokopi Company Profile Website

Website profil perusahaan resmi untuk **PT JOKOPI INDONESIA GROUP** - brand food & beverage yang menghadirkan ruang bercerita, membudaya, dan menikmati kopi.

## Tech Stack

- **Next.js** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React**
- **next/image**

## Project Structure

```
Jokopi/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Navbar.tsx
│   ├── HeroSection.tsx
│   ├── OverviewSection.tsx
│   ├── StorySection.tsx
│   ├── PhilosophySection.tsx
│   ├── SpecialtiesSection.tsx
│   ├── LocationsSection.tsx
│   ├── CultureSection.tsx
│   ├── GallerySection.tsx
│   ├── CTASection.tsx
│   └── Footer.tsx
├── data/
│   └── company.ts
├── public/
│   └── images/
│       └── jokopi-logo.png
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
└── next.config.js
```

## Installation

1. **Buka terminal di folder project:**

```bash
cd "C:\Coding Saya\Company Profile\Jokopi"
```

2. **Install dependencies:**

```bash
npm install
```

3. **Jalankan development server:**

```bash
npm run dev
```

4. **Buka browser ke:**
   - http://localhost:3000

## Build for Production

```bash
npm run build
npm run start
```

## Logo Setup

**PENTING:** Tempatkan logo Jokopi di:

```
public/images/jokopi-logo.png
```

Logo harus dalam format PNG dengan background transparan. Gunakan logo resmi Jokopi - jangan desain ulang atau ganti dengan logo lain.

## Gallery Images Setup

Untuk menampilkan foto gallery yang sebenarnya, tempatkan gambar di:

```
public/images/gallery-1.jpg
public/images/gallery-2.jpg
public/images/gallery-3.jpg
public/images/gallery-4.jpg
public/images/gallery-5.jpg
public/images/gallery-6.jpg
```

**Catatan:** Jika gambar tidak tersedia, website akan menampilkan placeholder elegant dengan gradient warna kopi.

## Mengedit Data Perusahaan

Semua konten perusahaan dapat diedit di file:

```
data/company.ts
```

File ini berisi:
- Informasi perusahaan (nama, industri, ukuran, dll)
- Data filosofi
- Data spesialisasi
- Lokasi gerai
- Konten untuk semua section

## Sections

Website terdiri dari 12 sections:

1. **Navbar** - Sticky navigation dengan hamburger menu untuk mobile
2. **HeroSection** - Landing section dengan logo besar dan informasi perusahaan
3. **OverviewSection** - Cards informasi perusahaan
4. **StorySection** - Cerita tentang Jokopi
5. **PhilosophySection** - 3 pilar filosofi (Bercerita, Membudaya, Menginspirasi)
6. **SpecialtiesSection** - 4 spesialisasi Jokopi
7. **LocationsSection** - Lokasi gerai Jokopi
8. **CultureSection** - Budaya perusahaan
9. **GallerySection** - Galeri foto dengan fallback placeholders
10. **CTASection** - Call to action untuk follow Instagram
11. **Footer** - Footer dengan navigasi dan link Instagram

## Features

- Fully responsive design (mobile, tablet, desktop)
- Smooth scroll navigation
- Framer Motion animations
- SEO metadata
- Indonesian language content
- Coffee-inspired warm color palette
- Premium, professional design

## Color Palette

- Black: `#1a1a1a`
- Charcoal: `#2d2d2d`
- Off-white/Cream: `#f5f2eb`
- Warm beige: `#e8e0d4`
- Coffee brown: `#8b6b4a`
- Accent: `#6b5440`

## Links

- Instagram: https://www.instagram.com/jo.ko.pi/
- Hashtag: #BerceritaDanMembudaya

## License

&copy; 2026 PT JOKOPI INDONESIA GROUP. All rights reserved.