import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

declare const process: { env: Record<string, string | undefined> };

export default defineConfig({
  base: process.env.GITHUB_ACTIONS === 'true' ? '/portfolio-series/' : '/',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks: {
          motion: ['framer-motion'],
          three: ['three'],
          'react-three': ['@react-three/fiber'],
          'react-three-drei': ['@react-three/drei'],
          gsap: ['gsap'],
        },
      },
    },
  },
});
