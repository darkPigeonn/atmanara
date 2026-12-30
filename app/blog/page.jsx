import Link from 'next/link';
import BlogShell from '../../components/BlogShell';
import { getCmsCategories, getCmsPosts } from '../../lib/cms';

export const metadata = {
  title: 'Blog & Jurnal Atmanara',
  description:
    'Kumpulan berita, artikel, dan refleksi Atmanara tentang retret hening, rekoleksi, outbound, leadership, jeda kerja, dan ruang aman komunitas.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Blog & Jurnal Atmanara',
    description:
      'Kumpulan berita, artikel, dan refleksi Atmanara tentang retret hening, rekoleksi, outbound, leadership, jeda kerja, dan ruang aman komunitas.',
    url: '/blog',
    type: 'website',
  },
};

function buildBlogHref({ page, category }) {
  const params = new URLSearchParams();
  if (category) params.set('category', category);
  if (page && page > 1) params.set('page', String(page));
  const query = params.toString();
  return query ? `/blog?${query}` : '/blog';
}

export default async function BlogListPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const rawPage = Array.isArray(resolvedSearchParams?.page)
    ? resolvedSearchParams.page[0]
    : resolvedSearchParams?.page;
  const rawCategory = Array.isArray(resolvedSearchParams?.category)
    ? resolvedSearchParams.category[0]
    : resolvedSearchParams?.category;

  const parsedPage = Number.parseInt(rawPage || '1', 10);
  const currentPage = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const activeCategory = typeof rawCategory === 'string' ? rawCategory.trim() : '';

  const [postsResult, categoriesResult] = await Promise.all([
    getCmsPosts({
      page: currentPage,
      limit: 9,
      category: activeCategory,
      basePath: '/blog',
    }),
    getCmsCategories(),
  ]);

  const categories = categoriesResult.data || [];
  const { pagination, renderedHtml, data: posts } = postsResult;
  const totalPages = pagination?.totalPages || 0;
  const hasPrev = currentPage > 1;
  const hasNext = totalPages > 0 && currentPage < totalPages;

  return (
    <BlogShell>
      <div className="cms-container">
        <nav className="cms-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Beranda</Link>
          <span aria-hidden="true">/</span>
          <span>Blog</span>
        </nav>

        <header className="cms-page-header">
          <span className="text-xs font-semibold tracking-widest uppercase text-clay block">
            Jurnal Atmanara
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-forest mt-3 mb-4">
            Berita &amp; Artikel
          </h1>
          <p className="text-earth/80 font-light leading-relaxed max-w-2xl">
            Ruang baca tentang retret hening, rekoleksi, jeda kerja, kepemimpinan, dan cara merawat ruang aman bersama Atmanara.
          </p>
        </header>

        {categories.length > 0 && (
          <div className="cms-category-bar" role="navigation" aria-label="Filter kategori artikel">
            <Link
              href="/blog"
              className={`cms-category-pill ${!activeCategory ? 'is-active' : ''}`}
            >
              Semua
            </Link>
            {categories.map((cat) => {
              const isActive = activeCategory === cat.slug;
              return (
                <Link
                  key={cat.id || cat.slug}
                  href={buildBlogHref({ category: cat.slug, page: 1 })}
                  className={`cms-category-pill ${isActive ? 'is-active' : ''}`}
                >
                  <span>{cat.name}</span>
                  {typeof cat.postCount === 'number' && (
                    <span className="cms-category-count">{cat.postCount}</span>
                  )}
                </Link>
              );
            })}
          </div>
        )}

        {renderedHtml ? (
          <div
            className="cms-rendered-list"
            dangerouslySetInnerHTML={{ __html: renderedHtml }}
          />
        ) : posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article
                key={post.id || post.slug}
                className="cms-featured-card rounded-3xl border border-earth/15 bg-sandDark/40 overflow-hidden flex flex-col"
              >
                {(post.cover?.thumbUrl || post.cover?.url) && (
                  <Link href={`/blog/${post.slug}`} className="cms-featured-thumb">
                    <img
                      src={post.cover.thumbUrl || post.cover.url}
                      alt={post.cover.alt || post.title}
                      loading="lazy"
                    />
                  </Link>
                )}
                <div className="p-7 flex flex-col flex-1">
                  <span className="text-[10px] uppercase tracking-widest text-sage font-semibold">
                    {typeof post.category === 'string' ? post.category : post.category?.name || 'Blog'}
                  </span>
                  <h2 className="font-serif text-xl text-forest mt-3 mb-3">
                    <Link href={`/blog/${post.slug}`} className="hover:text-clay">
                      {post.title}
                    </Link>
                  </h2>
                  {post.excerpt && (
                    <p className="text-sm text-earth/80 font-light flex-1">{post.excerpt}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="cms-empty-state">
            <h2 className="font-serif text-2xl text-forest mb-2">Belum ada artikel tersedia</h2>
            <p className="text-sm text-earth/70 font-light">
              {activeCategory
                ? 'Belum ada tulisan pada kategori ini. Coba pilih kategori lain atau lihat semua artikel.'
                : 'Artikel dari Ruang CMS akan tampil di sini segera setelah dipublikasikan.'}
            </p>
            {activeCategory && (
              <Link href="/blog" className="cms-cta-btn mt-6">
                Lihat Semua Artikel
              </Link>
            )}
          </div>
        )}

        {totalPages > 1 && (
          <nav className="cms-pagination" aria-label="Navigasi halaman blog">
            {hasPrev ? (
              <Link
                href={buildBlogHref({ page: currentPage - 1, category: activeCategory })}
                className="cms-page-btn"
              >
                &larr; Sebelumnya
              </Link>
            ) : (
              <span className="cms-page-btn is-disabled" aria-disabled="true">
                &larr; Sebelumnya
              </span>
            )}

            <span className="cms-page-indicator">
              Halaman {currentPage} dari {totalPages}
            </span>

            {hasNext ? (
              <Link
                href={buildBlogHref({ page: currentPage + 1, category: activeCategory })}
                className="cms-page-btn"
              >
                Berikutnya &rarr;
              </Link>
            ) : (
              <span className="cms-page-btn is-disabled" aria-disabled="true">
                Berikutnya &rarr;
              </span>
            )}
          </nav>
        )}
      </div>
    </BlogShell>
  );
}
