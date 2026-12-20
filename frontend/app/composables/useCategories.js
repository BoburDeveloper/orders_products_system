export const useCategories = (options = {}) => {
    const { baseUrl } = useAuth()
    const { page = 1, sortColumn = 'sort', sortType = 'asc', server = false, lazy = true } = options

    const url = `${baseUrl}/api/settings/list/categories/${page}?sort_column=${sortColumn}&sort_type=${sortType}`
    console.log('Categories URL:', url)

    const { data: categoriesResponse, pending, error, refresh } = useFetch(url, {
        server,
        lazy,
        credentials: 'include',
        headers: { Accept: 'application/json' },
        key: `categories-${page}-${sortColumn}-${sortType}`
    })

    return { categoriesResponse, pending, error, refresh }
}