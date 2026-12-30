import Link from 'next/link';

export default function BlogShell({ children }) {
  return (
    <div className="cms-shell">
      <header id="site-header" className="site-header is-solid blog-header fixed top-0 left-0 right-0 z-40">
        <div className="site-header-inner max-w-7xl mx-auto px-6 lg:px-12 h-24 flex items-center justify-between">
          <Link href="/" className="flex items-center shrink-0">
            <img
              src="/assets/atmanara.PNG"
              alt="Atma Nara"
              width={1809}
              height={788}
              className="site-logo h-11 sm:h-14 w-auto"
            />
          </Link>

          <nav className="site-nav desktop-nav hidden md:flex items-center gap-8 font-medium text-sm" aria-label="Menu utama">
            <Link href="/#beranda">Beranda</Link>
            <Link href="/#tentang">Mengapa</Link>
            <Link href="/#ekosistem">Ekosistem</Link>
            <Link href="/#program">Program</Link>
            <Link href="/#fasilitator">Fasilitator</Link>
            <Link href="/blog" className="blog-nav-active">Blog</Link>
            <Link href="/#faq">FAQ</Link>
            <Link href="/#kontak">Kontak</Link>
          </nav>

          <div className="desktop-cta hidden md:flex items-center">
            <Link
              href="/#kontak"
              className="header-cta bg-forest hover:bg-forest/90 text-sand px-6 py-3 rounded-full font-medium text-sm transition-all shadow-sm hover:shadow"
            >
              Mulai Perjalanan
            </Link>
          </div>

          <button
            id="menu-btn"
            type="button"
            className="menu-toggle mobile-toggle md:hidden text-xl p-2 focus:outline-none"
            aria-expanded="false"
            aria-controls="mobile-menu"
            aria-label="Buka menu"
          >
            <span aria-hidden="true">&#9776;</span>
          </button>
        </div>

        <div id="mobile-menu" className="hidden md:hidden bg-sand border-b border-earth/15 px-6 py-6 space-y-4 font-medium">
          <Link href="/#beranda" className="block mobile-link hover:text-forest">Beranda</Link>
          <Link href="/#tentang" className="block mobile-link hover:text-forest">Mengapa Atmanara</Link>
          <Link href="/#ekosistem" className="block mobile-link hover:text-forest">Ekosistem</Link>
          <Link href="/#program" className="block mobile-link hover:text-forest">Program Unggulan</Link>
          <Link href="/#fasilitator" className="block mobile-link hover:text-forest">Fasilitator</Link>
          <Link href="/blog" className="block mobile-link text-forest font-semibold">Blog</Link>
          <Link href="/#faq" className="block mobile-link hover:text-forest">FAQ</Link>
          <Link href="/#kontak" className="block mobile-link hover:text-forest">Kontak</Link>
          <div className="pt-2">
            <Link
              href="/#kontak"
              className="block text-center bg-forest text-sand py-3 rounded-full font-medium mobile-link shadow-sm"
            >
              Mulai Perjalanan
            </Link>
          </div>
        </div>
      </header>

      <main className="cms-page-main">{children}</main>

      <footer className="bg-forest text-sand py-16 border-t border-earth/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4 md:col-span-2">
              <Link href="/" className="inline-flex items-center bg-white rounded-2xl px-3 py-2">
                <img
                  src="/assets/atmanara.PNG"
                  alt="Atma Nara"
                  width={1809}
                  height={788}
                  className="h-12 w-auto"
                />
              </Link>
              <p className="text-sm text-sand/70 font-light max-w-sm leading-relaxed">
                Jasa fasilitator retret, rekoleksi, outbound, leadership, dan team building. Menemani sekolah, komunitas, dan perusahaan berjumpa dengan diri sendiri.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-xs font-semibold tracking-widest uppercase text-sage">Navigasi</h2>
              <ul className="space-y-2 text-sm text-sand/80 font-light">
                <li><Link href="/#beranda" className="hover:text-white transition-colors">Beranda</Link></li>
                <li><Link href="/#tentang" className="hover:text-white transition-colors">Mengapa Atmanara</Link></li>
                <li><Link href="/#ekosistem" className="hover:text-white transition-colors">Ekosistem</Link></li>
                <li><Link href="/#program" className="hover:text-white transition-colors">Program Unggulan</Link></li>
                <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="/#faq" className="hover:text-white transition-colors">FAQ</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="text-xs font-semibold tracking-widest uppercase text-sage">Terhubung</h2>
              <ul className="space-y-2 text-sm text-sand/80 font-light">
                <li>
                  <a href="mailto:sapa@atmanara.id" className="hover:text-white transition-colors">
                    sapa@atmanara.id
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/6285735071598" rel="noopener" className="hover:text-white transition-colors">
                    +62 857-3507-1598
                  </a>
                </li>
              </ul>
              <p className="text-xs text-sand/50 pt-2">© 2026 Atmanara. Hak cipta dilindungi.</p>
            </div>
          </div>

          <div className="pt-8 border-t border-sand/10 text-center text-xs text-sand/40">
            <span className="font-serif italic">&ldquo;Menemukan ruang sunyi, merajut kembali diri bersama Atmanara.&rdquo;</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
