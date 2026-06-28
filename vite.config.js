import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env variables for the current mode (development / production)
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],

    server: {
      port: 3000,
      // Dev-only proxy: routes /api calls to localhost backend.
      // This proxy is ONLY active during `npm run dev` (mode = 'development').
      // In production (Vercel), all API calls go directly to VITE_API_URL via axios.
      proxy:
        mode === 'development'
          ? {
              '/api': {
                target: 'http://localhost:5000',
                changeOrigin: true,
                secure: false,
              },
            }
          : {},
    },

    build: {
      outDir: 'dist',
      sourcemap: false,
      // Warn when a chunk exceeds 600kb
      chunkSizeWarningLimit: 600,
      rollupOptions: {
        output: {
          // Split vendor code into a separate chunk for better caching
          manualChunks: {
            vendor: ['react', 'react-dom', 'react-router-dom'],
            axios: ['axios'],
          },
        },
      },
    },

    // Expose only VITE_ prefixed env vars to client code (Vite default, explicit for clarity)
    define: {
      __APP_VERSION__: JSON.stringify(process.env.npm_package_version || '1.0.0'),
    },
  }
})
