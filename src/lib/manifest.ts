import type { MetadataRoute } from 'next';

import icon512Maskable from '@public/metadata/icon512_maskable.png';
import icon512Rounded from '@public/metadata/icon512_rounded.png';

export const manifest: MetadataRoute.Manifest = {
  start_url: '/',
  theme_color: '#121212',
  background_color: '#121212',
  icons: [
    {
      purpose: 'maskable' as const,
      sizes: '512x512',
      src: icon512Maskable.src,
      type: 'image/png',
    },
    {
      purpose: 'any' as const,
      sizes: '512x512',
      src: icon512Rounded.src,
      type: 'image/png',
    },
    {
      src: '/favicon.ico',
      sizes: '96x96',
      type: 'image/x-icon',
    },
  ],
  orientation: 'portrait-primary' as const,
  display: 'standalone' as const,
  dir: 'ltr' as const,
  lang: 'en-US',
  name: 'Dashboard - EUREKA! ITB 2024',
  short_name: 'EUREKA! Dashboard',
  description:
    'Acara kompetisi fisika tahunan yang diselenggarakan oleh EUREKA! ITB 2024, dan merupakan bagian dari HIMAFI ITB.',
  id: 'eurekaitb-24-dashboard',
};
