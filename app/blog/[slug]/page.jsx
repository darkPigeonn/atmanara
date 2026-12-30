import Link from 'next/link';
import { notFound } from 'next/navigation';
import BlogShell from '../../../components/BlogShell';
import { getCmsPostBySlug } from '../../../lib/cms';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const result = await getCmsPostBySlug(slug);

  if (!result?.data) {
    return {
      title: 'Artikel Tidak Ditemukan',
    };
  }

  const post = result.data;
  const title = post.seo?.metaTitle || post.title;
  const description = post.seo?.metaDescription || post.excerpt || '';
  const canonical = post.seo?.canonicalUrl || `/blog/${post.slug || slug}`;
  const coverUrl = post.cover?.url;
  const coverAlt = post.cover?.alt || post.title;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: 'article',
      title,
      description,
      url: canonical,
      publishedTime: post.publishedAt || undefined,
      modifiedTime: post.updatedAt || undefined,
      images: coverUrl ? [{ url: coverUrl, alt: coverAlt }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: coverUrl ? [coverUrl] : undefined,
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const result = await getCmsPostBySlug(slug);

  if (!result?.data) {
    notFound();
  }

  const post = result.data;
  const articleHtml = post.renderedHtml || post.contentHtml || '';

  return (
    <BlogShell>
      <div className="cms-container cms-detail-container">
        <div className="cms-detail-topbar">
          <Link href="/blog" className="cms-back-link">
            <span aria-hidden="true">&larr;</span>
            <span>Kembali ke Blog</span>
          </Link>
        </div>

        <article className="cms-article-wrap">
          {articleHtml ? (
            <div
              className="cms-rendered-article"
              dangerouslySetInnerHTML={{ __html: articleHtml }}
            />
          ) : (
            <div className="prose-atmanara">
              <h1 className="font-serif text-3xl sm:text-4xl text-forest mb-4">{post.title}</h1>
              {post.excerpt && <p>{post.excerpt}</p>}
            </div>
          )}
        </article>

        <div className="cms-detail-bottombar">
          <Link href="/blog" className="cms-cta-btn">
            <span aria-hidden="true">&larr;</span>
            <span>Kembali ke Semua Artikel</span>
          </Link>
        </div>
      </div>
    </BlogShell>
  );
}
