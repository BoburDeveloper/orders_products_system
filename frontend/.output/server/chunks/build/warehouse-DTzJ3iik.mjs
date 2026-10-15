import { u as useWarehouse } from './useWarehouse-DI0mFE0l.mjs';
import { C as ClientOnly } from './client-only-BcSnzeLJ.mjs';
import { u as useAuth, a as useCookie } from './authElements-BtGioBWZ.mjs';
import { u as useFetch } from './fetch-BvF2DLF8.mjs';
import { ref, withAsyncContext, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderAttr, ssrRenderClass, ssrInterpolate, ssrIncludeBooleanAttr, ssrLooseContain } from 'vue/server-renderer';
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

var _sfc_main = {
  __name: "warehouse",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    let pathSm = "storage/images/sm";
    const { baseUrl } = useAuth();
    useWarehouse();
    const isLoading = ref(false);
    useCookie("XSRF-TOKEN").value;
    const openDropdown = ref(null);
    const fetchConfig = {
      server: false,
      lazy: true,
      credentials: "include",
      headers: { "Accept": "application/json" },
      default: () => [],
      transform: (response) => (response == null ? void 0 : response.data) || []
    };
    const { data: products, pending, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch(`${baseUrl}/api/settings/list/products/1?sort_column=id&sort_type=desc&tjoin[0]=files`, fetchConfig, "$4m-CqOLj1j")), __temp = await __temp, __restore(), __temp);
    const { data: categories } = ([__temp, __restore] = withAsyncContext(() => useFetch(`${baseUrl}/api/settings/list/categories/1?sort_column=id&sort_type=desc`, fetchConfig, "$FYriw8S6c4")), __temp = await __temp, __restore(), __temp);
    const { data: firms } = ([__temp, __restore] = withAsyncContext(() => useFetch(`${baseUrl}/api/settings/list/firms/1?sort_column=id&sort_type=desc`, fetchConfig, "$R2-Cp_THF1")), __temp = await __temp, __restore(), __temp);
    const { data: typeCurrencies } = ([__temp, __restore] = withAsyncContext(() => useFetch(`${baseUrl}/api/settings/list/currencies/1?sort_column=id&sort_type=desc`, fetchConfig, "$4xelQpffZo")), __temp = await __temp, __restore(), __temp);
    const { data: typeProducts } = ([__temp, __restore] = withAsyncContext(() => useFetch(`${baseUrl}/api/settings/list/types_products/1?sort_column=id&sort_type=desc`, fetchConfig, "$gxKcDfe_6X")), __temp = await __temp, __restore(), __temp);
    const { data: typeDiscounts } = ([__temp, __restore] = withAsyncContext(() => useFetch(`${baseUrl}/api/settings/list/discounts/1?sort_column=id&sort_type=desc`, fetchConfig, "$bOo58MDvmX")), __temp = await __temp, __restore(), __temp);
    const { data: typeDeliveries } = ([__temp, __restore] = withAsyncContext(() => useFetch(`${baseUrl}/api/settings/list/types_delivery/1?sort_column=id&sort_type=desc`, fetchConfig, "$QpVHJaQbSV")), __temp = await __temp, __restore(), __temp);
    const { data: typePayments } = ([__temp, __restore] = withAsyncContext(() => useFetch(`${baseUrl}/api/settings/list/types_payment/1?sort_column=id&sort_type=desc`, fetchConfig, "$QFrdv_kmHa")), __temp = await __temp, __restore(), __temp);
    const deletingProductId = ref(null);
    const isHardDelete = ref(false);
    const isProductModalOpen = ref(false);
    const editingProductId = ref(null);
    const editForm = ref({
      name_uz: "",
      name_ru: "",
      sort: 100,
      description_uz: "",
      description_ru: "",
      uid: "",
      model_name_uz: "",
      model_name_ru: "",
      price: "",
      is_new: 1,
      is_special: 0,
      status: 1,
      type_discount_id: 1,
      type_currency_id: 1,
      firm_id: 1,
      category_id: 1,
      type_product_id: 1,
      type_delivery_id: 1,
      type_payment_id: 1,
      link: ""
    });
    ref(null);
    const imagePreviews = ref([]);
    ref([]);
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _A, _B, _C, _D, _E, _F, _G, _H, _I, _J, _K;
      const _component_ClientOnly = ClientOnly;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex-1 w-full relative" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      if (deletingProductId.value !== null) _push(`<div class="fixed inset-0 bg-[#222222]/80 z-40 transition-opacity"></div>`);
      else _push(`<!---->`);
      if (isProductModalOpen.value) {
        _push(`<div class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"><div class="absolute inset-0 bg-[#222222]/80 transition-opacity cursor-pointer"></div><div class="relative bg-white rounded-xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden"><div class="p-6 sm:p-8 overflow-y-auto custom-scrollbar flex-1"><div class="bg-[#F3F4F6] rounded-xl p-4 flex gap-4 mb-8 overflow-x-auto items-center"><!--[-->`);
        ssrRenderList(imagePreviews.value, (imgObj, index) => {
          _push(`<div class="w-[100px] h-[100px] bg-white rounded-lg border border-gray-300 overflow-hidden flex-shrink-0 relative group"><img${ssrRenderAttr("src", typeof imgObj === "string" ? imgObj : `${unref(baseUrl)}/${unref(pathSm)}/${imgObj.link}`)} class="w-full h-full object-cover"><button type="button" class="absolute top-1.5 right-1.5 bg-red-500/90 hover:bg-red-600 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"></path></svg></button></div>`);
        });
        _push(`<!--]--><button type="button" class="w-[100px] h-[100px] bg-white rounded-lg border border-dashed border-gray-300 flex items-center justify-center text-gray-400 hover:text-[#1A3458] hover:border-[#1A3458] transition-colors flex-shrink-0"><svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg></button><input type="file" accept="image/*" multiple class="hidden"></div><div class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5"><div><label class="block text-[13px] font-medium text-gray-900 mb-2">Mahsulot nomi / \u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 (UZ)</label><div class="relative"><input${ssrRenderAttr("value", editForm.value.name_uz)} class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900"></div></div><div><label class="block text-[13px] font-medium text-gray-900 mb-2">Mahsulot nomi / \u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 (RU)</label><div class="relative"><input${ssrRenderAttr("value", editForm.value.name_ru)} class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900"></div></div><div class="${ssrRenderClass(["relative", openDropdown.value === "category" ? "z-50" : "z-10"])}"><label class="block text-[13px] font-medium text-gray-900 mb-2">Kategoriya / \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F</label><div class="relative"><div class="w-full px-4 py-3 bg-[#1A3458] text-white rounded-lg text-[15px] flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm relative z-50"><span class="font-medium tracking-wide truncate pr-2">${ssrInterpolate(((_b = (_a = unref(categories)) == null ? void 0 : _a.find((c) => c.id === editForm.value.category_id)) == null ? void 0 : _b.name_uz) || ((_d = (_c = unref(categories)) == null ? void 0 : _c.find((c) => c.id === editForm.value.category_id)) == null ? void 0 : _d.name_ru) || "Tanlang... (Default: 1)")}</span><svg class="${ssrRenderClass(["w-4 h-4 transition-transform duration-200 shrink-0", openDropdown.value === "category" ? "rotate-180" : ""])}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg></div>`);
        if (openDropdown.value === "category") {
          _push(`<div class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-[60] max-h-[250px] overflow-y-auto">`);
          if (!((_e = unref(categories)) == null ? void 0 : _e.length)) _push(`<div class="px-5 py-2.5 text-[15px] text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors">Tanlang... (Default: 1)</div>`);
          else _push(`<!---->`);
          _push(`<!--[-->`);
          ssrRenderList(unref(categories), (cat) => {
            _push(`<div class="${ssrRenderClass([editForm.value.category_id === cat.id ? "bg-gray-50 font-medium" : "", "px-5 py-2.5 text-[15px] text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"])}">${ssrInterpolate(cat.name_uz || cat.name_ru)}</div>`);
          });
          _push(`<!--]--></div>`);
        } else _push(`<!---->`);
        if (openDropdown.value === "category") _push(`<div class="fixed inset-0 z-40"></div>`);
        else _push(`<!---->`);
        _push(`</div></div><div class="${ssrRenderClass(["relative", openDropdown.value === "firm" ? "z-50" : "z-10"])}"><label class="block text-[13px] font-medium text-gray-900 mb-2">Firma / \u0424\u0438\u0440\u043C\u0430</label><div class="relative"><div class="w-full px-4 py-3 bg-[#1A3458] text-white rounded-lg text-[15px] flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm relative z-50"><span class="font-medium tracking-wide truncate pr-2">${ssrInterpolate(((_g = (_f = unref(firms)) == null ? void 0 : _f.find((f) => f.id === editForm.value.firm_id)) == null ? void 0 : _g.name_uz) || ((_i = (_h = unref(firms)) == null ? void 0 : _h.find((f) => f.id === editForm.value.firm_id)) == null ? void 0 : _i.name) || ((_k = (_j = unref(firms)) == null ? void 0 : _j.find((f) => f.id === editForm.value.firm_id)) == null ? void 0 : _k.id) || "Tanlang... (Default: 1)")}</span><svg class="${ssrRenderClass(["w-4 h-4 transition-transform duration-200 shrink-0", openDropdown.value === "firm" ? "rotate-180" : ""])}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg></div>`);
        if (openDropdown.value === "firm") {
          _push(`<div class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-[60] max-h-[250px] overflow-y-auto">`);
          if (!((_l = unref(firms)) == null ? void 0 : _l.length)) _push(`<div class="px-5 py-2.5 text-[15px] text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors">Tanlang... (Default: 1)</div>`);
          else _push(`<!---->`);
          _push(`<!--[-->`);
          ssrRenderList(unref(firms), (firm) => {
            _push(`<div class="${ssrRenderClass([editForm.value.firm_id === firm.id ? "bg-gray-50 font-medium" : "", "px-5 py-2.5 text-[15px] text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"])}">${ssrInterpolate(firm.name_uz || firm.name || firm.id)}</div>`);
          });
          _push(`<!--]--></div>`);
        } else _push(`<!---->`);
        if (openDropdown.value === "firm") _push(`<div class="fixed inset-0 z-40"></div>`);
        else _push(`<!---->`);
        _push(`</div></div><div class="${ssrRenderClass(["relative", openDropdown.value === "typeProduct" ? "z-50" : "z-10"])}"><label class="block text-[13px] font-medium text-gray-900 mb-2">Mahsulot turi / \u0422\u0438\u043F \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u0430</label><div class="relative"><div class="w-full px-4 py-3 bg-[#1A3458] text-white rounded-lg text-[15px] flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm relative z-50"><span class="font-medium tracking-wide truncate pr-2">${ssrInterpolate(((_n = (_m = unref(typeProducts)) == null ? void 0 : _m.find((t) => t.id === editForm.value.type_product_id)) == null ? void 0 : _n.name_uz) || ((_p = (_o = unref(typeProducts)) == null ? void 0 : _o.find((t) => t.id === editForm.value.type_product_id)) == null ? void 0 : _p.id) || "Tanlang... (Default: 1)")}</span><svg class="${ssrRenderClass(["w-4 h-4 transition-transform duration-200 shrink-0", openDropdown.value === "typeProduct" ? "rotate-180" : ""])}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg></div>`);
        if (openDropdown.value === "typeProduct") {
          _push(`<div class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-[60] max-h-[250px] overflow-y-auto">`);
          if (!((_q = unref(typeProducts)) == null ? void 0 : _q.length)) _push(`<div class="px-5 py-2.5 text-[15px] text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors">Tanlang... (Default: 1)</div>`);
          else _push(`<!---->`);
          _push(`<!--[-->`);
          ssrRenderList(unref(typeProducts), (item) => {
            _push(`<div class="${ssrRenderClass([editForm.value.type_product_id === item.id ? "bg-gray-50 font-medium" : "", "px-5 py-2.5 text-[15px] text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"])}">${ssrInterpolate(item.name_uz || item.id)}</div>`);
          });
          _push(`<!--]--></div>`);
        } else _push(`<!---->`);
        if (openDropdown.value === "typeProduct") _push(`<div class="fixed inset-0 z-40"></div>`);
        else _push(`<!---->`);
        _push(`</div></div><div class="${ssrRenderClass(["relative", openDropdown.value === "currency" ? "z-50" : "z-10"])}"><label class="block text-[13px] font-medium text-gray-900 mb-2">Valyuta / \u0412\u0430\u043B\u044E\u0442\u0430</label><div class="relative"><div class="w-full px-4 py-3 bg-[#1A3458] text-white rounded-lg text-[15px] flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm relative z-50"><span class="font-medium tracking-wide truncate pr-2">${ssrInterpolate(((_s = (_r = unref(typeCurrencies)) == null ? void 0 : _r.find((t) => t.id === editForm.value.type_currency_id)) == null ? void 0 : _s.name_uz) || ((_u = (_t = unref(typeCurrencies)) == null ? void 0 : _t.find((t) => t.id === editForm.value.type_currency_id)) == null ? void 0 : _u.id) || "Tanlang... (Default: 1)")}</span><svg class="${ssrRenderClass(["w-4 h-4 transition-transform duration-200 shrink-0", openDropdown.value === "currency" ? "rotate-180" : ""])}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg></div>`);
        if (openDropdown.value === "currency") {
          _push(`<div class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-[60] max-h-[250px] overflow-y-auto">`);
          if (!((_v = unref(typeCurrencies)) == null ? void 0 : _v.length)) _push(`<div class="px-5 py-2.5 text-[15px] text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors">Tanlang... (Default: 1)</div>`);
          else _push(`<!---->`);
          _push(`<!--[-->`);
          ssrRenderList(unref(typeCurrencies), (item) => {
            _push(`<div class="${ssrRenderClass([editForm.value.type_currency_id === item.id ? "bg-gray-50 font-medium" : "", "px-5 py-2.5 text-[15px] text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"])}">${ssrInterpolate(item.name_uz || item.id)}</div>`);
          });
          _push(`<!--]--></div>`);
        } else _push(`<!---->`);
        if (openDropdown.value === "currency") _push(`<div class="fixed inset-0 z-40"></div>`);
        else _push(`<!---->`);
        _push(`</div></div><div class="${ssrRenderClass(["relative", openDropdown.value === "delivery" ? "z-50" : "z-10"])}"><label class="block text-[13px] font-medium text-gray-900 mb-2">Yetkazib berish / \u0414\u043E\u0441\u0442\u0430\u0432\u043A\u0430</label><div class="relative"><div class="w-full px-4 py-3 bg-[#1A3458] text-white rounded-lg text-[15px] flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm relative z-50"><span class="font-medium tracking-wide truncate pr-2">${ssrInterpolate(((_x = (_w = unref(typeDeliveries)) == null ? void 0 : _w.find((t) => t.id === editForm.value.type_delivery_id)) == null ? void 0 : _x.name_uz) || ((_z = (_y = unref(typeDeliveries)) == null ? void 0 : _y.find((t) => t.id === editForm.value.type_delivery_id)) == null ? void 0 : _z.id) || "Tanlang... (Default: 1)")}</span><svg class="${ssrRenderClass(["w-4 h-4 transition-transform duration-200 shrink-0", openDropdown.value === "delivery" ? "rotate-180" : ""])}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg></div>`);
        if (openDropdown.value === "delivery") {
          _push(`<div class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-[60] max-h-[250px] overflow-y-auto">`);
          if (!((_A = unref(typeDeliveries)) == null ? void 0 : _A.length)) _push(`<div class="px-5 py-2.5 text-[15px] text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors">Tanlang... (Default: 1)</div>`);
          else _push(`<!---->`);
          _push(`<!--[-->`);
          ssrRenderList(unref(typeDeliveries), (item) => {
            _push(`<div class="${ssrRenderClass([editForm.value.type_delivery_id === item.id ? "bg-gray-50 font-medium" : "", "px-5 py-2.5 text-[15px] text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"])}">${ssrInterpolate(item.name_uz || item.id)}</div>`);
          });
          _push(`<!--]--></div>`);
        } else _push(`<!---->`);
        if (openDropdown.value === "delivery") _push(`<div class="fixed inset-0 z-40"></div>`);
        else _push(`<!---->`);
        _push(`</div></div><div class="${ssrRenderClass(["relative", openDropdown.value === "payment" ? "z-50" : "z-10"])}"><label class="block text-[13px] font-medium text-gray-900 mb-2">To&#39;lov turi / \u0422\u0438\u043F \u043E\u043F\u043B\u0430\u0442\u044B</label><div class="relative"><div class="w-full px-4 py-3 bg-[#1A3458] text-white rounded-lg text-[15px] flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm relative z-50"><span class="font-medium tracking-wide truncate pr-2">${ssrInterpolate(((_C = (_B = unref(typePayments)) == null ? void 0 : _B.find((t) => t.id === editForm.value.type_payment_id)) == null ? void 0 : _C.name_uz) || ((_E = (_D = unref(typePayments)) == null ? void 0 : _D.find((t) => t.id === editForm.value.type_payment_id)) == null ? void 0 : _E.id) || "Tanlang... (Default: 1)")}</span><svg class="${ssrRenderClass(["w-4 h-4 transition-transform duration-200 shrink-0", openDropdown.value === "payment" ? "rotate-180" : ""])}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg></div>`);
        if (openDropdown.value === "payment") {
          _push(`<div class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-[60] max-h-[250px] overflow-y-auto">`);
          if (!((_F = unref(typePayments)) == null ? void 0 : _F.length)) _push(`<div class="px-5 py-2.5 text-[15px] text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors">Tanlang... (Default: 1)</div>`);
          else _push(`<!---->`);
          _push(`<!--[-->`);
          ssrRenderList(unref(typePayments), (item) => {
            _push(`<div class="${ssrRenderClass([editForm.value.type_payment_id === item.id ? "bg-gray-50 font-medium" : "", "px-5 py-2.5 text-[15px] text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"])}">${ssrInterpolate(item.name_uz || item.id)}</div>`);
          });
          _push(`<!--]--></div>`);
        } else _push(`<!---->`);
        if (openDropdown.value === "payment") _push(`<div class="fixed inset-0 z-40"></div>`);
        else _push(`<!---->`);
        _push(`</div></div><div><label class="block text-[13px] font-medium text-gray-900 mb-2">Narxi / \u0421\u0443\u043C\u043C\u0430</label><div class="relative"><input${ssrRenderAttr("value", editForm.value.price)} type="text" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900"></div></div><div class="${ssrRenderClass(["relative", openDropdown.value === "discount" ? "z-50" : "z-10"])}"><label class="block text-[13px] font-medium text-gray-900 mb-2">Chegirma turi / \u0422\u0438\u043F \u0441\u043A\u0438\u0434\u043A\u0438</label><div class="relative"><div class="w-full px-4 py-3 bg-[#1A3458] text-white rounded-lg text-[15px] flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm relative z-50"><span class="font-medium tracking-wide truncate pr-2">${ssrInterpolate(((_H = (_G = unref(typeDiscounts)) == null ? void 0 : _G.find((t) => t.id === editForm.value.type_discount_id)) == null ? void 0 : _H.name_uz) || ((_J = (_I = unref(typeDiscounts)) == null ? void 0 : _I.find((t) => t.id === editForm.value.type_discount_id)) == null ? void 0 : _J.id) || "Tanlang... (Default: 1)")}</span><svg class="${ssrRenderClass(["w-4 h-4 transition-transform duration-200 shrink-0", openDropdown.value === "discount" ? "rotate-180" : ""])}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg></div>`);
        if (openDropdown.value === "discount") {
          _push(`<div class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-[60] max-h-[250px] overflow-y-auto">`);
          if (!((_K = unref(typeDiscounts)) == null ? void 0 : _K.length)) _push(`<div class="px-5 py-2.5 text-[15px] text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors">Tanlang... (Default: 1)</div>`);
          else _push(`<!---->`);
          _push(`<!--[-->`);
          ssrRenderList(unref(typeDiscounts), (item) => {
            _push(`<div class="${ssrRenderClass([editForm.value.type_discount_id === item.id ? "bg-gray-50 font-medium" : "", "px-5 py-2.5 text-[15px] text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"])}">${ssrInterpolate(item.name_uz || item.id)}</div>`);
          });
          _push(`<!--]--></div>`);
        } else _push(`<!---->`);
        if (openDropdown.value === "discount") _push(`<div class="fixed inset-0 z-40"></div>`);
        else _push(`<!---->`);
        _push(`</div></div><div><label class="block text-[13px] font-medium text-gray-900 mb-2">\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430 (Sort)</label><div class="relative"><input${ssrRenderAttr("value", editForm.value.sort)} type="text" class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900"></div></div><div><label class="block text-[13px] font-medium text-gray-900 mb-2">Mahsulot kodi / \u0410\u0440\u0442\u0438\u043A\u0443\u043B (UID)</label><div class="relative"><input${ssrRenderAttr("value", editForm.value.uid)} class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900"></div></div><div><label class="block text-[13px] font-medium text-gray-900 mb-2">Model nomi / \u041C\u043E\u0434\u0435\u043B\u044C (UZ)</label><div class="relative"><input${ssrRenderAttr("value", editForm.value.model_name_uz)} class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900"></div></div><div><label class="block text-[13px] font-medium text-gray-900 mb-2">Model nomi / \u041C\u043E\u0434\u0435\u043B\u044C (RU)</label><div class="relative"><input${ssrRenderAttr("value", editForm.value.model_name_ru)} class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900"></div></div><div><label class="block text-[13px] font-medium text-gray-900 mb-2">Tavsifi / \u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 (UZ)</label><div class="relative"><textarea class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900">${ssrInterpolate(editForm.value.description_uz)}</textarea></div></div><div><label class="block text-[13px] font-medium text-gray-900 mb-2">Tavsifi / \u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 (RU)</label><div class="relative"><textarea class="w-full px-4 py-3 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-[#1A3458] bg-white text-gray-900">${ssrInterpolate(editForm.value.description_ru)}</textarea></div></div></div><div class="text-[17px] font-bold text-gray-900 mt-8 mb-4">Mahsulot holati / \u0421\u0442\u0430\u0442\u0443\u0441 \u0442\u043E\u0432\u0430\u0440\u0430</div><div class="grid grid-cols-1 md:grid-cols-2 gap-4"><label class="flex items-center justify-between px-5 py-3 border border-gray-300 rounded-lg bg-white cursor-pointer hover:border-gray-400 transition-colors"><span class="text-[15px] font-medium text-gray-900">Yangi mahsulotlar</span><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(editForm.value.is_new) ? ssrLooseContain(editForm.value.is_new, null) : editForm.value.is_new) ? " checked" : ""} class="w-5 h-5 rounded bg-gray-100 border-gray-300 text-gray-700 focus:ring-0 cursor-pointer"></label><label class="flex items-center justify-between px-5 py-3 border border-gray-300 rounded-lg bg-white cursor-pointer hover:border-gray-400 transition-colors"><span class="text-[15px] font-medium text-gray-900">Mahsus taklif</span><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(editForm.value.is_special) ? ssrLooseContain(editForm.value.is_special, null) : editForm.value.is_special) ? " checked" : ""} class="w-5 h-5 rounded bg-gray-100 border-gray-300 text-gray-700 focus:ring-0 cursor-pointer"></label></div></div><div class="p-5 border-t border-gray-200 flex justify-end gap-3 bg-white rounded-b-xl"><button type="button" class="px-6 py-2.5 rounded-md text-[14px] font-medium text-gray-700 hover:bg-gray-100 transition-colors">\u0411\u0435\u043A\u043E\u0440 \u049B\u0438\u043B\u0438\u0448</button><button type="button"${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="px-6 py-2.5 rounded-md text-[14px] font-medium text-white bg-[#1A3458] hover:bg-[#2a4165] transition-colors shadow-sm disabled:opacity-70 flex items-center gap-2">`);
        if (isLoading.value) _push(`<svg class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>`);
        else _push(`<!---->`);
        _push(` ${ssrInterpolate(editingProductId.value ? "\u042F\u043D\u0433\u0438\u043B\u0430\u0448" : "\u0421\u0430\u049B\u043B\u0430\u0448")}</button></div></div></div>`);
      } else _push(`<!---->`);
      _push(`<div><h3 class="font-bold text-gray-900 mb-4 text-base">#Networks</h3>`);
      if (unref(pending)) _push(`<div>Yuklanmoqda...</div>`);
      else _push(`<!---->`);
      _push(`<div class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 relative"><!--[-->`);
      ssrRenderList(unref(products), (product) => {
        _push(`<div class="${ssrRenderClass(["bg-white border rounded-lg p-2.5 sm:p-3 transition-all duration-300 flex flex-col justify-between relative", deletingProductId.value === product.id ? "border-transparent shadow-2xl scale-[1.02] z-50 ring-4 ring-[#1A3458]/20" : "border-gray-200 shadow-sm hover:shadow-md"])}"><div class="w-full h-28 sm:h-36 bg-gray-100 rounded-md overflow-hidden mb-3 flex items-center justify-center"><img${ssrRenderAttr("src", product.link ? `${unref(baseUrl)}/${unref(pathSm)}/${product.link}` : "/img/preloader01.png")} alt="Product" class="w-full h-full object-cover"></div><div><p class="text-[11px] sm:text-xs text-gray-800 font-medium line-clamp-2 mb-1">${ssrInterpolate(product.name_uz)}</p><p class="text-xs sm:text-sm font-bold text-gray-900 mb-3">${ssrInterpolate(product.price)} so&#39;m</p></div><div class="flex flex-col min-[380px]:flex-row gap-1.5 sm:gap-2 pt-2 border-t border-gray-100 relative"><button class="w-full bg-gray-100 text-gray-700 hover:bg-gray-200 py-1.5 px-1 rounded text-[10px] sm:text-xs font-medium transition text-center truncate"> \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u044C </button><button class="w-full bg-[#1A3458] text-white hover:bg-[#2a4165] py-1.5 px-1 rounded text-[10px] sm:text-xs font-medium transition text-center truncate"> \u0443\u0434\u0430\u043B\u0438\u0442\u044C </button></div>`);
        if (deletingProductId.value === product.id) _push(`<div class="absolute top-[105%] left-0 w-full bg-white rounded-xl shadow-xl border border-gray-200 p-4 z-50 cursor-default"><div class="flex justify-between items-start mb-3"><h4 class="text-sm sm:text-base font-bold text-gray-900 pr-2">\u0412\u044B \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0445\u043E\u0442\u0438\u0442\u0435 \u0443\u0434\u0430\u043B\u0438\u0442\u044C?</h4><button class="text-[#1A3458] hover:text-red-500 transition-colors p-1 -mr-1 -mt-1 shrink-0"><svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg></button></div><label class="flex items-center gap-2 mb-4 cursor-pointer group"><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(isHardDelete.value) ? ssrLooseContain(isHardDelete.value, null) : isHardDelete.value) ? " checked" : ""} class="w-4 h-4 rounded border-gray-300 text-[#1A3458] focus:ring-[#1A3458] cursor-pointer"><span class="text-xs sm:text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E</span></label><button class="w-full bg-[#1A3458] text-white py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-medium hover:bg-[#2a4165] transition shadow-sm"> \u0423\u0434\u0430\u043B\u0438\u0442\u044C </button></div>`);
        else _push(`<!---->`);
        _push(`</div>`);
      });
      _push(`<!--]--></div></div></div>`);
    };
  }
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/warehouse.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=warehouse-DTzJ3iik.mjs.map
