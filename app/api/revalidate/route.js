import crypto from 'node:crypto';
import { revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';

function verifySignature(rawBody, signature, secret) {
  if (!signature || !secret) return false;

  const expected = `sha256=${crypto
    .createHmac('sha256', secret)
    .update(rawBody, 'utf8')
    .digest('hex')}`;

  const sigBuf = Buffer.from(signature, 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');

  if (sigBuf.length !== expBuf.length) {
    return false;
  }

  return crypto.timingSafeEqual(sigBuf, expBuf);
}

export async function POST(request) {
  const secret = (process.env.CMS_WEBHOOK_SECRET || '').trim();
  if (!secret || secret.includes('TEMPEL_WEBHOOK_SECRET')) {
    return NextResponse.json(
      { ok: false, error: 'CMS_WEBHOOK_SECRET is not configured' },
      { status: 500 }
    );
  }

  const rawBody = await request.text();
  const signature = request.headers.get('x-ruang-signature') || '';

  if (!verifySignature(rawBody, signature, secret)) {
    return NextResponse.json(
      { ok: false, error: 'Invalid webhook signature' },
      { status: 401 }
    );
  }

  let payload = {};
  try {
    payload = rawBody ? JSON.parse(rawBody) : {};
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON payload' },
      { status: 400 }
    );
  }

  const incomingTags = Array.isArray(payload.tags) ? payload.tags : [];
  const tagsToRevalidate = new Set(
    incomingTags
      .filter((tag) => typeof tag === 'string' && tag.trim().length > 0)
      .map((tag) => tag.trim())
  );

  // Always ensure "posts" is revalidated when post tags change or tags array is empty,
  // so the featured section on the landing page stays up to date automatically.
  if (
    tagsToRevalidate.size === 0 ||
    [...tagsToRevalidate].some((tag) => tag.startsWith('post:'))
  ) {
    tagsToRevalidate.add('posts');
  }

  const revalidated = [];
  for (const tag of tagsToRevalidate) {
    revalidateTag(tag);
    revalidated.push(tag);
  }

  return NextResponse.json({
    ok: true,
    revalidated,
    timestamp: new Date().toISOString(),
  });
}
