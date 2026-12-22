import { federation } from '@module-federation/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    federation({
      name: 'counter',
      filename: 'remoteEntry.js',
      exposes: { './App': './src/App.tsx' },
      dts: false,
      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
        'react/jsx-runtime': { singleton: true },
      },
    }),
  ],
  build: { target: 'esnext' },
  preview: { port: 5001, strictPort: true, cors: true },
})
