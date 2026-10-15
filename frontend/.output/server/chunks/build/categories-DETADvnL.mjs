import { $ as $fetch$1 } from '../virtual/entry.mjs';
import { C as ClientOnly } from './client-only-BcSnzeLJ.mjs';
import { ref, withAsyncContext, watch, mergeProps, unref, useSSRContext } from 'vue';
import { u as useAuth, a as useCookie } from './authElements-BtGioBWZ.mjs';
import { u as useFetch } from './fetch-BvF2DLF8.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderStyle, ssrRenderAttr, ssrInterpolate, ssrRenderClass, ssrRenderList, ssrIncludeBooleanAttr, ssrLooseEqual, ssrLooseContain } from 'vue/server-renderer';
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

var toasts = ref([]);
var toastIdCounter = 0;
var useToast = () => {
  const showToast = (text, duration = 5e3, type = "success") => {
    const id = toastIdCounter++;
    toasts.value.push({
      id,
      text,
      type
    });
    setTimeout(() => {
      toasts.value = toasts.value.filter((t) => t.id !== id);
    }, duration);
  };
  return {
    toasts,
    showToast
  };
};

var _sfc_main$4 = {
  __name: "CategoryForm",
  __ssrInlineRender: true,
  props: {
    isCreate: {
      type: Boolean,
      default: false
    },
    categoryId: {
      type: Number,
      default: null
    },
    initialData: {
      type: Object,
      default: () => ({})
    }
  },
  emits: [
    "created",
    "updated",
    "deleted"
  ],
  setup(__props, { emit: __emit }) {
    useAuth();
    const isLoading = ref(false);
    const isDeleting = ref(false);
    const isHardDelete = ref(false);
    ref(null);
    const imagePreview = ref(null);
    ref(null);
    const formData = ref({
      name_uz: "",
      name_ru: "",
      additional_title_uz: "",
      additional_title_ru: "",
      parent_id: null,
      sort: "",
      status: 1,
      has_children: 0
    });
    const parentCategories = ref([]);
    useCookie("XSRF-TOKEN").value;
    const isStatusOpen = ref(false);
    const isParentOpen = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: ["transition-all duration-300 relative w-full", isDeleting.value ? "z-[9999]" : ""] }, _attrs))}>`);
      if (isDeleting.value) _push(`<div class="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300vw] h-[300vh] bg-[#222222]/80 z-30 transition-opacity cursor-pointer"></div>`);
      else _push(`<!---->`);
      if (isDeleting.value) _push(`<div class="absolute -inset-5 bg-white rounded-2xl shadow-2xl z-40 pointer-events-none"></div>`);
      else _push(`<!---->`);
      _push(`<form class="flex flex-col gap-5 relative z-50 w-full"><div class="flex flex-wrap lg:flex-nowrap gap-6 w-full items-start"><div class="flex flex-col shrink-0" style="${ssrRenderStyle({ "width": "350px" })}"><label class="block text-xs font-medium text-gray-700 mb-1.5 ml-1">\u0418\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438</label><div class="relative group w-[350px] h-[246px] bg-[#F2F4F7] border border-gray-200 rounded-xl p-1.5 cursor-pointer overflow-hidden shadow-sm shrink-0"><input type="file" accept="image/*" class="hidden">`);
      if (!imagePreview.value) _push(`<div class="w-full h-full border-2 border-dashed border-gray-300 rounded-lg bg-white flex flex-col items-center justify-center relative"><div class="absolute top-3 left-3 bg-[#9CA3AF] text-white w-[26px] h-[26px] rounded-full flex items-center justify-center text-[13px] font-bold">1</div><span class="text-gray-800 font-medium text-base">350-246 px</span></div>`);
      else _push(`<img${ssrRenderAttr("src", imagePreview.value)} class="w-full h-full object-cover rounded-lg" alt="Preview">`);
      _push(`<div class="absolute inset-0 m-1.5 bg-[#597696] flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 rounded-lg"><div class="bg-[#0B1C2E] p-3 rounded-2xl mb-2.5 shadow-sm"><svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg></div><span class="text-xs font-medium text-center leading-tight tracking-wide">\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0432\u0430\u0448<br>\u0444\u0430\u0439\u043B \u0437\u0434\u0435\u0441\u044C</span></div></div></div><div class="flex-1 w-full grid grid-cols-1 md:grid-cols-1 gap-5"><div><label class="block text-xs font-medium text-gray-700 mb-1">\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 (UZ) <span class="text-red-500">*</span></label><input type="text"${ssrRenderAttr("value", formData.value.name_uz)} required class="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#1A3458] bg-white"></div><div><label class="block text-xs font-medium text-gray-700 mb-1">\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 (RU) <span class="text-red-500">*</span></label><input type="text"${ssrRenderAttr("value", formData.value.name_ru)} required class="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#1A3458] bg-white"></div><div><label class="block text-xs font-medium text-gray-700 mb-1">\u0414\u043E\u043F. \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A (UZ)</label><input type="text"${ssrRenderAttr("value", formData.value.additional_title_uz)} class="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#1A3458] bg-white"></div><div><label class="block text-xs font-medium text-gray-700 mb-1">\u0414\u043E\u043F. \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A (RU)</label><input type="text"${ssrRenderAttr("value", formData.value.additional_title_ru)} class="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#1A3458] bg-white"></div></div></div><div class="grid grid-cols-1 md:grid-cols-2 gap-5 mt-1"><div class="relative"><label class="block text-xs font-medium text-gray-700 mb-1">\u0420\u043E\u0434\u0438\u0442\u0435\u043B\u044C\u0441\u043A\u0430\u044F \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F</label><div class="w-full px-4 py-2.5 bg-[#1A3458] text-white rounded-lg text-sm flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm relative z-50"><span class="font-medium tracking-wide truncate pr-2">${ssrInterpolate(formData.value.parent_id === null ? "\u041D\u0435\u0442 (\u0413\u043B\u0430\u0432\u043D\u0430\u044F \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F)" : ((_a = parentCategories.value.find((p) => p.id === formData.value.parent_id)) == null ? void 0 : _a.name_uz) || ((_b = parentCategories.value.find((p) => p.id === formData.value.parent_id)) == null ? void 0 : _b.name_ru) || "\u041D\u0435\u0442 (\u0413\u043B\u0430\u0432\u043D\u0430\u044F \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F)")}</span><svg class="${ssrRenderClass(["w-4 h-4 transition-transform duration-200 shrink-0", isParentOpen.value ? "rotate-180" : ""])}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg></div>`);
      if (isParentOpen.value) {
        _push(`<div class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-[60] max-h-[250px] overflow-y-auto"><div class="${ssrRenderClass([formData.value.parent_id === null ? "bg-gray-50 font-medium" : "", "px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"])}"> \u041D\u0435\u0442 (\u0413\u043B\u0430\u0432\u043D\u0430\u044F \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F) </div><!--[-->`);
        ssrRenderList(parentCategories.value, (parent) => {
          _push(`<div class="${ssrRenderClass([formData.value.parent_id === parent.id ? "bg-gray-50 font-medium" : "", "px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"])}">${ssrInterpolate(parent.name_uz || parent.name_ru)}</div>`);
        });
        _push(`<!--]--></div>`);
      } else _push(`<!---->`);
      if (isParentOpen.value) _push(`<div class="fixed inset-0 z-40"></div>`);
      else _push(`<!---->`);
      _push(`</div><div><label class="block text-xs font-medium text-gray-700 mb-1">\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430</label><input type="text"${ssrRenderAttr("value", formData.value.sort)} placeholder="0" class="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#1A3458] bg-white"></div><div><label class="w-full h-full flex items-center justify-between gap-2 border border-gray-300 rounded-md px-4 py-2 bg-white cursor-pointer hover:border-gray-400 transition min-w-0 md:mt-[22px]"><input type="checkbox"${ssrIncludeBooleanAttr(ssrLooseEqual(formData.value.has_children, 1)) ? " checked" : ""} class="hidden"><span class="text-sm text-gray-800 truncate">\u0415\u0441\u0442\u044C \u043F\u043E\u0434\u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 (has_children)</span><div class="${ssrRenderClass([formData.value.has_children == 1 || formData.value.has_children === true ? "bg-[#557298]" : "bg-gray-200", "w-4 h-4 shrink-0 rounded-sm flex items-center justify-center transition-colors"])}">`);
      if (formData.value.has_children == 1 || formData.value.has_children === true) _push(`<svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>`);
      else _push(`<!---->`);
      _push(`</div></label></div><div class="relative"><label class="block text-xs font-medium text-gray-700 mb-1">\u0421\u0442\u0430\u0442\u0443\u0441</label><div class="w-full px-4 py-2.5 bg-[#1A3458] text-white rounded-lg text-sm flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm"><span class="font-medium tracking-wide">${ssrInterpolate(formData.value.status === 1 ? "\u0410\u043A\u0442\u0438\u0432\u0435\u043D" : "\u041D\u0435\u0430\u043A\u0442\u0438\u0432\u0435\u043D")}</span><svg class="${ssrRenderClass(["w-4 h-4 transition-transform duration-200", isStatusOpen.value ? "rotate-180" : ""])}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg></div>`);
      if (isStatusOpen.value) _push(`<div class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-50"><div class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors">\u0410\u043A\u0442\u0438\u0432\u0435\u043D</div><div class="px-5 py-2.5 text-sm text-[#E02424] hover:bg-gray-50 cursor-pointer transition-colors">\u041D\u0435\u0430\u043A\u0442\u0438\u0432\u0435\u043D</div></div>`);
      else _push(`<!---->`);
      if (isStatusOpen.value) _push(`<div class="fixed inset-0 z-40"></div>`);
      else _push(`<!---->`);
      _push(`</div></div><div class="flex justify-end gap-3 pt-4 transition-all duration-300" style="${ssrRenderStyle(isDeleting.value ? "margin-bottom: 135px;" : "")}">`);
      if (!__props.isCreate) {
        _push(`<div class="relative"><button type="button" class="px-5 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-md hover:bg-red-50 transition h-full"> \u0423\u0434\u0430\u043B\u0438\u0442\u044C </button>`);
        if (isDeleting.value) _push(`<div class="absolute top-0 right-[calc(100%+5px)] w-[280px] sm:w-[320px] bg-white rounded-xl shadow-xl border border-gray-200 p-5 cursor-default z-[60]"><div class="flex justify-between items-start mb-3"><h4 class="text-sm sm:text-base font-bold text-gray-900 pr-2">\u0412\u044B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C?</h4><button type="button" class="text-[#1A3458] hover:text-red-500 transition-colors p-1 -mr-1 -mt-1 shrink-0"><svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg></button></div><label class="flex items-center gap-2 mb-4 cursor-pointer group"><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(isHardDelete.value) ? ssrLooseContain(isHardDelete.value, null) : isHardDelete.value) ? " checked" : ""} class="w-4 h-4 rounded border-gray-300 text-[#1A3458] focus:ring-[#1A3458] cursor-pointer"><span class="text-xs sm:text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E</span></label><button type="button" class="w-full bg-[#1A3458] text-white py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-medium hover:bg-[#2a4165] transition shadow-sm"> \u0423\u0434\u0430\u043B\u0438\u0442\u044C </button></div>`);
        else _push(`<!---->`);
        _push(`</div>`);
      } else _push(`<!---->`);
      _push(`<button type="submit"${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="bg-[#1A3458] text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-[#2a4165] transition disabled:opacity-70 flex items-center gap-2">`);
      if (isLoading.value) _push(`<svg class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>`);
      else _push(`<!---->`);
      _push(` ${ssrInterpolate(__props.isCreate ? "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C" : "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C")}</button></div></form></div>`);
    };
  }
};
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/categoryForm.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var _sfc_main$3 = {
  __name: "CategoryForm",
  __ssrInlineRender: true,
  props: {
    isCreate: {
      type: Boolean,
      default: false
    },
    categoryId: {
      type: Number,
      default: null
    },
    initialData: {
      type: Object,
      default: () => ({})
    }
  },
  emits: [
    "created",
    "updated",
    "deleted"
  ],
  setup(__props, { emit: __emit }) {
    useAuth();
    const isLoading = ref(false);
    const isDeleting = ref(false);
    const isHardDelete = ref(false);
    ref(null);
    const imagePreview = ref(null);
    ref(null);
    const formData = ref({
      name_uz: "",
      name_ru: "",
      additional_title_uz: "",
      additional_title_ru: "",
      parent_id: null,
      sort: "",
      status: 1,
      has_children: 0
    });
    const parentCategories = ref([]);
    useCookie("XSRF-TOKEN").value;
    const isStatusOpen = ref(false);
    const isParentOpen = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: ["transition-all duration-300 relative w-full", isDeleting.value ? "z-[9999]" : ""] }, _attrs))}>`);
      if (isDeleting.value) _push(`<div class="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300vw] h-[300vh] bg-[#222222]/80 z-30 transition-opacity cursor-pointer"></div>`);
      else _push(`<!---->`);
      if (isDeleting.value) _push(`<div class="absolute -inset-5 bg-white rounded-2xl shadow-2xl z-40 pointer-events-none"></div>`);
      else _push(`<!---->`);
      _push(`<form class="flex flex-col gap-5 relative z-50 w-full"><div class="flex flex-wrap lg:flex-nowrap gap-6 w-full items-start"><div class="flex flex-col shrink-0" style="${ssrRenderStyle({ "width": "350px" })}"><label class="block text-xs font-medium text-gray-700 mb-1.5 ml-1">\u0418\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438</label><div class="relative group w-[350px] h-[246px] bg-[#F2F4F7] border border-gray-200 rounded-xl p-1.5 cursor-pointer overflow-hidden shadow-sm shrink-0"><input type="file" accept="image/*" class="hidden">`);
      if (!imagePreview.value) _push(`<div class="w-full h-full border-2 border-dashed border-gray-300 rounded-lg bg-white flex flex-col items-center justify-center relative"><div class="absolute top-3 left-3 bg-[#9CA3AF] text-white w-[26px] h-[26px] rounded-full flex items-center justify-center text-[13px] font-bold">1</div><span class="text-gray-800 font-medium text-base">350-246 px</span></div>`);
      else _push(`<img${ssrRenderAttr("src", imagePreview.value)} class="w-full h-full object-cover rounded-lg" alt="Preview">`);
      _push(`<div class="absolute inset-0 m-1.5 bg-[#597696] flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 rounded-lg"><div class="bg-[#0B1C2E] p-3 rounded-2xl mb-2.5 shadow-sm"><svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg></div><span class="text-xs font-medium text-center leading-tight tracking-wide">\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0432\u0430\u0448<br>\u0444\u0430\u0439\u043B \u0437\u0434\u0435\u0441\u044C</span></div></div></div><div class="flex-1 w-full grid grid-cols-1 md:grid-cols-1 gap-5"><div><label class="block text-xs font-medium text-gray-700 mb-1">\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 (UZ) <span class="text-red-500">*</span></label><input type="text"${ssrRenderAttr("value", formData.value.name_uz)} required class="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#1A3458] bg-white"></div><div><label class="block text-xs font-medium text-gray-700 mb-1">\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 (RU) <span class="text-red-500">*</span></label><input type="text"${ssrRenderAttr("value", formData.value.name_ru)} required class="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#1A3458] bg-white"></div><div><label class="block text-xs font-medium text-gray-700 mb-1">\u0414\u043E\u043F. \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A (UZ)</label><input type="text"${ssrRenderAttr("value", formData.value.additional_title_uz)} class="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#1A3458] bg-white"></div><div><label class="block text-xs font-medium text-gray-700 mb-1">\u0414\u043E\u043F. \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A (RU)</label><input type="text"${ssrRenderAttr("value", formData.value.additional_title_ru)} class="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#1A3458] bg-white"></div></div></div><div class="grid grid-cols-1 md:grid-cols-2 gap-5 mt-1"><div class="relative"><label class="block text-xs font-medium text-gray-700 mb-1">\u0420\u043E\u0434\u0438\u0442\u0435\u043B\u044C\u0441\u043A\u0430\u044F \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F</label><div class="w-full px-4 py-2.5 bg-[#1A3458] text-white rounded-lg text-sm flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm relative z-50"><span class="font-medium tracking-wide truncate pr-2">${ssrInterpolate(formData.value.parent_id === null ? "\u041D\u0435\u0442 (\u0413\u043B\u0430\u0432\u043D\u0430\u044F \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F)" : ((_a = parentCategories.value.find((p) => p.id === formData.value.parent_id)) == null ? void 0 : _a.name_uz) || ((_b = parentCategories.value.find((p) => p.id === formData.value.parent_id)) == null ? void 0 : _b.name_ru) || "\u041D\u0435\u0442 (\u0413\u043B\u0430\u0432\u043D\u0430\u044F \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F)")}</span><svg class="${ssrRenderClass(["w-4 h-4 transition-transform duration-200 shrink-0", isParentOpen.value ? "rotate-180" : ""])}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg></div>`);
      if (isParentOpen.value) {
        _push(`<div class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-[60] max-h-[250px] overflow-y-auto"><div class="${ssrRenderClass([formData.value.parent_id === null ? "bg-gray-50 font-medium" : "", "px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"])}"> \u041D\u0435\u0442 (\u0413\u043B\u0430\u0432\u043D\u0430\u044F \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F) </div><!--[-->`);
        ssrRenderList(parentCategories.value, (parent) => {
          _push(`<div class="${ssrRenderClass([formData.value.parent_id === parent.id ? "bg-gray-50 font-medium" : "", "px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"])}">${ssrInterpolate(parent.name_uz || parent.name_ru)}</div>`);
        });
        _push(`<!--]--></div>`);
      } else _push(`<!---->`);
      if (isParentOpen.value) _push(`<div class="fixed inset-0 z-40"></div>`);
      else _push(`<!---->`);
      _push(`</div><div><label class="block text-xs font-medium text-gray-700 mb-1">\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430</label><input type="text"${ssrRenderAttr("value", formData.value.sort)} placeholder="0" class="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#1A3458] bg-white"></div><div><label class="w-full h-full flex items-center justify-between gap-2 border border-gray-300 rounded-md px-4 py-2 bg-white cursor-pointer hover:border-gray-400 transition min-w-0 md:mt-[22px]"><input type="checkbox"${ssrIncludeBooleanAttr(ssrLooseEqual(formData.value.has_children, 1)) ? " checked" : ""} class="hidden"><span class="text-sm text-gray-800 truncate">\u0415\u0441\u0442\u044C \u043F\u043E\u0434\u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 (has_children)</span><div class="${ssrRenderClass([formData.value.has_children == 1 || formData.value.has_children === true ? "bg-[#557298]" : "bg-gray-200", "w-4 h-4 shrink-0 rounded-sm flex items-center justify-center transition-colors"])}">`);
      if (formData.value.has_children == 1 || formData.value.has_children === true) _push(`<svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>`);
      else _push(`<!---->`);
      _push(`</div></label></div><div class="relative"><label class="block text-xs font-medium text-gray-700 mb-1">\u0421\u0442\u0430\u0442\u0443\u0441</label><div class="w-full px-4 py-2.5 bg-[#1A3458] text-white rounded-lg text-sm flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm"><span class="font-medium tracking-wide">${ssrInterpolate(formData.value.status === 1 ? "\u0410\u043A\u0442\u0438\u0432\u0435\u043D" : "\u041D\u0435\u0430\u043A\u0442\u0438\u0432\u0435\u043D")}</span><svg class="${ssrRenderClass(["w-4 h-4 transition-transform duration-200", isStatusOpen.value ? "rotate-180" : ""])}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg></div>`);
      if (isStatusOpen.value) _push(`<div class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-50"><div class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors">\u0410\u043A\u0442\u0438\u0432\u0435\u043D</div><div class="px-5 py-2.5 text-sm text-[#E02424] hover:bg-gray-50 cursor-pointer transition-colors">\u041D\u0435\u0430\u043A\u0442\u0438\u0432\u0435\u043D</div></div>`);
      else _push(`<!---->`);
      if (isStatusOpen.value) _push(`<div class="fixed inset-0 z-40"></div>`);
      else _push(`<!---->`);
      _push(`</div></div><div class="flex justify-end gap-3 pt-4 transition-all duration-300" style="${ssrRenderStyle(isDeleting.value ? "margin-bottom: 135px;" : "")}">`);
      if (!__props.isCreate) {
        _push(`<div class="relative"><button type="button" class="px-5 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-md hover:bg-red-50 transition h-full"> \u0423\u0434\u0430\u043B\u0438\u0442\u044C </button>`);
        if (isDeleting.value) _push(`<div class="absolute top-0 right-[calc(100%+5px)] w-[280px] sm:w-[320px] bg-white rounded-xl shadow-xl border border-gray-200 p-5 cursor-default z-[60]"><div class="flex justify-between items-start mb-3"><h4 class="text-sm sm:text-base font-bold text-gray-900 pr-2">\u0412\u044B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C?</h4><button type="button" class="text-[#1A3458] hover:text-red-500 transition-colors p-1 -mr-1 -mt-1 shrink-0"><svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg></button></div><label class="flex items-center gap-2 mb-4 cursor-pointer group"><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(isHardDelete.value) ? ssrLooseContain(isHardDelete.value, null) : isHardDelete.value) ? " checked" : ""} class="w-4 h-4 rounded border-gray-300 text-[#1A3458] focus:ring-[#1A3458] cursor-pointer"><span class="text-xs sm:text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E</span></label><button type="button" class="w-full bg-[#1A3458] text-white py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-medium hover:bg-[#2a4165] transition shadow-sm"> \u0423\u0434\u0430\u043B\u0438\u0442\u044C </button></div>`);
        else _push(`<!---->`);
        _push(`</div>`);
      } else _push(`<!---->`);
      _push(`<button type="submit"${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="bg-[#1A3458] text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-[#2a4165] transition disabled:opacity-70 flex items-center gap-2">`);
      if (isLoading.value) _push(`<svg class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>`);
      else _push(`<!---->`);
      _push(` ${ssrInterpolate(__props.isCreate ? "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C" : "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C")}</button></div></form></div>`);
    };
  }
};
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/CategoryForm.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var _sfc_main$2 = {
  __name: "CategoryNestedList",
  __ssrInlineRender: true,
  props: {
    list: {
      type: Array,
      required: true
    },
    activeCategoryId: {
      type: Number,
      default: null
    }
  },
  emits: [
    "toggle-accordion",
    "refresh-data",
    "drag-end",
    "make-child",
    "detach-parent"
  ],
  setup(__props, { emit: __emit }) {
    const containerRef = ref(null);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CategoryNestedList = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "containerRef",
        ref: containerRef,
        class: "w-full min-h-[40px] transition-all flex flex-col gap-2"
      }, _attrs))}><!--[-->`);
      ssrRenderList(__props.list, (element, index) => {
        _push(`<div${ssrRenderAttr("data-id", element.id)} class="w-full relative category-item"><div class="w-full border border-gray-200 rounded-lg bg-white shadow-sm z-10 relative"><div class="${ssrRenderClass([__props.activeCategoryId === element.id ? "rounded-t-lg" : "rounded-lg", "w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer"])}"><div class="flex items-center gap-3 overflow-hidden"><div class="drag-handle cursor-grab active:cursor-grabbing p-1 text-gray-400 hover:text-[#1A3458] shrink-0"><svg class="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-grab active:cursor-grabbing transition-colors shrink-0" viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="5" r="1.5"></circle><circle cx="9" cy="12" r="1.5"></circle><circle cx="9" cy="19" r="1.5"></circle><circle cx="15" cy="5" r="1.5"></circle><circle cx="15" cy="12" r="1.5"></circle><circle cx="15" cy="19" r="1.5"></circle></svg></div><span class="text-sm font-medium text-gray-800 truncate">${ssrInterpolate(element.name_uz || element.name_ru)}</span>`);
        if (element.status === 1) _push(`<span class="px-2 py-0.5 rounded text-[10px] bg-green-100 text-green-700 shrink-0">\u0410\u043A\u0442\u0438\u0432\u0435\u043D</span>`);
        else _push(`<span class="px-2 py-0.5 rounded text-[10px] bg-red-100 text-red-700 shrink-0">\u041D\u0435\u0430\u043A\u0442\u0438\u0432\u0435\u043D</span>`);
        if (index > 0) _push(`<button title="\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u043F\u043E\u0434\u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0435\u0439 \u0432\u044B\u0448\u0435\u0441\u0442\u043E\u044F\u0449\u0435\u0439 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438" class="p-1 text-gray-400 hover:text-[#1A3458] hover:bg-gray-100 rounded transition shrink-0 ml-1"><svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path></svg></button>`);
        else _push(`<!---->`);
        if (element.parent_id) _push(`<button title="\u0423\u0431\u0440\u0430\u0442\u044C \u0438\u0437 \u043F\u043E\u0434\u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 (\u0441\u0434\u0435\u043B\u0430\u0442\u044C \u043A\u043E\u0440\u043D\u0435\u0432\u043E\u0439)" class="p-1 text-gray-400 hover:text-[#1A3458] hover:bg-gray-100 rounded transition shrink-0 ml-1"><svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"></path></svg></button>`);
        else _push(`<!---->`);
        if (element.additional_title_uz) _push(`<span class="text-xs text-gray-500 font-medium truncate ml-2">${ssrInterpolate(element.additional_title_uz)}</span>`);
        else _push(`<!---->`);
        _push(`</div><button class="${ssrRenderClass([{ "rotate-180": __props.activeCategoryId === element.id }, "p-2 text-gray-400 hover:text-[#1A3458] transition-transform shrink-0"])}"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></button></div>`);
        if (__props.activeCategoryId === element.id) {
          _push(`<div class="px-5 py-6 bg-gray-50 border-t border-gray-200 rounded-b-lg">`);
          _push(ssrRenderComponent(_sfc_main$3, {
            categoryId: element.id,
            initialData: element,
            onUpdated: ($event) => _ctx.$emit("refresh-data")
          }, null, _parent));
          _push(`</div>`);
        } else _push(`<!---->`);
        _push(`</div>`);
        if (element.children && element.children.length > 0) {
          _push(`<div class="ml-6 pl-2 border-l border-gray-200 mt-2 nested-children">`);
          _push(ssrRenderComponent(_component_CategoryNestedList, {
            list: element.children,
            activeCategoryId: __props.activeCategoryId,
            onToggleAccordion: ($event) => _ctx.$emit("toggle-accordion", $event),
            onRefreshData: ($event) => _ctx.$emit("refresh-data"),
            onDragEnd: ($event) => _ctx.$emit("drag-end", $event),
            onMakeChild: (childId, parentId) => _ctx.$emit("make-child", childId, parentId),
            onDetachParent: (id) => _ctx.$emit("detach-parent", id)
          }, null, _parent));
          _push(`</div>`);
        } else _push(`<!---->`);
        _push(`</div>`);
      });
      _push(`<!--]--></div>`);
    };
  }
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/categoryNestedList.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var _sfc_main$1 = {
  __name: "CategoryNestedList",
  __ssrInlineRender: true,
  props: {
    list: {
      type: Array,
      required: true
    },
    activeCategoryId: {
      type: Number,
      default: null
    }
  },
  emits: [
    "toggle-accordion",
    "refresh-data",
    "drag-end",
    "make-child",
    "detach-parent"
  ],
  setup(__props, { emit: __emit }) {
    const containerRef = ref(null);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CategoryNestedList = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "containerRef",
        ref: containerRef,
        class: "w-full min-h-[40px] transition-all flex flex-col gap-2"
      }, _attrs))}><!--[-->`);
      ssrRenderList(__props.list, (element, index) => {
        _push(`<div${ssrRenderAttr("data-id", element.id)} class="w-full relative category-item"><div class="w-full border border-gray-200 rounded-lg bg-white shadow-sm z-10 relative"><div class="${ssrRenderClass([__props.activeCategoryId === element.id ? "rounded-t-lg" : "rounded-lg", "w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer"])}"><div class="flex items-center gap-3 overflow-hidden"><div class="drag-handle cursor-grab active:cursor-grabbing p-1 text-gray-400 hover:text-[#1A3458] shrink-0"><svg class="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-grab active:cursor-grabbing transition-colors shrink-0" viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="5" r="1.5"></circle><circle cx="9" cy="12" r="1.5"></circle><circle cx="9" cy="19" r="1.5"></circle><circle cx="15" cy="5" r="1.5"></circle><circle cx="15" cy="12" r="1.5"></circle><circle cx="15" cy="19" r="1.5"></circle></svg></div><span class="text-sm font-medium text-gray-800 truncate">${ssrInterpolate(element.name_uz || element.name_ru)}</span>`);
        if (element.status === 1) _push(`<span class="px-2 py-0.5 rounded text-[10px] bg-green-100 text-green-700 shrink-0">\u0410\u043A\u0442\u0438\u0432\u0435\u043D</span>`);
        else _push(`<span class="px-2 py-0.5 rounded text-[10px] bg-red-100 text-red-700 shrink-0">\u041D\u0435\u0430\u043A\u0442\u0438\u0432\u0435\u043D</span>`);
        if (index > 0) _push(`<button title="\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u043F\u043E\u0434\u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0435\u0439 \u0432\u044B\u0448\u0435\u0441\u0442\u043E\u044F\u0449\u0435\u0439 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438" class="p-1 text-gray-400 hover:text-[#1A3458] hover:bg-gray-100 rounded transition shrink-0 ml-1"><svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path></svg></button>`);
        else _push(`<!---->`);
        if (element.parent_id) _push(`<button title="\u0423\u0431\u0440\u0430\u0442\u044C \u0438\u0437 \u043F\u043E\u0434\u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438 (\u0441\u0434\u0435\u043B\u0430\u0442\u044C \u043A\u043E\u0440\u043D\u0435\u0432\u043E\u0439)" class="p-1 text-gray-400 hover:text-[#1A3458] hover:bg-gray-100 rounded transition shrink-0 ml-1"><svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"></path></svg></button>`);
        else _push(`<!---->`);
        if (element.additional_title_uz) _push(`<span class="text-xs text-gray-500 font-medium truncate ml-2">${ssrInterpolate(element.additional_title_uz)}</span>`);
        else _push(`<!---->`);
        _push(`</div><button class="${ssrRenderClass([{ "rotate-180": __props.activeCategoryId === element.id }, "p-2 text-gray-400 hover:text-[#1A3458] transition-transform shrink-0"])}"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></button></div>`);
        if (__props.activeCategoryId === element.id) {
          _push(`<div class="px-5 py-6 bg-gray-50 border-t border-gray-200 rounded-b-lg">`);
          _push(ssrRenderComponent(_sfc_main$3, {
            categoryId: element.id,
            initialData: element,
            onUpdated: ($event) => _ctx.$emit("refresh-data")
          }, null, _parent));
          _push(`</div>`);
        } else _push(`<!---->`);
        _push(`</div>`);
        if (element.children && element.children.length > 0) {
          _push(`<div class="ml-6 pl-2 border-l border-gray-200 mt-2 nested-children">`);
          _push(ssrRenderComponent(_component_CategoryNestedList, {
            list: element.children,
            activeCategoryId: __props.activeCategoryId,
            onToggleAccordion: ($event) => _ctx.$emit("toggle-accordion", $event),
            onRefreshData: ($event) => _ctx.$emit("refresh-data"),
            onDragEnd: ($event) => _ctx.$emit("drag-end", $event),
            onMakeChild: (childId, parentId) => _ctx.$emit("make-child", childId, parentId),
            onDetachParent: (id) => _ctx.$emit("detach-parent", id)
          }, null, _parent));
          _push(`</div>`);
        } else _push(`<!---->`);
        _push(`</div>`);
      });
      _push(`<!--]--></div>`);
    };
  }
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/CategoryNestedList.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var _sfc_main = {
  __name: "categories",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { baseUrl } = useAuth();
    const { showToast } = useToast();
    const activeCategoryId = ref(null);
    const isCreating = ref(false);
    const isUpdatingOrder = ref(false);
    const treeData = ref([]);
    const mainContainerRef = ref(null);
    const { data: categoriesResponse, pending, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch(`${baseUrl}/api/settings/list/categories/1?sort_column=sort&sort_type=asc`, {
      server: false,
      lazy: true,
      credentials: "include",
      headers: { "Accept": "application/json" }
    }, "$3XkPVye9zU")), __temp = await __temp, __restore(), __temp);
    const buildTree = (items) => {
      const tree = [];
      const lookup = {};
      items.forEach((item) => {
        lookup[item.id] = {
          ...item,
          children: []
        };
      });
      items.forEach((item) => {
        if (item.parent_id && lookup[item.parent_id]) lookup[item.parent_id].children.push(lookup[item.id]);
        else tree.push(lookup[item.id]);
      });
      const sortTree = (nodes) => {
        nodes.sort((a, b) => a.sort - b.sort);
        nodes.forEach((node) => sortTree(node.children));
      };
      sortTree(tree);
      return tree;
    };
    watch(() => categoriesResponse.value, (newVal) => {
      if (newVal == null ? void 0 : newVal.data) treeData.value = buildTree(newVal.data);
    }, {
      immediate: true,
      deep: true
    });
    const handleMakeChildEvent = async (childId, parentId) => {
      isUpdatingOrder.value = true;
      let movedNode = null;
      const extractAndUpdate = (nodes) => {
        for (let i = 0; i < nodes.length; i++) {
          if (nodes[i].id == childId) {
            movedNode = nodes.splice(i, 1)[0];
            break;
          }
          if (nodes[i].children && nodes[i].children.length > 0) {
            extractAndUpdate(nodes[i].children);
            if (movedNode) break;
          }
        }
      };
      extractAndUpdate(treeData.value);
      if (movedNode) {
        movedNode.parent_id = Number(parentId);
        const insertIntoParent = (nodes) => {
          for (let node of nodes) {
            if (node.id == parentId) {
              node.has_children = 1;
              if (!node.children) node.children = [];
              node.children.push(movedNode);
              return true;
            }
            if (node.children && node.children.length > 0) {
              if (insertIntoParent(node.children)) return true;
            }
          }
          return false;
        };
        insertIntoParent(treeData.value);
      }
      await sendUpdateToBackend(Number(childId));
    };
    const handleDragEnd = async (event) => {
      var _a;
      if (!event) return;
      const { oldIndex, newIndex, to, from } = event;
      if (oldIndex === newIndex && from === to) return;
      if (from === to && from === ((_a = mainContainerRef.value) == null ? void 0 : _a.querySelector(".w-full"))) {
        const movedItem = treeData.value.splice(oldIndex, 1)[0];
        treeData.value.splice(newIndex, 0, movedItem);
      }
      const draggedId = event.item ? event.item.getAttribute("data-id") : null;
      await sendUpdateToBackend(draggedId ? Number(draggedId) : null);
    };
    const sendUpdateToBackend = async (draggedId) => {
      var _a, _b;
      isUpdatingOrder.value = true;
      const flatUpdates = [];
      let globalSort = 1;
      const processNodes = (nodes, parentId = null) => {
        if (!nodes || !Array.isArray(nodes)) return;
        nodes.forEach((node) => {
          const currentSort = globalSort++;
          const hasChildren = node.children && node.children.length > 0 || node.parent_id === null && treeData.value.some((n) => n.parent_id === node.id) ? 1 : 0;
          flatUpdates.push({
            id: Number(node.id),
            name_uz: node.name_uz || "",
            name_ru: node.name_ru || "",
            additional_title_uz: node.additional_title_uz || "",
            additional_title_ru: node.additional_title_ru || "",
            parent_id: parentId ? Number(parentId) : null,
            sort: currentSort,
            has_children: hasChildren,
            status: node.status !== void 0 ? node.status : 1
          });
          if (hasChildren && node.children) processNodes(node.children, node.id);
        });
      };
      processNodes(treeData.value, null);
      if (!draggedId && flatUpdates.length > 0) draggedId = flatUpdates[0].id;
      const draggedItem = flatUpdates.find((item) => item.id == draggedId) || flatUpdates[0];
      try {
        const csrfToken = useCookie("XSRF-TOKEN").value;
        const res = await $fetch$1(`${baseUrl}/api/settings/multiple/update/categories/${draggedId}`, {
          method: "PATCH",
          body: {
            ...draggedItem,
            categories: flatUpdates
          },
          credentials: "include",
          headers: {
            "Accept": "application/json",
            "X-XSRF-TOKEN": csrfToken
          }
        });
        showToast(res.message || "\u0422\u0430\u0440\u0442\u0438\u0431 \u043C\u0443\u0432\u0430\u0444\u0444\u0430\u049B\u0438\u044F\u0442\u043B\u0438 \u0441\u0430\u049B\u043B\u0430\u043D\u0434\u0438!", 3e3, "green");
        await refreshData();
      } catch (error) {
        if ((((_a = error.response) == null ? void 0 : _a.status) || error.statusCode) === 422 && ((_b = error.data) == null ? void 0 : _b.errors)) {
          const firstKey = Object.keys(error.data.errors)[0];
          showToast(`\u041E\u0448\u0438\u0431\u043A\u0430: ${error.data.errors[firstKey][0]}`, 4e3, "orange");
        } else showToast("\u0422\u0430\u0440\u0442\u0438\u0431\u043D\u0438 \u0441\u0430\u049B\u043B\u0430\u0448\u0434\u0430 \u0445\u0430\u0442\u043E\u043B\u0438\u043A \u044E\u0437 \u0431\u0435\u0440\u0434\u0438", 4e3, "orange");
        await refreshData();
      } finally {
        isUpdatingOrder.value = false;
      }
    };
    const handleDetachEvent = async (childId) => {
      isUpdatingOrder.value = true;
      let detachedNode = null;
      let oldParentNode = null;
      const findAndRemove = (nodes, parent = null) => {
        for (let i = 0; i < nodes.length; i++) {
          if (nodes[i].id == childId) {
            detachedNode = nodes.splice(i, 1)[0];
            oldParentNode = parent;
            break;
          }
          if (nodes[i].children && nodes[i].children.length > 0) {
            findAndRemove(nodes[i].children, nodes[i]);
            if (detachedNode) break;
          }
        }
      };
      findAndRemove(treeData.value);
      if (detachedNode) {
        detachedNode.parent_id = null;
        treeData.value.push(detachedNode);
        if (oldParentNode) {
          if (!oldParentNode.children || oldParentNode.children.length === 0) oldParentNode.has_children = 0;
        }
      }
      await sendUpdateToBackend(Number(childId));
    };
    const toggleAccordion = (id) => {
      isCreating.value = false;
      activeCategoryId.value = activeCategoryId.value === id ? null : id;
    };
    const handleCategoryCreated = async () => {
      isCreating.value = false;
      await refreshData();
    };
    const refreshData = async () => {
      await refresh();
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ClientOnly = ClientOnly;
      const _component_CategoryForm = _sfc_main$4;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex-1 w-full max-w-5xl flex flex-col gap-6 relative" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`<div class="relative"><h2 class="text-lg font-bold text-gray-900 mb-4">#\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438</h2>`);
      if (isUpdatingOrder.value) _push(`<div class="absolute inset-0 bg-white/70 backdrop-blur-[1px] z-50 flex items-center justify-center rounded-lg transition-opacity duration-300"><div class="flex gap-3 bg-white px-6 py-4 rounded-full shadow-lg border border-gray-100"><div class="w-3.5 h-3.5 rounded-full animate-bounce" style="${ssrRenderStyle({
        "background-color": "#1A3458",
        "animation-delay": "0s"
      })}"></div><div class="w-3.5 h-3.5 rounded-full animate-bounce" style="${ssrRenderStyle({
        "background-color": "#1A3458",
        "animation-delay": "0.15s"
      })}"></div><div class="w-3.5 h-3.5 rounded-full animate-bounce" style="${ssrRenderStyle({
        "background-color": "#1A3458",
        "animation-delay": "0.3s"
      })}"></div></div></div>`);
      else _push(`<!---->`);
      if (unref(pending) && !treeData.value.length) _push(`<div class="text-gray-500 text-sm">\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0441\u043F\u0438\u0441\u043A\u0430...</div>`);
      else {
        _push(`<div class="relative">`);
        if (isCreating.value) {
          _push(`<div class="mb-4 border border-gray-200 rounded-lg bg-white shadow-sm overflow-hidden"><div class="w-full flex items-center justify-between px-5 py-4 bg-[#F8FAFC] border-b border-gray-200"><span class="text-sm font-bold text-[#1A3458]">\u0421\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u043D\u043E\u0432\u043E\u0439 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438</span><button class="text-sm text-gray-400 hover:text-red-500 transition-colors">\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C</button></div><div class="px-5 py-6">`);
          _push(ssrRenderComponent(_component_CategoryForm, {
            isCreate: true,
            onCreated: handleCategoryCreated
          }, null, _parent));
          _push(`</div></div>`);
        } else _push(`<!---->`);
        _push(`<div>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          list: treeData.value,
          activeCategoryId: activeCategoryId.value,
          onToggleAccordion: toggleAccordion,
          onRefreshData: refreshData,
          onDragEnd: handleDragEnd,
          onMakeChild: handleMakeChildEvent,
          onDetachParent: handleDetachEvent
        }, null, _parent));
        _push(`</div></div>`);
      }
      _push(`</div></div>`);
    };
  }
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/categories.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=categories-DETADvnL.mjs.map
