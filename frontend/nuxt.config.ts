export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  tailwindcss: {
    config: {
      theme: {
        extend: {
          fontFamily: {
            sans: ['Neometric', 'Gotham', 'sans-serif'],
          }
        }
      }
    }
  },
  srcDir: 'app/',

  // Nitro bloki olib tashlandi, chunki standart holatda Nuxt o'zi SSR (node-server) bo'lib build bo'ladi.

  runtimeConfig: {
    public: {
      baseUrl: String(process.env.NUXT_PUBLIC_BASE_URL || ''),
      platformId: String(process.env.PLATFORM_ID || 0)
    }
  }
})