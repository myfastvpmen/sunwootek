import { asset } from '@/lib/asset';

export const dynamic = 'force-static';

export default function manifest() {
  return {
    name: 'SUNWOO TEK',
    short_name: 'SUNWOO TEK',
    description: 'Aviation Consulting',
    start_url: asset('/'),
    display: 'standalone',
    theme_color: '#ffffff',
    background_color: '#ffffff',
    icons: [
      { src: asset('/logo192.png'), sizes: '192x192', type: 'image/png' },
      { src: asset('/logo512.png'), sizes: '512x512', type: 'image/png' },
    ],
  };
}
