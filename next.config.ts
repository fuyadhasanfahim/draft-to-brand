import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV === 'development';

const analyticsHosts = {
    script: 'https://www.googletagmanager.com https://connect.facebook.net',
    img: 'https://www.facebook.com https://*.google-analytics.com https://*.googletagmanager.com',
    connect:
        'https://www.google-analytics.com https://*.analytics.google.com https://www.facebook.com https://connect.facebook.net',
};

const turnstileHost = 'https://challenges.cloudflare.com';

// AI crawlers and assistants that read pages without running them. They get the
// Markdown version. Search engines (Googlebot, Bingbot, Applebot), link previews
// and AI browsers that click and fill forms are left out, so they get the site.
const aiReaders = [
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-SearchBot',
    'Claude-User',
    'PerplexityBot',
    'Perplexity-User',
    'Google-CloudVertexBot',
    'Google-GeminiNotebook',
    'meta-externalagent',
    'meta-externalfetcher',
    'MistralAI-User',
    'DuckAssistBot',
    'Amazonbot',
    'Bytespider',
];

const wantsMarkdown = [
    { type: 'header' as const, key: 'user-agent', value: `.*(?:${aiReaders.join('|')}).*` },
    { type: 'header' as const, key: 'accept', value: '.*text/markdown.*' },
];

const csp = [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} ${analyticsHosts.script} ${turnstileHost}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: https://res.cloudinary.com ${analyticsHosts.img}`,
    "font-src 'self' data:",
    `connect-src 'self' ${analyticsHosts.connect}`,
    `frame-src ${turnstileHost}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
].join('; ');

const baseSecurityHeaders = [
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=()',
    },
];

const nextConfig: NextConfig = {
    reactCompiler: true,
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'res.cloudinary.com',
                pathname: '/**',
            },
        ],
        // Cloudinary URLs here are version-hashed (immutable), so cache
        // the optimized output for a year instead of the 60s default.
        minimumCacheTTL: 31536000,
    },
    async redirects() {
        return [
            // The blog is gone, but its articles are still in search results
            { source: '/blog/:path*', destination: '/case-studies', permanent: false },
        ];
    },
    async rewrites() {
        return {
            // Before files, because these pages exist: this decides which version is sent
            beforeFiles: [
                ...wantsMarkdown.flatMap((header) => [
                    { source: '/', has: [header], destination: '/md' },
                    {
                        source: '/:path((?!api|_next|admin|login|md)[^.]+)',
                        has: [header],
                        destination: '/md/:path',
                    },
                ]),
                { source: '/llms.txt', destination: '/md' },
                { source: '/:path([^.]+).md', destination: '/md/:path' },
            ],
        };
    },
    async headers() {
        return [
            {
                source: '/:path*',
                headers: [
                    { key: 'Content-Security-Policy', value: csp },
                    ...baseSecurityHeaders,
                ],
            },
        ];
    },
};

export default nextConfig;
