<template>
  <div class="w-full h-full flex items-center justify-center cursor-pointer select-none overflow-hidden rounded-lg bg-white" @click="loadCaptcha" title="Yangilash uchun bosing">
    <div v-if="captchaContent" v-html="captchaContent" class="w-full h-full flex items-center justify-center [&>img]:w-full [&>img]:h-full [&>img]:object-fill [&>img]:[-webkit-font-smoothing:antialiased]"></div>
    <div v-else class="text-gray-400 text-xs">
      Yuklanmoqda...
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const captchaContent = ref(null)

const loadCaptcha = async () => {
  try {
    const response = await $fetch('http://localhost/get-captcha', {
      credentials: 'include'
    })

    if (typeof response === 'string') {
      captchaContent.value = response
    } else if (response.svg) {
      const rawImg = typeof response.svg === 'string' ? response.svg : response.svg.img
      if (rawImg && !rawImg.includes('<img') && !rawImg.includes('<svg')) {
        captchaContent.value = `<img src="${rawImg}" class="w-full h-full object-fill" alt="Captcha" />`
      } else {
        captchaContent.value = rawImg
      }
    }
  } catch (error) {
    console.error('Captcha yuklashda xato:', error)
  }
}

onMounted(() => {
  loadCaptcha()
})

defineExpose({
  loadCaptcha
})
</script>