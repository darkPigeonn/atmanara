import fs from 'node:fs';
import path from 'node:path';
import { getCmsPosts } from '../lib/cms';

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Apa itu Atmanara?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Atmanara adalah jasa fasilitator retret, rekoleksi, outbound, leadership, dan pendampingan kustom agar orang berjumpa dengan diri sendiri, memahami life purpose, dan merawat keotentikan. Didirikan Bimo dan Arin untuk individu, sekolah, komunitas, serta perusahaan.',
      },
    },
    {
      '@type': 'Question',
      name: 'Jasa apa yang ditawarkan Atmanara?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Kami menyediakan jasa fasilitator untuk retret hening, rekoleksi, outbound, leadership, team building, dan program kustom bagi sekolah, yayasan, komunitas, serta korporasi. Tersedia Selasar Diri, Jeda Jenak, dan rancangan khusus sesuai kebutuhan kelompok Anda.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apa itu Kawanara?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Kawanara adalah orang-orang di dalam tubuh Atmanara: fasilitator, pendamping, dan sahabat yang merawat praktik berjumpa diri sebelum menawarkannya kepada mitra.',
      },
    },
    {
      '@type': 'Question',
      name: 'Siapa yang cocok mengikuti program Atmanara?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Remaja yang sedang mencari arah, profesional yang lelah, guru, sekolah, yayasan, komunitas, tim kerja, dan siapa pun yang membutuhkan fasilitator retret, rekoleksi, outbound, atau leadership.',
      },
    },
    {
      '@type': 'Question',
      name: 'Di mana retret Atmanara diadakan?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pendampingan dapat diadakan di Yogyakarta, Bandung, Jabodetabek, atau lokasi yang disepakati bersama sesuai kebutuhan kelompok.',
      },
    },
  ],
};

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]
  ));
}

function formatDateId(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function buildFallbackCardsHtml(posts) {
  return `<div class="reveal-stagger grid grid-cols-1 md:grid-cols-3 gap-8">
    ${posts
      .slice(0, 3)
      .map((post) => {
        const slug = encodeURIComponent(post.slug || '');
        const title = escapeHtml(post.title || '');
        const excerpt = escapeHtml(post.excerpt || '');
        const categoryName = escapeHtml(
          typeof post.category === 'string' ? post.category : post.category?.name || 'Jurnal'
        );
        const authorName = escapeHtml(
          typeof post.author === 'string' ? post.author : post.author?.name || 'Atmanara'
        );
        const dateText = formatDateId(post.publishedAt);
        const metaLine = [dateText, authorName].filter(Boolean).join(' · ');
        const coverUrl = post.cover?.thumbUrl || post.cover?.url || '';
        const coverAlt = escapeHtml(post.cover?.alt || post.title || 'Artikel Atmanara');

        return `<article class="cms-featured-card rounded-3xl border border-earth/15 bg-sandDark/40 overflow-hidden flex flex-col">
          ${coverUrl ? `<a href="/blog/${slug}" class="cms-featured-thumb"><img src="${escapeHtml(coverUrl)}" alt="${coverAlt}" loading="lazy" /></a>` : ''}
          <div class="p-7 flex flex-col flex-1">
            <span class="text-[10px] uppercase tracking-widest text-sage font-semibold">${categoryName}</span>
            <h3 class="font-serif text-xl text-forest mt-3 mb-3"><a href="/blog/${slug}" class="hover:text-clay">${title}</a></h3>
            ${excerpt ? `<p class="text-sm text-earth/80 font-light flex-1">${excerpt}</p>` : ''}
            ${metaLine ? `<p class="text-xs text-earth/50 mt-5">${metaLine}</p>` : ''}
          </div>
        </article>`;
      })
      .join('')}
  </div>`;
}

function buildFeaturedSectionHtml(result) {
  const innerContent = result.renderedHtml
    ? `<div class="cms-rendered-section">${result.renderedHtml}</div>`
    : buildFallbackCardsHtml(result.data);

  return `<section id="jurnal" class="py-24 border-b border-earth/15 bg-sand">
        <div class="max-w-7xl mx-auto px-6 lg:px-12">
            <div class="reveal is-in flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
                <div class="max-w-2xl space-y-3">
                    <span class="text-xs font-semibold tracking-widest uppercase text-clay block">Jurnal Atmanara</span>
                    <h2 class="font-serif text-3xl sm:text-4xl text-forest">Berita &amp; Artikel Pilihan</h2>
                    <p class="text-earth/80 font-light">Bacaan lembut tentang retret hening, jeda kerja, dan cara merawat ruang aman bersama Atmanara.</p>
                </div>
                <a href="/blog" class="cms-cta-link">
                    <span>Lihat Semua Artikel</span>
                    <span aria-hidden="true">&rarr;</span>
                </a>
            </div>
            ${innerContent}
            <div class="cms-section-footer">
                <a href="/blog" class="cms-cta-btn">
                    <span>Lihat Semua Artikel</span>
                    <span aria-hidden="true">&rarr;</span>
                </a>
            </div>
        </div>
    </section>`;
}

export default async function Home() {
  const html = fs.readFileSync(path.join(process.cwd(), 'public/index.html'), 'utf8');
  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] || '';
  let content = body
    .replace(/<script[^>]*src=["']\.\/assets\/site\.js[^>]*><\/script>/i, '')
    .replace(/href="\/blog\/"/g, 'href="/blog"')
    // Always remove the old lower #jurnal section and update the #fasilitator cue to point to #faq
    .replace(/<section\s+id="jurnal"[\s\S]*?<\/section>/i, '')
    .replace(/<a\s+href="#jurnal">Buka jurnal\s*<i class="fa-solid fa-arrow-down ml-1"><\/i><\/a>/i, '<a href="#faq">Baca pertanyaan umum <i class="fa-solid fa-arrow-down ml-1"></i></a>');

  let cmsResult = await getCmsPosts({ featured: true, limit: 3, basePath: '/blog' });
  const hasFeatured = cmsResult.data.length > 0 || Boolean(cmsResult.renderedHtml);

  if (!hasFeatured) {
    cmsResult = await getCmsPosts({ limit: 3, basePath: '/blog' });
  }

  const hasPosts = cmsResult.data.length > 0 || Boolean(cmsResult.renderedHtml);

  if (hasPosts) {
    // Place Featured Berita/Artikel right after the Hero section (#beranda) so it is highlighted at the top
    content = content
      .replace(
        /<section\s+id="peta-perjalanan"/i,
        `${buildFeaturedSectionHtml(cmsResult)}\n\n    <section id="peta-perjalanan"`
      )
      // Reorder the #jurnal scroll-dot right after #beranda to match the new section order
      .replace(/<a\s+href="#jurnal"[^>]*><\/a>\s*/i, '')
      .replace(
        /(<a\s+href="#beranda"[^>]*><\/a>)/i,
        '$1\n        <a href="#jurnal" data-section="jurnal" title="Berita & Artikel"></a>'
      );
  } else {
    content = content.replace(/<a\s+href="#jurnal"[^>]*><\/a>\s*/i, '');
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: content }} />
    </>
  );
}
