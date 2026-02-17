const { defineConfig } = require('vite')
const react = require('@vitejs/plugin-react')
const path = require('path')
const crypto = require('crypto')

if (!global.crypto) {
  // @ts-ignore
  global.crypto = crypto.webcrypto || {
    getRandomValues: (arr) => crypto.randomBytes(arr.length)
  };
}

// https://vite.dev/config/
module.exports = defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    host: true,
    port: 5173,
  }
})
