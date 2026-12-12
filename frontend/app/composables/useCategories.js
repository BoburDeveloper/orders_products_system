export const useCategories = (options = {}) => {
    const { baseUrl } = useAuth()

    const {
        page = 1,
        sortColumn = 'sort',
        sortType = 'asc',
        server = false,
        lazy = true
    } = options

    const {
        data: categoriesResponse,
        pending,
        error,
        refresh
    } = useFetch(
        () => `${baseUrl}/api/settings/list/categories/${page}?sort_column=${sortColumn}&sort_type=${sortType}`,
        {
            server,
            lazy,
            credentials: 'include',
            headers: { Accept: 'application/json' },
            key: `categories-${page}-${sortColumn}-${sortType}`
        }
    )

    return {
        categoriesResponse,
        pending,
        error,
        refresh
    }
}