

export default defineNuxtRouteMiddleware(async (to, from) => {
    if (import.meta.server) {
        return
    }

    if (to.path === '/login' || to.path === '/login/') {
        return
    }

    const { baseUrl } = useAuth()

    try {
        await $fetch(`${baseUrl}/api/me`, {
            method: 'GET',
            credentials: 'include',
            headers: {
                'Accept': 'application/json',
            }
        })
    } catch (error) {
        // MUHIM O'ZGARISH: 401 sharti olib tashlandi.
        // Agar /api/me so'rovi qandaydir tarzda muvaffaqiyatsiz bo'lsa, loginga qaytaramiz
        return navigateTo('/login')
    }
})