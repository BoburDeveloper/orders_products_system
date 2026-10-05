<template>
  <div>
    <NuxtLoadingIndicator color="#3b82f6" :height="3" />
    <!-- Preloader / Splash Screen -->
    <div
        v-if="showPreloader"
        :class="[
        'fixed inset-0 z-[9999] transition-opacity duration-700 flex flex-col items-center justify-center',
        'bg-[radial-gradient(circle,_#1c4e7d_0%,_#091b30_100%)]',
        isFading ? 'opacity-0' : 'opacity-100'
      ]"
    >
      <!-- Yangi alohida logotip -->
      <img
          src="/img/preloader01.png"
          alt="Loading Logo"
          class="w-24 md:w-32 h-auto mb-8 drop-shadow-lg"
      />

      <!-- Tailwind Aylanuvchi Spinner -->
      <svg class="animate-spin h-10 w-10 md:h-12 md:w-12 text-white/90 drop-shadow-lg" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
    </div>
    <NuxtLayout>
       <!-- Asosiy marshrut tizimi -->
       <NuxtPage />
    </NuxtLayout>

  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'

const showPreloader = ref(true)
const isFading = ref(false)

onMounted(() => {
  // DOM to'liq chizilib, Nuxt ishlashga tayyor bo'lishini kafolatlaymiz
  nextTick(() => {
    // Sun'iy 1500ms ushlab turish olib tashlandi. Darhol yo'qolishni boshlaydi.
    isFading.value = true

    // Faqat silliq g'oyib bo'lish animatsiyasi (700ms) tugashini kutadi va koddan tozalaydi
    setTimeout(() => {
      showPreloader.value = false
    }, 700)
  })
})
</script>