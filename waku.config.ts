import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'waku/config';

export default defineConfig({
  vite: {
    plugins: [
      tailwindcss(),
      react({
        babel: {
          plugins: ['babel-plugin-react-compiler'],
        },
      }),
    ],
    resolve: {
      alias: {
        'sql.js': 'sql.js/dist/sql-wasm.js',
      },
    },
    build: {
      commonjsOptions: {
        ignore: ['node:fs', 'node:crypto'],
      },
    },
  },
});
