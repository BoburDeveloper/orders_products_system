// composables/useWarehouse.js
export const useWarehouse = () => {
    // useState orqali global o'zgaruvchilar yaratamiz
    const priceFrom = useState('wh-price-from', () => '')
    const priceTo = useState('wh-price-to', () => '')

    const categories = useState('wh-categories', () => [
        { name: 'Yotoq xona mebellari', isOpen: false, subcategories: ['Krovat', 'Shkaf', 'Tumba'] },
        { name: 'Oshxona mebellari', isOpen: true, subcategories: ['Стол', 'Стул'] },
        { name: 'Mehmon xona mebellari', isOpen: false, subcategories: ['Divan', 'Kreslo'] },
        { name: 'Ofis mebellari', isOpen: false, subcategories: ['Stol', 'Kreslo', 'Shkaf'] },
        { name: 'Bolalar xonasi mebellari', isOpen: false, subcategories: ['Krovat', 'Stol'] }
    ])

    const toggleCategory = (cat) => {
        cat.isOpen = !cat.isOpen
    }

    return { priceFrom, priceTo, categories, toggleCategory }
}