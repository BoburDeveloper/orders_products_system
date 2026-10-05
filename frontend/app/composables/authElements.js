// composables/useAuth.js
export const useAuth = () => {
const config = useRuntimeConfig()
const baseUrl = config.public.baseUrl

const logout = async () => {
    try {
        const csrfToken = useCookie('XSRF-TOKEN').value

        await $fetch(`${baseUrl}/logout`, {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Accept': 'application/json',
            'X-XSRF-TOKEN': csrfToken
            }
        })

        navigateTo('/login')
    } catch (error) {
        console.error("Chiqishda xatolik:", error)
    }
}

    return {
        baseUrl,
        logout
    }
}