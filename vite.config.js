import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { ORDER_LINKS } from './data/orderLinks.js'

const featurableProxy = {
  '/api/google-reviews': {
    target: 'https://featurable.com',
    changeOrigin: true,
    rewrite: () => `/api/v1/widgets/${ORDER_LINKS.featurableWidgetId}`,
  },
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: "0.0.0.0",
    port: 5173,
    open: true,
    proxy: featurableProxy,
  },
  preview: {
    proxy: featurableProxy,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (id.includes('framer-motion')) return 'vendor-motion';
          if (id.includes('react-icons')) return 'vendor-icons';
          if (id.includes('react-router') || id.includes('react-dom') || id.includes('/react/')) {
            return 'vendor-react';
          }
          if (id.includes('lenis') || id.includes('react-hot-toast') || id.includes('react-helmet-async')) {
            return 'vendor-ui';
          }
        },
      },
    },
  },
})
