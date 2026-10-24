// 1. Bazangizdagi ID larni rollarga bog'laymiz (ID larni o'zingizning DB ga moslang)
export const ROLE_MAPPING: Record<number, string> = {
    1: 'administrator', // 1-ID dagi lavozim Admin
    3: 'manager',       // 2-ID dagi lavozim Menejer
    2: 'marketing',     // 3-ID dagi lavozim Marketing
    5: 'call-center'    // 4-ID dagi lavozim Call-center
}

// 2. Har bir rol uchun ruxsat etilgan yo'nalishlar
export const positionRoutes: Record<string, string[]> = {
    'administrator': ['*'],
    'manager': ['deals', 'warehouse', 'categories', 'profile'],
    'marketing': ['website', 'profile', 'types-products', 'blocks   '],
    'call-center': ['deals', 'warehouse', 'categories', 'profile'],
}

// 3. UI uchun (ixtiyoriy) lavozimlar nomini bazadan tortib kelish va keshda saqlash
export const loadPositions = async () => {
    const positionsList = useState('positionsList', () => [])

    if (positionsList.value.length > 0) return positionsList.value

    const { baseUrl } = useAuth()
    const csrfToken = useCookie('XSRF-TOKEN').value

    try {
        const response = await $fetch(`${baseUrl}/api/settings/list/positions/1`, {
            credentials: 'include',
            headers: { 'Accept': 'application/json', 'X-XSRF-TOKEN': csrfToken || '' }
        })

        // Asosiy parametr ID, name lar faqat qo'shimcha
        positionsList.value = response?.data?.map((p: any) => ({
            id: p.id,
            name_uz: p.name_uz,
            name_ru: p.name_ru
        })) || []

        return positionsList.value
    } catch (error) {
        console.error('Lavozimlarni yuklashda xatolik:', error)
        return []
    }
}

// 4. Foydalanuvchining ID si va u kirmoqchi bo'lgan URL ga qarab ruxsatni tekshirish
export const checkAccess = (userPositionId: number, path: string) => {
    // Kiritilgan ID orqali uni qaysi rolga tegishliligini topamiz
    const roleKey = ROLE_MAPPING[userPositionId]

    // Agar ro'yxatda bunday ID li lavozim yo'q bo'lsa, avtomatik rad etiladi
    if (!roleKey) return false

    const allowedRoutes = positionRoutes[roleKey] || []


    if (allowedRoutes.includes('*')) return true

    // path o'z ichida ruxsat etilgan so'zlardan birini jamlaganini tekshiramiz
    return allowedRoutes.some(route => path.includes(route))
}