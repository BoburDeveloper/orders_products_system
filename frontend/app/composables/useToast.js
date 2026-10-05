import { ref } from 'vue'

const toasts = ref([])
let toastIdCounter = 0

export const useToast = () => {
    // type argumentini qo'shamiz (default qiymati 'success')
    const showToast = (text, duration = 5000, type = 'success') => {
        const id = toastIdCounter++
        // toast obyektiga type'ni ham qo'shib yuboramiz
        toasts.value.push({ id, text, type })

        setTimeout(() => {
            toasts.value = toasts.value.filter(t => t.id !== id)
        }, duration)
    }

    return {
        toasts,
        showToast
    }
}