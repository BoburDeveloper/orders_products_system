<template>
  <div class="flex-1 w-full max-w-5xl flex flex-col gap-8">

    <!-- Секция #Networks -->
    <div>
      <h2 class="text-lg font-bold text-gray-900 mb-3">#Networks</h2>
      <div class="border border-gray-200 rounded-lg bg-white overflow-hidden shadow-sm">

        <div v-for="(item, index) in networks" :key="'net-'+index"
             class="flex items-center justify-between px-5 py-3.5 border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition-colors">
          <span class="text-sm text-gray-800">{{ item }}</span>

          <button
              @click="copyToClipboard(item)"
              class="text-sm text-gray-400 hover:text-[#1A3458] transition-colors focus:outline-none"
          >
            Скопировать
          </button>
        </div>

      </div>
    </div>

    <!-- Секция #Integration -->
    <div>
      <h2 class="text-lg font-bold text-gray-900 mb-3">#Integration</h2>
      <div class="border border-gray-200 rounded-lg bg-white overflow-hidden shadow-sm">

        <div v-for="(item, index) in integrations" :key="'int-'+index"
             class="flex items-center justify-between px-5 py-3.5 border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition-colors">
          <span class="text-sm text-gray-800">{{ item }}</span>

          <button
              @click="copyToClipboard(item)"
              class="text-sm text-gray-400 hover:text-[#1A3458] transition-colors focus:outline-none"
          >
            Скопировать
          </button>
        </div>

      </div>
    </div>

  </div>
</template>

<script setup>
definePageMeta({ middleware: 'auth' })
import { ref } from 'vue'

// 1. Yangi funksiyani chaqiramiz
const { showToast } = useToast()

const networks = ref(['Instagram', 'Facebook', 'Website', 'Telegram', 'Influencer'])
const integrations = ref(['integration_1', 'integration_2', 'integration_3', 'integration_4', 'integration_5'])

const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text)

    // 2. Xabarni chiqaramiz!
    showToast('Nusxa olindi!')

  } catch (err) {
    console.error('Nusxa olishda xatolik:', err)
  }
}
</script>