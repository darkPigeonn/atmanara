function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeAttribute(str) {
  return escapeHtml(str).replace(/'/g, "&#39;");
}

function markdownToHtml(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const html = [];
  let inList = false;

  const flushList = () => {
    if (inList) {
      html.push("</ul>");
      inList = false;
    }
  };

  const inline = (text) =>
    escapeHtml(text)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\[(.+?)\]\(([^)\s]+)\)/g, (match, label, url) => {
        const decodedUrl = url.replace(/&amp;/g, "&");
        const safeUrl = /^(https?:|mailto:|\/|#)/i.test(decodedUrl) && !/^\/\//.test(decodedUrl) ? decodedUrl : "#";
        const rel = /^https?:/i.test(safeUrl) ? ' rel="noopener noreferrer"' : "";
        return `<a href="${escapeAttribute(safeUrl)}"${rel}>${label}</a>`;
      });

  lines.forEach((raw) => {
    const line = raw.trim();
    if (!line) {
      flushList();
      return;
    }
    if (line.startsWith("> ")) {
      flushList();
      html.push(`<blockquote>${inline(line.slice(2))}</blockquote>`);
      return;
    }
    if (line.startsWith("- ")) {
      if (!inList) {
        html.push("<ul>");
        inList = true;
      }
      html.push(`<li>${inline(line.slice(2))}</li>`);
      return;
    }
    if (line.startsWith("### ")) {
      flushList();
      html.push(`<h3>${inline(line.slice(4))}</h3>`);
      return;
    }
    if (line.startsWith("## ")) {
      flushList();
      html.push(`<h2>${inline(line.slice(3))}</h2>`);
      return;
    }
    flushList();
    html.push(`<p>${inline(line)}</p>`);
  });
  flushList();
  return html.join("\n");
}

function formatIdDate(iso) {
  const date = new Date(iso + "T00:00:00");
  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function generateArticleHtml(data) {
  const title = data.title.trim();
  const slug = data.slug.trim() || slugify(title);
  const excerpt = data.excerpt.trim();
  const author = data.author.trim();
  const category = data.category.trim();
  const date = data.date;
  const body = markdownToHtml(data.body);
  const url = `https://atmanara.id/blog/${slug}`;
  const iso = `${date}T08:00:00+07:00`;

  return `<!DOCTYPE html>
<html lang="id" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(title)} | Jurnal Atmanara</title>
    <meta name="description" content="${escapeHtml(excerpt)}">
    <meta name="robots" content="index, follow">
    <meta name="author" content="${escapeHtml(author)}">
    <link rel="canonical" href="${url}">
    <link rel="alternate" type="application/rss+xml" title="Jurnal Atmanara" href="https://atmanara.id/feed.xml">
    <link rel="icon" href="/favicon.ico" sizes="any">
    <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png">
    <link rel="icon" type="image/png" href="/assets/atmanara.PNG">
    <link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png">
    <link rel="manifest" href="/site.webmanifest">
    <meta property="og:type" content="article">
    <meta property="og:locale" content="id_ID">
    <meta property="og:site_name" content="Atmanara">
    <meta property="og:title" content="${escapeHtml(title)}">
    <meta property="og:description" content="${escapeHtml(excerpt)}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="https://atmanara.id/assets/atmanara.PNG">
    <meta property="og:image:alt" content="Logo Atmanara">
    <meta property="article:published_time" content="${iso}">
    <meta property="article:author" content="${escapeHtml(author)}">
    <meta property="article:section" content="${escapeHtml(category)}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeHtml(title)}">
    <meta name="twitter:description" content="${escapeHtml(excerpt)}">
    <meta name="twitter:image" content="https://atmanara.id/assets/atmanara.PNG">
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": ${JSON.stringify(title)},
      "description": ${JSON.stringify(excerpt)},
      "datePublished": "${iso}",
      "dateModified": "${iso}",
      "inLanguage": "id-ID",
      "author": {"@type": "Person", "name": ${JSON.stringify(author)}},
      "publisher": {
        "@type": "Organization",
        "name": "Atmanara",
        "url": "https://atmanara.id/",
        "logo": {"@type": "ImageObject", "url": "https://atmanara.id/assets/atmanara.PNG"}
      },
      "image": "https://atmanara.id/assets/atmanara.PNG",
      "mainEntityOfPage": {"@type": "WebPage", "@id": "${url}"},
      "articleSection": ${JSON.stringify(category)}
    }
    </script>
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        sand: '#F3F8FB',
                        sandDark: '#E4F0F6',
                        sage: '#5EC4DC',
                        sageDark: '#309CC0',
                        forest: '#185484',
                        clay: '#E85C5C',
                        clayDark: '#D44545',
                        earth: '#2F4E68',
                        sun: '#F0A818',
                        leaf: '#30B448'
                    },
                    fontFamily: {
                        sans: ['Plus Jakarta Sans', 'sans-serif'],
                        serif: ['Lora', 'serif']
                    }
                }
            }
        }
    </script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="../assets/site.css">
</head>
<body class="bg-sand text-earth font-sans antialiased selection:bg-sage selection:text-white grain-overlay">
    <a href="#isi" class="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-forest text-sand px-4 py-2 rounded-full">Lewati ke isi artikel</a>
    <header class="sticky top-0 z-40 bg-sand/90 backdrop-blur-md border-b border-earth/15">
        <div class="max-w-7xl mx-auto px-6 lg:px-12 h-24 flex items-center justify-between">
            <a href="/" class="flex items-center shrink-0">
                <img src="../assets/logo-atmanara.png" alt="Atma Nara" width="280" height="125" class="h-11 sm:h-14 w-auto">
            </a>
            <nav class="hidden md:flex items-center gap-8 font-medium text-sm text-earth/80" aria-label="Menu utama">
                <a href="/#beranda" class="hover:text-forest">Beranda</a>
                <a href="/#program" class="hover:text-forest">Program</a>
                <a href="/blog/" class="text-forest">Jurnal</a>
                <a href="/#kontak" class="hover:text-forest">Kontak</a>
            </nav>
            <a href="/#kontak" class="hidden md:inline-flex bg-forest text-sand px-6 py-3 rounded-full font-medium text-sm">Mulai Perjalanan</a>
            <button id="menu-btn" class="md:hidden text-forest text-xl p-2" aria-expanded="false" aria-controls="mobile-menu"><i class="fa-solid fa-bars"></i></button>
        </div>
        <div id="mobile-menu" class="hidden md:hidden bg-sand border-b border-earth/15 px-6 py-6 space-y-4 font-medium">
            <a href="/#beranda" class="block mobile-link">Beranda</a>
            <a href="/blog/" class="block mobile-link">Jurnal</a>
            <a href="/#kontak" class="block mobile-link">Kontak</a>
        </div>
    </header>

    <main id="isi">
        <article class="py-16 lg:py-24">
            <div class="max-w-3xl mx-auto px-6">
                <nav class="text-xs text-earth/60 mb-8" aria-label="Breadcrumb">
                    <ol class="flex flex-wrap gap-2">
                        <li><a href="/" class="hover:text-forest">Beranda</a></li>
                        <li>/</li>
                        <li><a href="/blog/" class="hover:text-forest">Jurnal</a></li>
                        <li>/</li>
                        <li class="text-forest">${escapeHtml(title)}</li>
                    </ol>
                </nav>
                <p class="text-xs font-semibold tracking-widest uppercase text-clay">${escapeHtml(category)}</p>
                <h1 class="font-serif text-3xl sm:text-5xl text-forest leading-snug mt-3 mb-6">${escapeHtml(title)}</h1>
                <p class="text-earth/80 font-light text-lg leading-relaxed mb-6">${escapeHtml(excerpt)}</p>
                <p class="text-sm text-earth/60 mb-12">Ditulis ${escapeHtml(author)} · <time datetime="${date}">${formatIdDate(date)}</time></p>
                <div class="prose-atmanara">
${body}
                </div>
                <div class="mt-14 p-8 rounded-3xl bg-sandDark/60 border border-earth/15">
                    <h2 class="font-serif text-2xl text-forest mb-3">Siap menjeda bersama Atmanara?</h2>
                    <p class="text-sm text-earth/80 font-light mb-5">Bawa refleksi ini ke ruang pendampingan. Konsultasikan program Selasar Diri, Jeda Jenak, atau rancangan kustom.</p>
                    <a href="/#kontak" class="inline-flex bg-forest text-sand px-6 py-3 rounded-full text-sm font-medium">Konsultasi Jadwal</a>
                </div>
            </div>
        </article>
    </main>

    <footer class="bg-forest text-sand py-12">
        <div class="max-w-7xl mx-auto px-6 lg:px-12 text-sm text-sand/70">
            <p>© 2026 Atmanara. <a class="underline" href="/blog/">Kembali ke Jurnal</a></p>
        </div>
    </footer>
    <script src="../assets/site.js"></script>
    <script src="../assets/post-read.js" defer></script>
</body>
</html>`;
}
