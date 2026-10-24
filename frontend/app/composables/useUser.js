import { toRaw } from 'vue'

export const useAuthUser = () => {
    return useState('global_auth_user', () => null)
}

export const fetchCurrentUser = async () => {
    const user = useAuthUser()

    // Xotirada bor bo'lsa, zudlik bilan toza obyektni (Proxy va Ref qobiqlarisiz) qaytaramiz
    if (user.value) return toRaw(user.value)

    const config = useRuntimeConfig()
    try {
        const response = await $fetch(`${config.public.baseUrl}/api/me`, {
            credentials: 'include',
            headers: { 'Accept': 'application/json' }
        })

        // Asl holatni xotirada (keshda) saqlaymiz
        user.value = response?.data || response
    } catch (error) {
        user.value = null
    }

    // Yana srazu tozalab, oddiy obyekt qilib qaytaramiz
    return user.value ? toRaw(user.value) : null
}