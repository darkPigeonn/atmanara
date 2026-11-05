import './style.css';

export const metadata = {
  metadataBase: new URL('https://atmanara.id'),
  title: { default: 'Atmanara | Retret Hening & Pendampingan Jiwa', template: '%s | Atmanara' },
  description: 'Atmanara mendampingi retret hening, jeda refleksi, dan pemulihan jiwa untuk individu, komunitas, serta institusi.',
  robots: { index: true, follow: true },
  alternates: { types: { 'application/rss+xml': '/feed.xml' } },
  openGraph: { type: 'website', locale: 'id_ID', siteName: 'Atmanara', images: ['/assets/logo-atmanara.png'] },
};
export default function RootLayout({ children }) {
  return <html lang="id"><body>{children}<script src="/assets/site.js?v=7" defer /></body></html>;
}
