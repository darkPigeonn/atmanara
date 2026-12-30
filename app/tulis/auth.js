export const SUPABASE_URL = 'https://loigvzhkogqmtlmkapkl.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_cbCRQZ6yCuceaLYi3DwvQA_IqYuEDIH';

export async function getEditor(token) {
  if (!token) return null;
  const response = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${token}` },
    cache: 'no-store',
  });
  if (!response.ok) return null;
  const user = await response.json();
  return user.app_metadata?.role === 'editor' ? user : null;
}
