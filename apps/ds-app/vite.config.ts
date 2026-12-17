import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import 'dotenv/config';
import packageJson from './package.json';

const host = process.env.TAURI_DEV_HOST;
// https://vitejs.dev/config/
export default defineConfig(async () => ({
  plugins: [react()],

  // Vite options tailored for Tauri development and only applied in `tauri dev` or `tauri build`
  //
  // 1. prevent vite from obscuring rust errors
  clearScreen: false,
  server: {
    port: 1420,
    strictPort: true,
    host: host || false,
    hmr: host
      ? {
          protocol: 'ws',
          host,
          port: 1421,
        }
      : undefined,
    watch: {
      ignored: ['**/src-tauri/**'],
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  define: {
    __DS_SIDECAR_SENTRY_DSN__: JSON.stringify(process.env.DS_SIDECAR_SENTRY_DSN),
    __DS_SENTRY_DSN__: JSON.stringify(process.env.DS_SENTRY_DSN),
    __DS_ENV__: JSON.stringify(process.env.NODE_ENV),
    __DS_VERSION__: JSON.stringify(packageJson.version),
    // Set DS_DEV_SIDECAR=1 to use the live-reload sidecar from `pnpm dev-sidecar:server`
    // (port 3000) instead of the bundled sidecar exe.
    __DS_DEV_SIDECAR__: JSON.stringify(process.env.DS_DEV_SIDECAR === '1'),
  },
}));
