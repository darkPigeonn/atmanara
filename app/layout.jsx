import './style.css';

const SITE = 'https://atmanara.id';
const TITLE = 'Atmanara | Fasilitator Retret, Rekoleksi, Outbound & Leadership';
const DESCRIPTION =
  'Jasa fasilitator retret, rekoleksi, outbound, leadership, dan team building untuk sekolah, komunitas, serta perusahaan. Pendampingan hening dan program kustom di Yogyakarta, Bandung, dan Jabodetabek.';

const services = [
  {
    name: 'Fasilitasi retret',
    description: 'Pendampingan retret hening dan retret komunitas, termasuk Selasar Diri 3–5 hari di alam terbuka.',
  },
  {
    name: 'Fasilitasi rekoleksi',
    description: 'Fasilitator rekoleksi untuk sekolah, paroki, yayasan, dan komunitas yang membutuhkan jeda rohani terpandu.',
  },
  {
    name: 'Outbound dan team building',
    description: 'Program outbound dan penguatan tim yang merawat kehadiran, kerja sama, dan keotentikan, bukan hanya permainan.',
  },
  {
    name: 'Leadership dan pendampingan institusi',
    description: 'Fasilitasi leadership, kapasitas tim, dan program kustom bagi sekolah, korporasi, dan komunitas.',
  },
];

export const metadata = {
  metadataBase: new URL(SITE),
  title: { default: TITLE, template: '%s | Atmanara' },
  description: DESCRIPTION,
  keywords: [
    'fasilitator retret',
    'jasa rekoleksi',
    'fasilitator outbound',
    'leadership training',
    'team building',
    'retret hening',
    'retret sekolah',
    'retret karyawan',
    'fasilitator retret Yogyakarta',
    'pendampingan retret',
    'Atmanara',
    'Selasar Diri',
    'Jeda Jenak',
  ],
  authors: [{ name: 'Atmanara', url: SITE }],
  creator: 'Atmanara',
  publisher: 'Atmanara',
  applicationName: 'Atmanara',
  category: 'Professional Services',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  alternates: {
    canonical: '/',
    types: { 'application/rss+xml': '/feed.xml' },
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: '/',
    siteName: 'Atmanara',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/assets/atmanara.PNG', width: 1809, height: 788, alt: 'Logo Atmanara' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/assets/atmanara.PNG'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/assets/favicon-32.png', type: 'image/png', sizes: '32x32' },
      { url: '/assets/atmanara.PNG', type: 'image/png' },
    ],
    apple: [{ url: '/assets/apple-touch-icon.png', sizes: '180x180' }],
    shortcut: '/favicon.ico',
  },
  manifest: '/site.webmanifest',
};

export const viewport = {
  themeColor: '#185484',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': `${SITE}/#organization`,
      name: 'Atmanara',
      url: `${SITE}/`,
      logo: `${SITE}/assets/atmanara.PNG`,
      image: `${SITE}/assets/atmanara.PNG`,
      email: 'sapa@atmanara.id',
      telephone: '+62-857-3507-1598',
      description: DESCRIPTION,
      founder: [
        { '@type': 'Person', name: 'Bimo' },
        { '@type': 'Person', name: 'Arin' },
      ],
      areaServed: ['Yogyakarta', 'Bandung', 'Jabodetabek', 'Indonesia'],
      priceRange: '$$',
      knowsAbout: [
        'Fasilitasi retret',
        'Rekoleksi',
        'Outbound',
        'Leadership',
        'Team building',
        'Retret hening',
        'Pendampingan komunitas',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Jasa fasilitasi Atmanara',
        itemListElement: services.map((service, index) => ({
          '@type': 'Offer',
          position: index + 1,
          itemOffered: {
            '@type': 'Service',
            name: service.name,
            description: service.description,
            provider: { '@id': `${SITE}/#organization` },
            areaServed: ['Yogyakarta', 'Bandung', 'Jabodetabek'],
            url: `${SITE}/#program`,
          },
        })),
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: `${SITE}/`,
      name: 'Atmanara',
      inLanguage: 'id-ID',
      description: DESCRIPTION,
      publisher: { '@id': `${SITE}/#organization` },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <script src="/assets/site.js?v=8" defer />
      </body>
    </html>
  );
}
