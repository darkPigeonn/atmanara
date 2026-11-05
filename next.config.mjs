/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  async redirects() {
    return [
      { source: '/blog/:slug.html', destination: '/blog/:slug', permanent: true },
    ];
  },
};
export default nextConfig;
