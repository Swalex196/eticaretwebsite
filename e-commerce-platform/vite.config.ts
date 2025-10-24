import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      define: {
        'process.env.API_KEY': JSON.stringify('AIzaSyCtEq-yS4-j-6vk0zb1U_td990wE7ZSwqk'),
        'process.env.GEMINI_API_KEY': JSON.stringify('AIzaSyCtEq-yS4-j-6vk0zb1U_td990wE7ZSwqk')
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
