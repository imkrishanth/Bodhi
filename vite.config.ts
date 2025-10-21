import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ["32255b5363ca.ngrok-free.app"],
    port: 5173, // or whatever you use
  },
})
