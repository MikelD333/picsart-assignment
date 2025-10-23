import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [
          ['babel-plugin-react-compiler'],
          [
            'babel-plugin-styled-components',
            {
              displayName: true,
              fileName: false,
            },
          ]
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      'isomorphic-fetch': 'cross-fetch',
      'node-fetch': '/@empty',
    },
  },
})
