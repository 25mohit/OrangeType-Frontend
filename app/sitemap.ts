// app/sitemap.ts
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://orangetype.in';
    const now = new Date();
    return [
        { url: baseUrl + '/', lastModified: now },
        { url: baseUrl + '/about-us', lastModified: now },
        // { url: baseUrl + '/teams', lastModified: now },
        { url: baseUrl + '/write-to-us', lastModified: now },
        { url: baseUrl + '/terms-and-conditions', lastModified: now },
        { url: baseUrl + '/privacy-policy', lastModified: now },
        // Add other public pages here
    ];
}
