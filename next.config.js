/** @type {import('next').NextConfig} */
module.exports = {
  output: 'standalone',
  reactStrictMode: true,
  devIndicators: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
  // Lets Cloudflare keep the clips and fonts, so most views never reach the home connection.
  headers: async () => [
    { source: '/:dir(demos|fonts|img)/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] },
  ],
};
