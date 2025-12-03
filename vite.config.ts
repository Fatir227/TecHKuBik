import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';
import { createServer } from './server';

export default defineConfig(({ mode }) => ({
  // Use relative base in production so built files work from any hosting path.
  // Hostinger/static hosting will then correctly resolve /assets/*.
  base: mode === 'production' ? './' : '/',
  server: {
    host: '::',
    port: 8080,
    fs: {
      allow: [
        path.resolve(__dirname, './client'),
        path.resolve(__dirname, './shared'),
        path.resolve(__dirname, '.'),
      ],
      deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', 'server/**'],
    },
  },
  build: {
    outDir: 'dist/spa',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
  plugins: [react(), expressPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './client'),
      '@shared': path.resolve(__dirname, './shared'),
    },
  },
}));

function expressPlugin(): Plugin {
  return {
    name: 'express-plugin',
    apply: 'serve',
    configureServer(server) {
      const app = createServer();
      server.middlewares.use(app);
    },
  };
}
