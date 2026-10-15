import { b as useNuxtApp } from '../virtual/entry.mjs';

var useLoading = () => {
  const nuxtApp = useNuxtApp();
  const startLoading = () => {
    nuxtApp.callHook("page:start");
  };
  const stopLoading = () => {
    nuxtApp.callHook("page:finish");
  };
  const withLoading = async (callback) => {
    startLoading();
    try {
      return await callback();
    } finally {
      stopLoading();
    }
  };
  return {
    startLoading,
    stopLoading,
    withLoading
  };
};

export { useLoading as u };
//# sourceMappingURL=useLoading-C5UUi4IH.mjs.map
