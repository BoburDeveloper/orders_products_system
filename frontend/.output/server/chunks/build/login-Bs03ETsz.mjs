import { u as useHead$1 } from '../virtual/entry.mjs';
import { u as useAuth } from './authElements-BtGioBWZ.mjs';
import { u as useLoading } from './useLoading-C5UUi4IH.mjs';
import { ref, reactive, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderDynamicModel, ssrInterpolate, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import 'nostics';
import 'nostics/formatters/ansi';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'unhead/server';
import 'unhead/legacy';
import 'unhead/plugins';
import 'vue-bundle-renderer/runtime';
import 'devalue';
import 'vue-router';
import 'unhead/utils';

var _sfc_main = {
  __name: "login",
  __ssrInlineRender: true,
  setup(__props) {
    useHead$1({ title: "\u0412\u0445\u043E\u0434 \u0432 \u0441\u0438\u0441\u0442\u0435\u043C\u0443" });
    useAuth();
    const showPassword = ref(false);
    const isLoading = ref(false);
    const errorMessage = ref("");
    const auth = reactive({
      username: "",
      password: ""
    });
    useLoading();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-[#e5e5e5] flex flex-col" }, _attrs))}><main class="flex-1 flex items-center justify-center px-4 sm:px-6"><form class="w-full max-w-[400px] space-y-3"><div><input type="text"${ssrRenderAttr("value", auth.username)} placeholder="\u041B\u043E\u0433\u0438\u043D*" required class="w-full bg-white px-5 py-3.5 text-gray-800 placeholder-gray-400 border border-transparent focus:outline-none focus:ring-2 focus:ring-[#1A3458] focus:border-transparent transition rounded-lg shadow-sm"></div><div class="relative w-full"><input${ssrRenderAttr("type", showPassword.value ? "text" : "password")}${ssrRenderDynamicModel(showPassword.value ? "text" : "password", auth.password, null)} placeholder="\u041F\u0430\u0440\u043E\u043B\u044C*" required class="w-full px-5 py-3.5 bg-white border-none rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#1A3458] text-gray-700"><button type="button" class="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 hover:text-gray-600 transition-colors focus:outline-none">`);
      if (!showPassword.value) _push(`<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>`);
      else _push(`<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7a9.978 9.978 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.542 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"></path></svg>`);
      _push(`</button></div>`);
      if (errorMessage.value) _push(`<div class="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm font-medium transition-all"><b>${ssrInterpolate(errorMessage.value)}</b></div>`);
      else _push(`<!---->`);
      _push(`<button type="submit"${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="w-full bg-[#1A3458] text-white px-5 py-3.5 hover:bg-[#2a4165] transition rounded-lg shadow-sm font-medium mt-2 disabled:opacity-70">${ssrInterpolate(isLoading.value ? "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430..." : "\u0412\u043E\u0439\u0442\u0438")}</button></form></main><footer class="w-full text-center py-5 bg-[#d4d4d4] text-gray-800 text-sm font-medium shrink-0"> \xA9milliybiz </footer></div>`);
    };
  }
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/login.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=login-Bs03ETsz.mjs.map
