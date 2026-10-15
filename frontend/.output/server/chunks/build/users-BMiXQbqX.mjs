import { C as ClientOnly } from './client-only-BcSnzeLJ.mjs';
import { u as useAuth } from './authElements-BtGioBWZ.mjs';
import { u as useFetch } from './fetch-BvF2DLF8.mjs';
import { _ as _sfc_main$1 } from './userForm-DeobgsNv.mjs';
import { withAsyncContext, ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
import '../virtual/entry.mjs';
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
import './useLoading-C5UUi4IH.mjs';

var _sfc_main = {
  __name: "users",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { baseUrl } = useAuth();
    const { data: usersResponse, pending, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch(`${baseUrl}/api/settings/list/users/1`, {
      server: false,
      lazy: true,
      credentials: "include",
      headers: { "Accept": "application/json" }
    }, "$xP495fAADC")), __temp = await __temp, __restore(), __temp);
    const activeUserId = ref(null);
    const isCreating = ref(false);
    const handleUserCreated = async () => {
      isCreating.value = false;
      await refresh();
    };
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_ClientOnly = ClientOnly;
      const _component_UserForm = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex-1 w-full max-w-5xl flex flex-col gap-8" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`<div><h2 class="text-lg font-bold text-gray-900 mb-3">#\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438</h2>`);
      if (unref(pending)) _push(`<div class="text-gray-500 text-sm">\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0441\u043F\u0438\u0441\u043A\u0430 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439...</div>`);
      else {
        _push(`<div class="border border-gray-200 rounded-lg bg-white overflow-hidden shadow-sm">`);
        if (isCreating.value) {
          _push(`<div class="border-b border-gray-200 transition-colors"><div class="w-full flex items-center justify-between px-5 py-4 bg-[#F8FAFC] focus:outline-none"><span class="text-sm font-bold text-[#1A3458]">\u0421\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u043D\u043E\u0432\u043E\u0433\u043E \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F</span><button class="text-sm text-gray-400 hover:text-red-500 transition-colors"> \u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C </button></div><div class="px-5 py-6 bg-white border-t border-gray-200">`);
          _push(ssrRenderComponent(_component_UserForm, {
            isCreate: true,
            onCreated: handleUserCreated
          }, null, _parent));
          _push(`</div></div>`);
        } else _push(`<!---->`);
        _push(`<!--[-->`);
        ssrRenderList(((_a = unref(usersResponse)) == null ? void 0 : _a.data) || [], (user) => {
          _push(`<div class="border-b border-gray-200 last:border-b-0 transition-colors"><button class="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors focus:outline-none text-left"><span class="text-sm text-gray-800">${ssrInterpolate(user.name || user.username)}</span><svg class="${ssrRenderClass([{ "rotate-180": activeUserId.value === user.id }, "w-4 h-4 text-gray-400 transition-transform duration-200"])}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></button>`);
          if (activeUserId.value === user.id) {
            _push(`<div class="px-5 py-6 bg-gray-50 border-t border-gray-200">`);
            _push(ssrRenderComponent(_component_UserForm, { userId: user.id }, null, _parent));
            _push(`</div>`);
          } else _push(`<!---->`);
          _push(`</div>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(`</div></div>`);
    };
  }
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/users.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=users-BMiXQbqX.mjs.map
