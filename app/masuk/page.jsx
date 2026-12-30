export const metadata = { title: 'Masuk editor', robots: { index: false, follow: false } };

export default function Login() {
  return <main style={{maxWidth: 420, margin: '12vh auto', padding: 24}}>
    <h1>Masuk editor</h1>
    <p>Gunakan akun editor Atmanara untuk membuka studio tulis.</p>
    <form id="login-form" style={{display:'grid', gap:16}}>
      <label>Email<input id="email" type="email" required autoComplete="username" style={{display:'block', width:'100%', padding:12}} /></label>
      <label>Kata sandi<input id="password" type="password" required autoComplete="current-password" style={{display:'block', width:'100%', padding:12}} /></label>
      <button type="submit" style={{padding:14, background:'#185484', color:'white', border:0, borderRadius:12}}>Masuk</button>
      <p id="status" role="status" aria-live="polite" />
    </form>
    <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2" defer />
    <script src="/assets/editor-login.js" defer />
  </main>;
}
