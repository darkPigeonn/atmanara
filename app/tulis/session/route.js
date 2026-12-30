import { getEditor } from '../auth';

export async function POST(request) {
  const { access_token: token } = await request.json().catch(() => ({}));
  if (typeof token !== 'string' || !(await getEditor(token))) {
    return Response.json({ error: 'Akun ini tidak memiliki akses editor.' }, { status: 403 });
  }
  const response = Response.json({ ok: true });
  response.headers.set('Set-Cookie', `atmanara_editor=${token}; Path=/tulis; HttpOnly; Secure; SameSite=Lax; Max-Age=3600`);
  return response;
}

export async function DELETE() {
  const response = Response.json({ ok: true });
  response.headers.set('Set-Cookie', 'atmanara_editor=; Path=/tulis; HttpOnly; Secure; SameSite=Lax; Max-Age=0');
  return response;
}
