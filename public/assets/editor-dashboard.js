const dashboard = document.getElementById('dashboard');
const workspace = document.getElementById('editor-workspace');
const visual = document.getElementById('visual-body');
const publishInput = document.getElementById('published');
let loadedPosts = [];

function openWorkspace(post) {
  dashboard.classList.add('hidden');
  workspace.classList.remove('hidden');
  if (post) {
    title.value = post.title;
    slug.value = post.slug;
    excerpt.value = post.excerpt;
    body.value = post.body;
    date.value = post.date;
    author.value = post.author;
    category.value = post.category;
    publishInput.checked = post.published;
  } else {
    document.getElementById('editor').reset();
    date.value = new Date().toISOString().slice(0, 10);
    body.value = '';
    publishInput.checked = true;
  }
  visual.innerHTML = markdownToHtml(body.value);
  refresh();
  window.scrollTo(0, 0);
  title.focus();
}

function closeWorkspace() {
  workspace.classList.add('hidden');
  dashboard.classList.remove('hidden');
  window.scrollTo(0, 0);
}

async function loadPosts() {
  const list = document.getElementById('post-list');
  try {
  list.textContent = 'Memuat tulisan…';
  const timeout = new Promise((resolve) => setTimeout(() => resolve({ error: { message: 'Koneksi Supabase terlalu lama. Coba muat ulang.' } }), 12000));
  let { data, error } = await Promise.race([supabase.from('posts').select('slug,title,excerpt,body,date,author,category,published,read_count').order('date', { ascending: false }), timeout]);
  if (error?.code === '42703') {
    ({ data, error } = await supabase.from('posts').select('slug,title,excerpt,body,date,author,category,published').order('date', { ascending: false }));
  }
  if (error) { list.textContent = `Gagal memuat tulisan: ${error.message}`; return; }
  loadedPosts = data || [];
  let staticPosts = [];
  try {
    const response = await fetch('/data/posts.json');
    if (response.ok) staticPosts = await response.json();
  } catch (_) { /* Artikel Supabase tetap tersedia. */ }
  const remoteSlugs = new Set(loadedPosts.map((post) => post.slug));
  staticPosts = staticPosts.filter((post) => !remoteSlugs.has(post.slug));
  document.getElementById('stat-total').textContent = loadedPosts.length + staticPosts.length;
  document.getElementById('stat-published').textContent = loadedPosts.filter((post) => post.published).length + staticPosts.length;
  document.getElementById('stat-views').textContent = loadedPosts.reduce((total, post) => total + (post.read_count || 0), 0).toLocaleString('id-ID');
  list.replaceChildren();
  if (!loadedPosts.length && !staticPosts.length) { list.textContent = 'Belum ada tulisan. Mulai dengan tombol “Tulis artikel”.'; return; }
  for (const post of [...loadedPosts, ...staticPosts.map((item) => ({ ...item, published: true, staticOnly: true }))].sort((a, b) => b.date.localeCompare(a.date))) {
    const row = document.createElement('article');
    row.className = 'studio-post-row';
    const info = document.createElement('div');
    const heading = document.createElement('h3');
    heading.textContent = post.title;
    const meta = document.createElement('p');
    meta.textContent = `${formatIdDate(post.date)} · ${post.published ? 'Terbit' : 'Draf'} · ${post.staticOnly ? 'Pembacaan belum tercatat' : `${post.read_count || 0} dibaca`}`;
    info.append(heading, meta);
    const actions = document.createElement('div');
    if (!post.staticOnly) {
      const edit = document.createElement('button');
      edit.type = 'button';
      edit.textContent = 'Edit';
      edit.addEventListener('click', () => openWorkspace(post));
      actions.append(edit);
    }
    if (post.published) {
      const link = document.createElement('a');
      link.href = `/blog/${encodeURIComponent(post.slug)}`;
      link.textContent = 'Lihat ↗';
      actions.append(link);
    }
    row.append(info, actions);
    list.append(row);
  }
  } catch (error) {
    list.textContent = `Gagal memuat tulisan: ${error.message || 'Kesalahan jaringan.'}`;
  }
}

function inlineMarkdown(node) {
  if (node.nodeType === Node.TEXT_NODE) return node.textContent;
  if (node.nodeType !== Node.ELEMENT_NODE) return '';
  const text = [...node.childNodes].map(inlineMarkdown).join('');
  if (node.matches('b, strong')) return `**${text}**`;
  if (node.matches('a')) {
    const href = node.getAttribute('href') || '#';
    return `[${text}](${/^(https?:|mailto:|\/|#)/i.test(href) && !href.startsWith('//') ? href : '#'})`;
  }
  if (node.matches('br')) return '\n';
  return text;
}

function visualToMarkdown() {
  return [...visual.childNodes].map((node) => {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent;
    if (node.matches('h2')) return `## ${inlineMarkdown(node)}`;
    if (node.matches('h3')) return `### ${inlineMarkdown(node)}`;
    if (node.matches('blockquote')) return `> ${inlineMarkdown(node)}`;
    if (node.matches('ul, ol')) return [...node.querySelectorAll(':scope > li')].map((item) => `- ${inlineMarkdown(item)}`).join('\n');
    return inlineMarkdown(node);
  }).join('\n\n').trim();
}

visual.addEventListener('input', () => { body.value = visualToMarkdown(); refresh(); });
visual.addEventListener('paste', (event) => {
  event.preventDefault();
  document.execCommand('insertText', false, event.clipboardData.getData('text/plain'));
});
document.querySelectorAll('.studio-toolbar [data-command], .studio-toolbar [data-block]').forEach((button) => button.addEventListener('click', () => {
  visual.focus();
  if (button.dataset.command) document.execCommand(button.dataset.command);
  else document.execCommand('formatBlock', false, button.dataset.block);
  body.value = visualToMarkdown(); refresh();
}));
document.getElementById('add-link').addEventListener('click', () => {
  const href = prompt('Alamat tautan (https:// atau /halaman):');
  if (!href || !/^(https?:\/\/|\/[^/]|#)/i.test(href)) return;
  visual.focus(); document.execCommand('createLink', false, href);
  body.value = visualToMarkdown(); refresh();
});
document.getElementById('new-post').addEventListener('click', () => openWorkspace(null));
document.getElementById('back-dashboard').addEventListener('click', closeWorkspace);
document.getElementById('refresh-posts').addEventListener('click', loadPosts);
supabase.auth.onAuthStateChange((_event, session) => {
  if (session?.user?.app_metadata?.role === 'editor') setTimeout(loadPosts, 0);
});
supabase.auth.getSession().then(({ data, error }) => {
  if (error) document.getElementById('post-list').textContent = `Sesi gagal dimuat: ${error.message}`;
  else if (data.session?.user?.app_metadata?.role === 'editor') loadPosts();
  else document.getElementById('post-list').textContent = 'Sesi editor tidak ditemukan. Masuk kembali melalui /masuk.';
}).catch((error) => { document.getElementById('post-list').textContent = `Gagal memuat sesi: ${error.message}`; });
