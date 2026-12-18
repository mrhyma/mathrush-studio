import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: '/mathrush-studio/',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg'],
      manifest: {
        name: 'MathRush Studio',
        short_name: 'MathRush',
        description: 'Fast arcade maths challenges & Dream Room studio',
        theme_color: '#13111c',
        background_color: '#13111c',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/mathrush-studio/',
        scope: '/mathrush-studio/',
        icons: [
          {
            src: 'icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
    }),
  ],
});
