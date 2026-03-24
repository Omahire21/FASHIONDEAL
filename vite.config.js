import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        admin: resolve(__dirname, 'admin.html'),
        categories: resolve(__dirname, 'categories.html'),
        product: resolve(__dirname, 'product.html'),
        wishlist: resolve(__dirname, 'wishlist.html')
      }
    }
  }
})
