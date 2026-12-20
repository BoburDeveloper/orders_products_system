// composables/useWarehouse.js
export const useWarehouse = () => {
    const priceFrom = useState('wh-price-from', () => '')
    const priceTo = useState('wh-price-to', () => '')
    const openStates = useState('wh-categories-open', () => ({}))

    const { categoriesResponse, pending, refresh } = useCategories()

    const categories = computed(() => {
        const rawItems = categoriesResponse.value?.data || []
        if (!Array.isArray(rawItems)) return []

        // 1. Ota kategoriyalar (parent_id null yoki 0)
        const parents = rawItems.filter(item => !item.parent_id)

        return parents.map(parent => {
            // 2. Ichki kategoriyalar
            const children = rawItems.filter(child => Number(child.parent_id) === Number(parent.id))

            return {
                id: parent.id,
                name: parent.name_uz || parent.name_ru || parent.name || '',
                isOpen: !!openStates.value[parent.id],
                subcategories: children
                    .map(c => c.name_uz || c.name_ru || c.name || '')
                    .filter(Boolean)
            }
        })
    })

    const toggleCategory = (cat) => {
        if (!cat?.id) return
        openStates.value[cat.id] = !cat.isOpen
    }

    return {
        priceFrom,
        priceTo,
        categories,
        toggleCategory,
        pending,
        refresh
    }
}