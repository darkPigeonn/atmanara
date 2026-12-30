(() => {
  const slug = location.pathname.split('/').filter(Boolean).pop();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug || '')) return;
  const key = `atmanara-read:${slug}`;
  if (sessionStorage.getItem(key)) return;
  sessionStorage.setItem(key, '1');
  fetch('https://loigvzhkogqmtlmkapkl.supabase.co/rest/v1/rpc/record_post_read', {
    method: 'POST',
    headers: { apikey: 'sb_publishable_cbCRQZ6yCuceaLYi3DwvQA_IqYuEDIH', 'Content-Type': 'application/json' },
    body: JSON.stringify({ post_slug: slug }),
    keepalive: true,
  }).catch(() => {});
})();
