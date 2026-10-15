import { a as useRuntimeConfig } from '../virtual/entry.mjs';
import { C as ClientOnly } from './client-only-BcSnzeLJ.mjs';
import { u as useAuth, a as useCookie } from './authElements-BtGioBWZ.mjs';
import { u as useFetch } from './fetch-BvF2DLF8.mjs';
import { ref, withAsyncContext, computed, reactive, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderClass, ssrRenderAttr } from 'vue/server-renderer';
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
import '@vue/shared';
import 'fnv1a-64';
import 'object-identity';

var _sfc_main = {
  __name: "product-key-specifications",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { baseUrl } = useAuth();
    useCookie("XSRF-TOKEN").value;
    const platformId = useRuntimeConfig().public.platformId;
    ref(null);
    const { data: specsResponse, pending, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch(`${baseUrl}/api/settings/list/product_key_specifications/1?sort_column=id&sort_type=desc`, {
      server: false,
      lazy: true,
      credentials: "include",
      headers: { "Accept": "application/json" }
    }, "$PImKNgwGwM")), __temp = await __temp, __restore(), __temp);
    const { data: keyTypesResponse } = ([__temp, __restore] = withAsyncContext(() => useFetch(`${baseUrl}/api/settings/list/key_types/1?sort_column=sort&sort_type=asc`, {
      server: false,
      credentials: "include",
      headers: { "Accept": "application/json" }
    }, "$OcrdDKeZoM")), __temp = await __temp, __restore(), __temp);
    const keyTypesList = computed(() => {
      var _a;
      return ((_a = keyTypesResponse.value) == null ? void 0 : _a.data) || [];
    });
    const isCreating = ref(false);
    const activeId = ref(null);
    ref(false);
    ref(false);
    ref(false);
    ref(null);
    ref(null);
    ref(null);
    const form = reactive({
      id: null,
      name_uz: "",
      name_ru: "",
      key_type_id: null,
      sort: 100,
      status: 1,
      platform_id: platformId
    });
    reactive({
      name_uz: false,
      name_ru: false,
      key_type_id: false,
      sort: false
    });
    computed(() => {
      if (!form.key_type_id) return "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0438\u043F \u043A\u043B\u044E\u0447\u0430";
      const found = keyTypesList.value.find((kt) => kt.id === form.key_type_id);
      return found ? found.name_uz || found.name_ru || "\u0422\u0438\u043F #" + found.id : "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0438\u043F \u043A\u043B\u044E\u0447\u0430";
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_ClientOnly = ClientOnly;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex-1 w-full max-w-5xl flex flex-col gap-8" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`<div><h2 class="text-lg font-bold text-gray-900 mb-3">#\u0421\u043F\u0435\u0446\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u0438 \u043A\u043B\u044E\u0447\u0435\u0439 \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u043E\u0432</h2>`);
      if (unref(pending)) _push(`<div class="text-gray-500 text-sm">\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0441\u043F\u0438\u0441\u043A\u0430...</div>`);
      else {
        _push(`<div class="border border-gray-200 rounded-lg bg-white overflow-hidden shadow-sm">`);
        if (isCreating.value) _push(`<div class="border-b border-gray-200 transition-colors"><div class="w-full flex items-center justify-between px-5 py-4 bg-[#F8FAFC] focus:outline-none"><span class="text-sm font-bold text-[#1A3458]">\u0421\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u043D\u043E\u0432\u043E\u0439 \u0441\u043F\u0435\u0446\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u0438</span><button class="text-sm text-gray-400 hover:text-red-500 transition-colors">\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C</button></div><div class="px-5 py-6 bg-white border-t border-gray-200" id="create-form-target"></div></div>`);
        else _push(`<!---->`);
        _push(`<!--[-->`);
        ssrRenderList(((_a = unref(specsResponse)) == null ? void 0 : _a.data) || [], (item) => {
          _push(`<div class="border-b border-gray-200 last:border-b-0 transition-colors"><button class="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors focus:outline-none text-left"><div class="flex items-center gap-4"><span class="text-sm text-gray-800 font-medium">${ssrInterpolate(item.name_uz || item.name_ru || "\u0421\u043F\u0435\u0446\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u044F #" + item.id)}</span><span class="${ssrRenderClass([item.status === 1 ? "text-green-600 bg-green-100" : "text-red-600 bg-red-100", "px-2 py-0.5 rounded text-[10px] font-bold"])}">${ssrInterpolate(item.status === 1 ? "\u0410\u043A\u0442\u0438\u0432\u0435\u043D" : "\u041D\u0435\u0430\u043A\u0442\u0438\u0432\u0435\u043D")}</span></div><div class="flex items-center gap-3">`);
          if (activeId.value === item.id) _push(`<span class="text-xs text-gray-400">\u0417\u0430\u043A\u0440\u044B\u0442\u044C</span>`);
          else _push(`<!---->`);
          _push(`<svg class="${ssrRenderClass([{ "rotate-180": activeId.value === item.id }, "w-4 h-4 text-gray-400 transition-transform duration-200"])}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></div></button>`);
          if (activeId.value === item.id) _push(`<div class="px-5 py-6 bg-gray-50 border-t border-gray-200"><div class="w-full flex items-center justify-between pb-4 border-b border-gray-200 mb-6"><span class="text-sm font-bold text-[#1A3458]">\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0441\u043F\u0435\u0446\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u0438 #${ssrInterpolate(item.id)}</span></div><div${ssrRenderAttr("id", "edit-form-target-" + item.id)}></div></div>`);
          else _push(`<!---->`);
          _push(`</div>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(`</div>`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</div>`);
    };
  }
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/product-key-specifications.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=product-key-specifications-Bmcv3nwf.mjs.map
