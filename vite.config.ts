import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { imagetools } from 'vite-imagetools';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    imagetools({
      removeMetadata: true,
      defaultDirectives: (url) => {
        if (url.searchParams.has('as')) {
          return new URLSearchParams({
            quality: '80',
            effort: '4',
          });
        }
        return new URLSearchParams();
      },
    }),
  ],
  build: {
    outDir: 'build',
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (
              id.includes('motion') ||
              id.includes('gsap') ||
              id.includes('lenis')
            ) {
              return 'motion';
            }
            if (
              id.includes('react') ||
              id.includes('react-dom') ||
              id.includes('react-router')
            ) {
              return 'vendor';
            }
          }
          return undefined;
        },
      },
    },
  },
});
