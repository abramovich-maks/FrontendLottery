import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default () => {
  return defineConfig({
    plugins: [react()],
    // server: {
    //   https: httpsConfig,
    //   port: 3000,
    //   proxy: {
    //     '/api': {
    //       target: 'https://localhost:8080',
    //       changeOrigin: true,
    //       secure: false,
    //       rewrite: (path) => path.replace(/^\/api/, ''),
    //     },
    //   },
    // },
  });
};
