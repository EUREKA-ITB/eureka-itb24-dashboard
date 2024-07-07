import type { MetadataRoute } from 'next';

export const manifest: MetadataRoute.Manifest = {
  theme_color: '#121212',
  background_color: '#121212',
  icons: [
    {
      purpose: 'maskable' as const,
      sizes: '512x512',
      src: '/icon512_maskable.png',
      type: 'image/png',
    },
    {
      purpose: 'any' as const,
      sizes: '512x512',
      src: '/icon512_rounded.png',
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
