import fs from 'node:fs';
import path from 'node:path';

export default function Home() {
  const html = fs.readFileSync(path.join(process.cwd(), 'public/index.html'), 'utf8');
  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] || '';
  const content = body.replace(/<script[^>]*src=["']\.\/assets\/site\.js[^>]*><\/script>/i, '');
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: content }} />;
}
