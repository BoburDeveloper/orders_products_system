import {fetchCurrentUser} from "../composables/useUser.js";


export default defineNuxtRouteMiddleware(async (to, from) => {
    if (import.meta.server) {
        return
    }

    if (to.path === '/login' || to.path === '/login/') {
        return
    }

    const user = await fetchCurrentUser()

    if(!user) {
        return navigateTo('/login')
    }

})