// Importlarni qo'lda yozish ixtiyoriy, Nuxt utils ni o'zi taniydi
import { checkAccess } from "~/utils/positions";

// Middleware ichidagi funksiya endi async bo'lishi shart (await ishlashi uchun)
export default defineNuxtRouteMiddleware(async (to, from) => {

    // 1. config doim middleware ICHIDA chaqiriladi
    const config = useRuntimeConfig()
    const baseUrl = config.public.baseUrl

    const user = await fetchCurrentUser()
    let positionId = user?.value?.position_id
    // 3. user.value orqali tekshiramiz
    if(!user || !positionId || to.path === '/login') return

    // .value orqali ID ni beramiz
    const hasAccess = checkAccess(positionId, to.path)

    if(!hasAccess) {
        // 4. Murakkab qidiruv o'rniga, oddiygina asosiy sahifaga otamiz.
        // Chunki ularning o'z lavozimlariga qarab dashboardda faqat o'ziga ruxsat berilgan menyular ko'rinadi onsuz ham.
        return navigateTo('/dashboard')
    }
})