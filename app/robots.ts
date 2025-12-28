import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    const isP = process.env.NEXT_PUBLIC_ENV === 'production';

    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: [
                    '/user/', '/api/'
                ],
            },
        ],
        sitemap: isP
            ? 'https://orangetype.in/sitemap.xml'
            : undefined,
        host: 'https://orangetype.in',
    };
}
