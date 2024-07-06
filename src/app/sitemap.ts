import { type MetadataRoute } from 'next';

import { sitemap as sitemapData } from '-/lib/sitemap';

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapData;
}
