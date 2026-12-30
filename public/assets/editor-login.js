const form = document.getElementById('login-form');
const status = document.getElementById('status');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  status.textContent = 'Memproses…';
  try {
    const client = window.supabase.createClient('https://loigvzhkogqmtlmkapkl.supabase.co', 'sb_publishable_cbCRQZ6yCuceaLYi3DwvQA_IqYuEDIH');
    const { data, error } = await client.auth.signInWithPassword({ email: document.getElementById('email').value, password: document.getElementById('password').value });
    if (error) throw error;
    const response = await fetch('/tulis/session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ access_token: data.session.access_token }) });
    if (!response.ok) throw new Error((await response.json()).error);
    window.location.assign('/tulis');
  } catch (error) { status.textContent = error.message || 'Gagal masuk.'; }
});
