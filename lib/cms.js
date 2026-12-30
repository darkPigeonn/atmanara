const DEFAULT_CMS_API_URL = 'https://ruang.berjalanbersama.com';

function getCmsConfig() {
  const apiUrl = (process.env.CMS_API_URL || DEFAULT_CMS_API_URL).replace(/\/+$/, '');
  const apiKey = (process.env.CMS_API_KEY || '').trim();
  const isPlaceholder =
    !apiKey ||
    apiKey.includes('TEMPEL_API_KEY') ||
    apiKey === 'your_cms_api_key_here';

  return {
    apiUrl,
    apiKey,
    configured: !isPlaceholder,
  };
}

/**
 * Low-level fetch wrapper for Ruang CMS API.
 * @param {string} endpoint
 * @param {{ tags: string[], revalidate?: number }} cacheOptions
 */
async function cmsFetch(endpoint, { tags, revalidate = 3600 }) {
  const { apiUrl, apiKey, configured } = getCmsConfig();
  if (!configured) {
    return null;
  }

  try {
    const response = await fetch(`${apiUrl}${endpoint}`, {
      headers: {
        'X-API-Key': apiKey,
        Accept: 'application/json',
      },
      next: {
        tags,
        revalidate,
      },
    });

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      console.error(`[Ruang CMS] Request failed (${response.status}) for ${endpoint}`);
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error(`[Ruang CMS] Network error for ${endpoint}:`, error);
    return null;
  }
}

/**
 * Fetch paginated blog posts from Ruang CMS.
 * @param {{ page?: number, limit?: number, category?: string, featured?: boolean, basePath?: string }} [options]
 */
export async function getCmsPosts({
  page = 1,
  limit = 9,
  category = '',
  featured,
  basePath = '/blog',
} = {}) {
  const params = new URLSearchParams();
  params.set('page', String(page));
  params.set('limit', String(limit));
  params.set('category', category || '');
  if (typeof featured === 'boolean') {
    params.set('featured', String(featured));
  } else {
    params.set('featured', '');
  }
  params.set('basePath', basePath);

  const result = await cmsFetch(`/api/v1/posts?${params.toString()}`, {
    tags: ['posts'],
    revalidate: 3600,
  });

  if (!result) {
    return {
      site: null,
      data: [],
      renderedHtml: '',
      pagination: {
        page,
        limit,
        total: 0,
        totalPages: 0,
      },
    };
  }

  return {
    site: result.site ?? null,
    data: Array.isArray(result.data) ? result.data : [],
    renderedHtml: typeof result.renderedHtml === 'string' ? result.renderedHtml : '',
    pagination: {
      page: result.pagination?.page ?? page,
      limit: result.pagination?.limit ?? limit,
      total: result.pagination?.total ?? 0,
      totalPages: result.pagination?.totalPages ?? 0,
    },
  };
}

/**
 * Fetch a single blog post detail by slug from Ruang CMS.
 * @param {string} slug
 */
export async function getCmsPostBySlug(slug) {
  if (!slug) return null;

  const encodedSlug = encodeURIComponent(slug);
  const result = await cmsFetch(`/api/v1/posts/${encodedSlug}`, {
    tags: ['posts', `post:${slug}`],
    revalidate: 3600,
  });

  if (!result || !result.data) {
    return null;
  }

  return {
    site: result.site ?? null,
    data: result.data,
  };
}

/**
 * Fetch all blog categories from Ruang CMS.
 */
export async function getCmsCategories() {
  const result = await cmsFetch('/api/v1/categories', {
    tags: ['categories'],
    revalidate: 3600,
  });

  if (!result) {
    return {
      site: null,
      data: [],
    };
  }

  return {
    site: result.site ?? null,
    data: Array.isArray(result.data) ? result.data : [],
  };
}

/**
 * Fetch sitemap URLs from Ruang CMS.
 */
export async function getCmsSitemap() {
  const result = await cmsFetch('/api/v1/sitemap', {
    tags: ['sitemap'],
    revalidate: 3600,
  });

  if (!result) {
    return {
      site: null,
      urls: [],
    };
  }

  return {
    site: result.site ?? null,
    urls: Array.isArray(result.urls) ? result.urls : [],
  };
}
