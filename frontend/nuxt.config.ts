export default defineNuxtConfig({
  ssr: true,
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

  // NITRO SOZLAMASI (Barcha sahifalarni avtomatik generatsiya qilish uchun)
  nitro: {
    preset: 'node-server',
    prerender: {
      failOnError: false,
      crawlLinks: true, // <--- MANA BU NARSANI QO'SHING! Saytdagi barcha linklarni o'zi topib render qiladi
    }
  },

  runtimeConfig: {
    public: {
      baseUrl: String(process.env.NUXT_PUBLIC_BASE_URL || ''),
      platformId: String(process.env.PLATFORM_ID || 0)
    }
  }
})