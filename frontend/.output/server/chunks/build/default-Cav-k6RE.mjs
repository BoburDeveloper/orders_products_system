import { i as useRoute$1 } from '../virtual/entry.mjs';
import { N as NuxtLink } from './nuxt-link-DJ-W9c9P.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { u as useWarehouse } from './useWarehouse-DI0mFE0l.mjs';
import { C as ClientOnly } from './client-only-BcSnzeLJ.mjs';
import { u as useAuth } from './authElements-BtGioBWZ.mjs';
import { ref, computed, mergeProps, withCtx, openBlock, createBlock, createVNode, createTextVNode, unref, resolveDynamicComponent, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderClass, ssrRenderComponent, ssrRenderVNode, ssrRenderSlot, ssrRenderList, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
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

var _sfc_main$4 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
  const _component_NuxtLink = NuxtLink;
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full lg:w-[300px] bg-gray-50 rounded-lg p-4 border border-gray-200 shrink-0" }, _attrs))}><div class="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible no-scrollbar">`);
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/",
    class: "whitespace-nowrap flex-1 text-center lg:text-left block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300",
    "active-class": "!bg-[#1A3458] !text-white !border-transparent"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) _push2(` \u041F\u0440\u043E\u0444\u0438\u043B\u044C `);
      else return [createTextVNode(" \u041F\u0440\u043E\u0444\u0438\u043B\u044C ")];
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/users",
    class: "whitespace-nowrap flex-1 text-center lg:text-left block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300",
    "active-class": "!bg-[#1A3458] !text-white !border-transparent"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) _push2(` \u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438 `);
      else return [createTextVNode(" \u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438 ")];
    }),
    _: 1
  }, _parent));
  _push(`</div></div>`);
}
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sidebar/profile.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var profile_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(_sfc_main$4, [["ssrRender", _sfc_ssrRender$1]]), { __name: "SidebarProfile" });
var _sfc_main$3 = {
  __name: "SidebarWarehouse",
  __ssrInlineRender: true,
  setup(__props) {
    const { categories, priceFrom, priceTo } = useWarehouse();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full lg:w-[300px] bg-gray-50 rounded-lg p-5 border border-gray-200 shrink-0" }, _attrs))}><h3 class="font-bold text-gray-900 mb-4 text-base">Kategoriyalar</h3><div class="space-y-3 text-sm text-gray-700"><!--[-->`);
      ssrRenderList(unref(categories), (cat, idx) => {
        _push(`<div class="border-b border-gray-100 pb-2 last:border-none"><div class="flex justify-between items-center cursor-pointer py-1 hover:text-[#1A3458] font-medium transition-colors"><span>${ssrInterpolate(cat.name)}</span><svg class="${ssrRenderClass([cat.isOpen ? "rotate-180" : "", "w-4 h-4 text-gray-400 transition-transform"])}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></div>`);
        if (cat.isOpen && cat.subcategories) {
          _push(`<div class="pl-3 mt-2 space-y-2"><!--[-->`);
          ssrRenderList(cat.subcategories, (sub, subIdx) => {
            _push(`<label class="flex justify-between items-center text-xs text-gray-600 hover:text-[#1A3458] cursor-pointer py-1.5"><span>${ssrInterpolate(sub)}</span><input type="checkbox" class="rounded border-gray-300 text-[#1A3458] focus:ring-[#1A3458] cursor-pointer"></label>`);
          });
          _push(`<!--]--></div>`);
        } else _push(`<!---->`);
        _push(`</div>`);
      });
      _push(`<!--]--></div><div class="mt-6 pt-5 border-t border-gray-200"><h4 class="font-bold text-gray-900 mb-3 text-sm">Narx, So&#39;m</h4><div class="grid grid-cols-2 gap-2"><input type="text"${ssrRenderAttr("value", unref(priceFrom))} placeholder="\u043E\u0442" class="px-3 py-2 border border-gray-300 rounded-md text-xs focus:outline-none focus:border-[#1A3458] bg-white"><input type="text"${ssrRenderAttr("value", unref(priceTo))} placeholder="\u0434\u043E" class="px-3 py-2 border border-gray-300 rounded-md text-xs focus:outline-none focus:border-[#1A3458] bg-white"></div></div></div>`);
    };
  }
};
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sidebar/warehouse.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var _sfc_main$2 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_NuxtLink = NuxtLink;
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full lg:w-[300px] bg-gray-50 rounded-lg p-4 border border-gray-200 shrink-0" }, _attrs))}><h3 class="font-bold text-gray-900 mb-4 px-2">\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 CRM</h3><div class="flex flex-col gap-2 overflow-y-auto max-h-[calc(100vh-200px)] no-scrollbar">`);
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/categories",
    class: "whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300",
    "active-class": "!bg-[#1A3458] !text-white !border-transparent"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) _push2(` \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 `);
      else return [createTextVNode(" \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 ")];
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/discounts",
    class: "whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300",
    "active-class": "!bg-[#1A3458] !text-white !border-transparent"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) _push2(` \u0421\u043A\u0438\u0434\u043A\u0438 `);
      else return [createTextVNode(" \u0421\u043A\u0438\u0434\u043A\u0438 ")];
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/positions",
    class: "whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300",
    "active-class": "!bg-[#1A3458] !text-white !border-transparent"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) _push2(` \u0414\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u0438 `);
      else return [createTextVNode(" \u0414\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u0438 ")];
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/roles",
    class: "whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300",
    "active-class": "!bg-[#1A3458] !text-white !border-transparent"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) _push2(` \u0420\u043E\u043B\u0438 `);
      else return [createTextVNode(" \u0420\u043E\u043B\u0438 ")];
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/firms",
    class: "whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300",
    "active-class": "!bg-[#1A3458] !text-white !border-transparent"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) _push2(` \u0424\u0438\u0440\u043C\u044B `);
      else return [createTextVNode(" \u0424\u0438\u0440\u043C\u044B ")];
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/currencies",
    class: "whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300",
    "active-class": "!bg-[#1A3458] !text-white !border-transparent"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) _push2(` \u0412\u0430\u043B\u044E\u0442\u044B `);
      else return [createTextVNode(" \u0412\u0430\u043B\u044E\u0442\u044B ")];
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/types-products",
    class: "whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300",
    "active-class": "!bg-[#1A3458] !text-white !border-transparent"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) _push2(` \u0422\u0438\u043F\u044B \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u043E\u0432 `);
      else return [createTextVNode(" \u0422\u0438\u043F\u044B \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u043E\u0432 ")];
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/types-delivery",
    class: "whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300",
    "active-class": "!bg-[#1A3458] !text-white !border-transparent"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) _push2(` \u0422\u0438\u043F\u044B \u0434\u043E\u0441\u0442\u0430\u0432\u043A\u0438 `);
      else return [createTextVNode(" \u0422\u0438\u043F\u044B \u0434\u043E\u0441\u0442\u0430\u0432\u043A\u0438 ")];
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/types-payment",
    class: "whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300",
    "active-class": "!bg-[#1A3458] !text-white !border-transparent"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) _push2(` \u0422\u0438\u043F\u044B \u043E\u043F\u043B\u0430\u0442\u044B `);
      else return [createTextVNode(" \u0422\u0438\u043F\u044B \u043E\u043F\u043B\u0430\u0442\u044B ")];
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/product-key-specifications",
    class: "whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300",
    "active-class": "!bg-[#1A3458] !text-white !border-transparent"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) _push2(` \u041A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0438 `);
      else return [createTextVNode(" \u041A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0438 ")];
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/blocks",
    class: "whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300",
    "active-class": "!bg-[#1A3458] !text-white !border-transparent"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) _push2(` \u0411\u043B\u043E\u043A\u0438 `);
      else return [createTextVNode(" \u0411\u043B\u043E\u043A\u0438 ")];
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/key-types",
    class: "whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300",
    "active-class": "!bg-[#1A3458] !text-white !border-transparent"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) _push2(` \u0422\u0438\u043F\u044B \u043A\u043B\u044E\u0447\u0435\u0439 `);
      else return [createTextVNode(" \u0422\u0438\u043F\u044B \u043A\u043B\u044E\u0447\u0435\u0439 ")];
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/unit-measurements",
    class: "whitespace-nowrap block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300",
    "active-class": "!bg-[#1A3458] !text-white !border-transparent"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) _push2(` \u0415\u0434\u0438\u043D\u0438\u0446\u044B \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u0438\u044F `);
      else return [createTextVNode(" \u0415\u0434\u0438\u043D\u0438\u0446\u044B \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u0438\u044F ")];
    }),
    _: 1
  }, _parent));
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/integrations",
    class: "whitespace-nowrap flex-1 text-center lg:text-left block bg-white text-gray-800 px-4 py-3 rounded-md border border-gray-200 shadow-sm transition-colors hover:border-gray-300",
    "active-class": "!bg-[#1A3458] !text-white !border-transparent"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) _push2(` \u0420\u0435\u043A\u043B\u0430\u043C\u043D\u044B\u0435 \u0438\u043D\u0442\u0435\u0433\u0440\u0430\u0446\u0438\u0438 `);
      else return [createTextVNode(" \u0420\u0435\u043A\u043B\u0430\u043C\u043D\u044B\u0435 \u0438\u043D\u0442\u0435\u0433\u0440\u0430\u0446\u0438\u0438 ")];
    }),
    _: 1
  }, _parent));
  _push(`</div></div>`);
}
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sidebar/settingsCrm.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var settingsCrm_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(_sfc_main$2, [["ssrRender", _sfc_ssrRender]]), { __name: "SidebarSettingsCrm" });
var _sfc_main$1 = {
  __name: "AppToast",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(ClientOnly, _attrs, {}, _parent));
    };
  }
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/appToast.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var appToast_default = /* @__PURE__ */ _plugin_vue_export_helper_default(_sfc_main$1, [["__scopeId", "data-v-d6a09f18"]]);
var _sfc_main = {
  __name: "default",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute$1();
    const isOpen = ref(false);
    const isSidebarOpen = ref(false);
    useAuth();
    const currentSidebar = computed(() => {
      const path = route.path;
      if (["/profile", "/users"].includes(path)) return profile_default;
      if (path.startsWith("/warehouse")) return _sfc_main$3;
      if ([
        "/categories",
        "/discounts",
        "/positions",
        "/roles",
        "/firms",
        "/currencies",
        "/types-products",
        "/types-delivery",
        "/types-payment",
        "/product-key-specifications",
        "/key-types",
        "/unit-measurements",
        "/elements",
        "/blocks",
        "/integrations"
      ].includes(path)) return settingsCrm_default;
      return null;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      const _component_AppToast = appToast_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-gray-50 h-screen w-screen flex overflow-hidden text-sm" }, _attrs))}>`);
      if (isSidebarOpen.value) _push(`<div class="fixed inset-0 bg-black/50 z-40 md:hidden"></div>`);
      else _push(`<!---->`);
      _push(`<aside class="${ssrRenderClass([isSidebarOpen.value ? "translate-x-0" : "-translate-x-full", "fixed md:relative z-50 h-full w-[280px] bg-[#1A3458] text-white flex flex-col shrink-0 overflow-y-auto transition-transform duration-300 md:translate-x-0"])}"><div class="p-6 border-b border-[#2a4165] flex items-center gap-4 shrink-0 relative"><div class="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center shrink-0"><svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg></div><div class="pr-6 overflow-hidden"><div class="bg-white text-[#1A3458] text-xs font-semibold px-2 py-0.5 rounded-sm inline-block mb-1">\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C*</div><div class="font-medium truncate">Mukhammadbobur</div></div><button class="md:hidden absolute top-4 right-4 p-1.5 text-gray-400 hover:text-white rounded-md hover:bg-white/10 transition"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button></div><nav class="flex-1 p-4 space-y-2">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "flex items-center gap-3 px-4 py-3 rounded-md border border-[#2a4165] hover:bg-white/5 transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"${_scopeId}></path></svg> \u0420\u0430\u0431\u043E\u0447\u0438\u0439 \u0441\u0442\u043E\u043B `);
          else return [(openBlock(), createBlock("svg", {
            class: "w-5 h-5 shrink-0",
            fill: "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24"
          }, [createVNode("path", {
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": "2",
            d: "M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
          })])), createTextVNode(" \u0420\u0430\u0431\u043E\u0447\u0438\u0439 \u0441\u0442\u043E\u043B ")];
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/deals",
        class: "flex items-center gap-3 px-4 py-3 rounded-md border border-[#2a4165] hover:bg-white/5 transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"${_scopeId}></path></svg> \u0421\u0434\u0435\u043B\u043A\u0430 `);
          else return [(openBlock(), createBlock("svg", {
            class: "w-5 h-5 shrink-0",
            fill: "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24"
          }, [createVNode("path", {
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": "2",
            d: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          })])), createTextVNode(" \u0421\u0434\u0435\u043B\u043A\u0430 ")];
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/warehouse",
        class: "flex items-center gap-3 px-4 py-3 rounded-md border border-[#2a4165] hover:bg-white/5 transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"${_scopeId}></path></svg> \u0421\u043A\u043B\u0430\u0434 `);
          else return [(openBlock(), createBlock("svg", {
            class: "w-5 h-5 shrink-0",
            fill: "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24"
          }, [createVNode("path", {
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": "2",
            d: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
          })])), createTextVNode(" \u0421\u043A\u043B\u0430\u0434 ")];
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/website",
        class: "flex items-center gap-3 px-4 py-3 rounded-md border border-[#2a4165] hover:bg-white/5 transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"${_scopeId}></path></svg> Web-site `);
          else return [(openBlock(), createBlock("svg", {
            class: "w-5 h-5 shrink-0",
            fill: "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24"
          }, [createVNode("path", {
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": "2",
            d: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
          })])), createTextVNode(" Web-site ")];
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/elements",
        class: "flex items-center gap-3 px-4 py-3 rounded-md border border-[#2a4165] hover:bg-white/5 transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"${_scopeId}></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"${_scopeId}></path></svg> \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 `);
          else return [(openBlock(), createBlock("svg", {
            class: "w-5 h-5 shrink-0",
            fill: "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24"
          }, [createVNode("path", {
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": "2",
            d: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
          }), createVNode("path", {
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": "2",
            d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          })])), createTextVNode(" \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 ")];
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/profile",
        class: "flex items-center gap-3 px-4 py-3 rounded-md border border-[#2a4165] hover:bg-white/5 transition"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"${_scopeId}></path></svg> \u041F\u0440\u043E\u0444\u0438\u043B `);
          else return [(openBlock(), createBlock("svg", {
            class: "w-5 h-5 shrink-0",
            fill: "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24"
          }, [createVNode("path", {
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": "2",
            d: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          })])), createTextVNode(" \u041F\u0440\u043E\u0444\u0438\u043B ")];
        }),
        _: 1
      }, _parent));
      _push(`</nav></aside><main class="flex-1 flex flex-col overflow-y-auto bg-white"><header class="h-16 border-b border-gray-200 flex items-center justify-between px-4 md:px-6 bg-white shrink-0 relative gap-2"><div class="flex items-center gap-2 md:gap-4 flex-1"><button class="md:hidden p-2 text-gray-500 rounded-md hover:bg-gray-100 shrink-0"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg></button><div class="relative flex-1 max-w-[300px]"><input type="text" placeholder="\u041D\u0430\u0439\u0442\u0438..." class="border border-gray-300 rounded-md pl-4 pr-8 md:pr-10 py-1.5 w-full focus:outline-none focus:border-blue-500 text-sm transition-all"><svg class="w-4 h-4 text-gray-500 absolute right-2.5 md:right-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg></div><div class="relative shrink-0"><button class="bg-[#1A3458] text-white px-3 md:px-4 py-1.5 rounded-md flex items-center gap-2 relative z-20 whitespace-nowrap"><span class="hidden sm:inline">Company name</span><span class="sm:hidden">Comp...</span><svg class="${ssrRenderClass([{ "rotate-180": isOpen.value }, "w-4 h-4 transition-transform duration-200"])}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></button>`);
      if (isOpen.value) _push(`<div class="fixed inset-0 z-10"></div>`);
      else _push(`<!---->`);
      if (isOpen.value) _push(`<div class="absolute right-0 sm:left-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg py-1 z-20"><a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">O&#39;zgartirish</a><a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Kompaniyalar ro&#39;yxati</a><div class="border-t border-gray-100 my-1"></div><a href="javascript:void(0);" class="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100">Chiqish</a></div>`);
      else _push(`<!---->`);
      _push(`</div></div><div class="flex items-center gap-3 shrink-0"><div id="header-actions"></div><button class="border border-gray-300 text-gray-700 px-3 md:px-4 py-1.5 rounded-md hover:bg-gray-50 transition hidden sm:block shrink-0"> \u041F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430 </button></div></header><div class="p-4 md:p-6 pb-24 md:pb-6 flex flex-col lg:flex-row flex-1 gap-6 md:gap-8">`);
      if (unref(currentSidebar)) ssrRenderVNode(_push, createVNode(resolveDynamicComponent(unref(currentSidebar)), null, null), _parent);
      else _push(`<!---->`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div></main>`);
      _push(ssrRenderComponent(_component_AppToast, null, null, _parent));
      _push(`</div>`);
    };
  }
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=default-Cav-k6RE.mjs.map
