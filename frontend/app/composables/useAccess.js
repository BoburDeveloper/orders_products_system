import { checkAccess } from "~/utils/positions.ts";
import {useCookie} from "nuxt/app";

export const useAccess = () => {

    const user = useAuthUser()
    let positionId = user.value?.position_id
    const hasAccess = (path) => {

        if(!positionId) return false
        return checkAccess(positionId, path)

    }

    return { hasAccess }
}
