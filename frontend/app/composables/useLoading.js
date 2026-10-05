export const useLoading = () => {
    const nuxtApp = useNuxtApp()

    const startLoading = () => {
        nuxtApp.callHook('page:start')
    }

    const stopLoading = () => {
        nuxtApp.callHook('page:finish')
    }

    // Istalgan async funksiyani avtomatik loading bilan o'rab beruvchi yordamchi
    const withLoading = async (callback) => {
        startLoading()
        try {
            return await callback()
        } finally {
            stopLoading()
        }
    }

    return {
        startLoading,
        stopLoading,
        withLoading
    }
}