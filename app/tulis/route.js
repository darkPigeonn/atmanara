import fs from 'node:fs/promises';
import path from 'node:path';
import { getEditor } from './auth';

export async function GET(request) {
  const token = request.headers.get('cookie')?.match(/(?:^|;\s*)atmanara_editor=([^;]+)/)?.[1];
  if (!(await getEditor(token))) return Response.redirect(new URL('/masuk', request.url), 302);
  const html = await fs.readFile(path.join(process.cwd(), 'public/tulis.html'), 'utf8');
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}
