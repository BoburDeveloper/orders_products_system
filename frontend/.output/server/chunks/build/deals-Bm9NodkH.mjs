import { C as ClientOnly } from './client-only-BcSnzeLJ.mjs';
import { u as useAuth, a as useCookie } from './authElements-BtGioBWZ.mjs';
import { u as useFetch } from './fetch-BvF2DLF8.mjs';
import { withAsyncContext, ref, reactive, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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
  __name: "deals",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { baseUrl } = useAuth();
    useCookie("XSRF-TOKEN").value;
    const { data: dealsResponse, pending, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch(`${baseUrl}/api/settings/list/deals/1?sort_column=id&sort_type=desc&tjoin[0]=customers&tjoin[1]=users`, {
      server: false,
      lazy: true,
      credentials: "include",
      headers: { "Accept": "application/json" }
    }, "$fvCK5btULi")), __temp = await __temp, __restore(), __temp);
    const { data: discountsResponse } = ([__temp, __restore] = withAsyncContext(() => useFetch(`${baseUrl}/api/settings/list/discounts/1`, {
      server: false,
      credentials: "include",
      headers: { "Accept": "application/json" }
    }, "$RfaGKt0Q75")), __temp = await __temp, __restore(), __temp);
    const { data: usersResponse } = ([__temp, __restore] = withAsyncContext(() => useFetch(`${baseUrl}/api/settings/list/users/1`, {
      server: false,
      credentials: "include",
      headers: { "Accept": "application/json" }
    }, "$jBbpVxZnCE")), __temp = await __temp, __restore(), __temp);
    const isCreating = ref(false);
    const activeId = ref(null);
    const isLoading = ref(false);
    const isDiscountOpen = ref(false);
    const getStatusLabel = (s) => {
      return {
        1: "Jarayonda",
        20: "Yetkazib berildi",
        5: "Bekor qilindi",
        2: "\u041D\u0435 \u0434\u043E\u0437\u0432\u043E\u043D"
      }[s] || s || "Noma'lum";
    };
    const formatPrice = (p) => {
      return p;
    };
    const getProductImage = (prod) => {
      var _a;
      if ((_a = prod == null ? void 0 : prod.main_image) == null ? void 0 : _a.link) return prod.main_image.link;
      if (typeof (prod == null ? void 0 : prod.main_image) === "string" && prod.main_image) return prod.main_image;
      if (typeof prod.image === "string" && prod.image) return prod.image;
      if (typeof prod.link === "string" && prod.link) return prod.link;
      const files = prod.files || prod.file;
      if (Array.isArray(files) && files.length > 0) return files[0].link || files[0].image || null;
      return null;
    };
    const form = reactive({
      discount_id: null,
      status: 1,
      user_id: null
    });
    const selectedCustomer = ref(null);
    const selectedProducts = ref([]);
    const customerQuery = ref("");
    const customerSearchResults = ref(null);
    const isCustomerSearching = ref(false);
    const productQuery = ref("");
    const productSearchResults = ref(null);
    const isProductSearching = ref(false);
    const calculatedTotal = computed(() => {
      var _a, _b;
      let subtotal = selectedProducts.value.reduce((sum, p) => sum + (Number(p.price) || 0), 0);
      if (form.discount_id) {
        const d = (_b = (_a = discountsResponse.value) == null ? void 0 : _a.data) == null ? void 0 : _b.find((x) => x.id === form.discount_id);
        if (d) {
          if (d.value_type === "percent") subtotal = subtotal - subtotal * (Number(d.value) / 100);
          else subtotal = subtotal - Number(d.value);
        }
      }
      return subtotal > 0 ? subtotal : 0;
    });
    const isUserOpen = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n;
      const _component_ClientOnly = ClientOnly;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex-1 w-full max-w-7xl flex flex-col gap-8" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`<div class="flex flex-col lg:flex-row gap-6 items-start"><div class="w-full lg:w-[350px] shrink-0 bg-gray-50 border border-gray-200 rounded-xl p-4 flex flex-col gap-4"><div class="flex items-center justify-between border-b border-gray-300 pb-3"><span class="text-sm font-bold text-gray-900">\u0421\u0434\u0435\u043B\u043A\u0438 (Bitimlar)</span></div>`);
      if (unref(pending)) _push(`<div class="text-gray-500 text-sm text-center py-4">\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0441\u0434\u0435\u043B\u043E\u043A...</div>`);
      else if (!((_b = (_a = unref(dealsResponse)) == null ? void 0 : _a.data) == null ? void 0 : _b.length)) _push(`<div class="text-gray-400 text-sm text-center py-4">\u0421\u0434\u0435\u043B\u043E\u043A \u043F\u043E\u043A\u0430 \u043D\u0435\u0442</div>`);
      else {
        _push(`<div class="flex flex-col gap-3 max-h-[800px] overflow-y-auto pr-1"><!--[-->`);
        ssrRenderList(((_c = unref(dealsResponse)) == null ? void 0 : _c.data) || [], (deal) => {
          _push(`<button class="${ssrRenderClass([
            "w-full flex flex-col p-4 rounded-xl border text-left transition-all shadow-sm",
            activeId.value === deal.id ? "ring-2 ring-[#1A3458]" : "",
            deal.status === 1 ? "bg-orange-100 border-orange-200 hover:bg-orange-200" : deal.status === 2 ? "bg-amber-100 border-amber-200 hover:bg-amber-200" : deal.status === 5 ? "bg-red-100 border-red-200 hover:bg-red-200" : deal.status === 20 ? "bg-blue-100 border-blue-200 hover:bg-blue-200" : "bg-[#EAF3F9] border-[#D0E2EF] hover:bg-[#e0edf6]"
          ])}"><div class="flex items-start justify-between mb-2"><span class="font-bold text-gray-900 text-base truncate pr-2">${ssrInterpolate(deal.user_name || "User")}</span><span class="font-bold text-gray-900 text-base">\u2116${ssrInterpolate(deal.id)}</span></div><div class="bg-white rounded-lg p-2.5 mb-3 border border-gray-100 shadow-sm flex flex-col gap-0.5"><span class="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">\u043D\u0430 \u0441\u0443\u043C\u043C\u0443:</span><span class="font-bold text-gray-900 text-base">${ssrInterpolate(formatPrice(deal.price))} so&#39;m</span></div><div class="flex flex-wrap items-center gap-2 mt-auto"><span class="bg-[#1A3458] text-white text-[11px] px-2.5 py-1 rounded-md font-medium">${ssrInterpolate((deal == null ? void 0 : deal.phone) || "N/A")}</span><span class="bg-[#1A3458] text-white text-[11px] px-2.5 py-1 rounded-md font-medium">${ssrInterpolate(getStatusLabel(deal.status))}</span></div></button>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(`</div><div class="flex-1 w-full bg-white border border-gray-200 rounded-xl p-6 shadow-sm relative">`);
      if (isCreating.value || activeId.value) {
        _push(`<div class="flex flex-col w-full"><div class="flex items-center justify-between mb-6"><h2 class="text-xl font-bold text-gray-900">Ma&#39;lumotlar `);
        if (activeId.value) _push(`<span class="text-gray-400 text-base">#${ssrInterpolate(activeId.value)}</span>`);
        else _push(`<!---->`);
        _push(`</h2><button class="text-sm text-gray-400 hover:text-red-500 transition-colors">\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C</button></div><div class="space-y-6"><div class="relative"><label class="block text-xs font-medium text-gray-500 mb-1.5">Xodimga biriktirish (Ixtiyoriy)</label><div class="${ssrRenderClass(["w-full px-4 py-2.5 rounded-lg text-sm flex items-center justify-between transition-colors shadow-sm relative z-10", "bg-[#1A3458] text-white cursor-pointer"])}"><span class="font-medium tracking-wide truncate pr-2">${ssrInterpolate(form.user_id ? ((_f = (_e = (_d = unref(usersResponse)) == null ? void 0 : _d.data) == null ? void 0 : _e.find((u) => u.id === form.user_id)) == null ? void 0 : _f.name) || ((_i = (_h = (_g = unref(usersResponse)) == null ? void 0 : _g.data) == null ? void 0 : _h.find((u) => u.id === form.user_id)) == null ? void 0 : _i.email) || "Xodim" : "O'zim (Avtomatik)")}</span><svg class="${ssrRenderClass(["w-4 h-4 transition-transform duration-200 shrink-0", isUserOpen.value ? "rotate-180" : ""])}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg></div>`);
        if (isUserOpen.value) {
          _push(`<div class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-50 max-h-60 overflow-y-auto"><div class="${ssrRenderClass([form.user_id === null ? "bg-gray-50 font-medium" : "", "px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"])}">O&#39;zim (Avtomatik)</div><!--[-->`);
          ssrRenderList(((_j = unref(usersResponse)) == null ? void 0 : _j.data) || [], (u) => {
            _push(`<div class="${ssrRenderClass([form.user_id === u.id ? "bg-gray-50 font-medium" : "", "px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"])}">${ssrInterpolate(u.name || u.email || "ID: " + u.id)}</div>`);
          });
          _push(`<!--]--></div>`);
        } else _push(`<!---->`);
        if (isUserOpen.value) _push(`<div class="fixed inset-0 z-40"></div>`);
        else _push(`<!---->`);
        _push(`</div><div class="flex flex-col gap-3 border-b border-gray-100 pb-6">`);
        if (isCreating.value && !selectedCustomer.value) {
          _push(`<div class="relative w-full"><label class="block text-xs font-medium text-gray-500 mb-1.5">Qidiruv (Mijoz ism yoki telefon raqami)</label><div class="relative"><input type="text"${ssrRenderAttr("value", customerQuery.value)} placeholder="Mijozni qidirish..." class="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-[#1A3458] text-sm">`);
          if (isCustomerSearching.value) _push(`<svg class="animate-spin h-4 w-4 text-[#1A3458] absolute right-3 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>`);
          else _push(`<!---->`);
          _push(`</div>`);
          if (customerQuery.value && customerSearchResults.value) {
            _push(`<div class="absolute top-full left-0 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 max-h-60 overflow-y-auto">`);
            if (customerSearchResults.value.length === 0 && !isCustomerSearching.value) _push(`<div class="p-3 text-sm text-gray-500 text-center">Ma&#39;lumot topilmadi</div>`);
            else _push(`<!---->`);
            _push(`<!--[-->`);
            ssrRenderList(customerSearchResults.value, (cust) => {
              _push(`<button class="w-full text-left p-3 hover:bg-gray-50 border-b border-gray-100 last:border-0 transition text-sm flex justify-between items-center"><span class="font-medium text-gray-800">${ssrInterpolate(cust.name)}</span><span class="text-gray-500 text-xs">${ssrInterpolate(cust.phone)}</span></button>`);
            });
            _push(`<!--]--></div>`);
          } else _push(`<!---->`);
          _push(`</div>`);
        } else _push(`<!---->`);
        if (selectedCustomer.value) {
          _push(`<div class="grid grid-cols-1 md:grid-cols-2 gap-4"><div><label class="block text-xs font-medium text-gray-500 mb-1.5">Ism Familiya</label><div class="w-full px-4 py-3 border border-gray-200 rounded-md bg-gray-50 text-sm flex justify-between items-center text-gray-900"><span class="font-medium">${ssrInterpolate(selectedCustomer.value.name)}</span>`);
          if (isCreating.value) _push(`<button class="text-xs text-[#1A3458] hover:underline">\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C</button>`);
          else _push(`<span class="text-xs text-green-600">\u0413\u043E\u0442\u043E\u0432\u043E</span>`);
          _push(`</div></div><div><label class="block text-xs font-medium text-gray-500 mb-1.5">Telefon raqam</label><div class="w-full px-4 py-3 border border-gray-200 rounded-md bg-gray-50 text-sm text-gray-900"><span class="font-medium">${ssrInterpolate(selectedCustomer.value.phone)}</span></div></div><div class="md:col-span-2"><label class="block text-xs font-medium text-gray-500 mb-1.5">Shahar / Manzil</label><div class="w-full px-4 py-3 border border-gray-200 rounded-md bg-gray-50 text-sm text-gray-900"><span class="font-medium">${ssrInterpolate(selectedCustomer.value.address || "Kiritilmagan")}</span></div></div></div>`);
        } else _push(`<!---->`);
        _push(`</div><div class="flex flex-col gap-4 border-b border-gray-100 pb-6">`);
        if (isCreating.value) {
          _push(`<div class="relative w-full"><label class="block text-xs font-medium text-gray-500 mb-1.5">Mahsulot qo&#39;shish (UID, Nomi, Modeli)</label><div class="relative"><input type="text"${ssrRenderAttr("value", productQuery.value)} placeholder="Mahsulot qidirish..." class="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-[#1A3458] text-sm">`);
          if (isProductSearching.value) _push(`<svg class="animate-spin h-4 w-4 text-[#1A3458] absolute right-3 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>`);
          else _push(`<!---->`);
          _push(`</div>`);
          if (productQuery.value && productSearchResults.value) {
            _push(`<div class="absolute top-full left-0 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 max-h-60 overflow-y-auto">`);
            if (productSearchResults.value.length === 0 && !isProductSearching.value) _push(`<div class="p-3 text-sm text-gray-500 text-center">Ma&#39;lumot topilmadi</div>`);
            else _push(`<!---->`);
            _push(`<!--[-->`);
            ssrRenderList(productSearchResults.value, (prod) => {
              _push(`<button class="w-full text-left p-3 hover:bg-gray-50 border-b border-gray-100 last:border-0 transition flex gap-3 items-center">`);
              if (getProductImage(prod)) _push(`<img${ssrRenderAttr("src", `${unref(baseUrl)}/storage/images/sm/${getProductImage(prod)}`)} class="w-10 h-10 object-cover rounded bg-gray-100">`);
              else _push(`<div class="w-10 h-10 bg-gray-100 rounded flex items-center justify-center text-gray-400 text-xs">img</div>`);
              _push(`<div class="flex-1 min-w-0"><div class="font-medium text-gray-800 text-sm truncate">${ssrInterpolate(prod.name_uz || prod.name_ru)} | Model: ${ssrInterpolate(prod.model_name_uz || prod.model_name_ru)}</div><div class="text-gray-400 text-[11px]">ID ${ssrInterpolate(prod.uid || prod.id)}</div></div><span class="text-[#1A3458] font-bold text-sm shrink-0">${ssrInterpolate(formatPrice(prod.price))} so&#39;m</span></button>`);
            });
            _push(`<!--]--></div>`);
          } else _push(`<!---->`);
          _push(`</div>`);
        } else _push(`<!---->`);
        if (selectedProducts.value.length > 0) {
          _push(`<div class="flex flex-col gap-3"><!--[-->`);
          ssrRenderList(selectedProducts.value, (prod, idx) => {
            _push(`<div class="w-full border border-gray-200 rounded-lg p-3 flex gap-4 items-center bg-gray-50 relative group">`);
            if (isCreating.value) _push(`<button class="absolute -top-2 -right-2 bg-red-100 text-red-600 w-6 h-6 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow hover:bg-red-200">\u2715</button>`);
            else _push(`<!---->`);
            if (getProductImage(prod)) _push(`<img${ssrRenderAttr("src", `${unref(baseUrl)}/storage/images/sm/${getProductImage(prod)}`)} class="w-16 h-16 object-cover rounded bg-white shadow-sm shrink-0">`);
            else _push(`<div class="w-16 h-16 bg-white shadow-sm rounded flex items-center justify-center text-gray-400 text-xs shrink-0">img</div>`);
            _push(`<div class="flex-1 min-w-0 flex flex-col justify-center"><div class="flex items-center gap-2"><span class="font-bold text-gray-900 text-sm truncate">${ssrInterpolate(prod.name_uz || prod.name_ru)} | Model: ${ssrInterpolate(prod.model_name_uz || prod.model_name_ru)}</span>`);
            if (prod.discount_percent) _push(`<span class="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold shrink-0">-${ssrInterpolate(prod.discount_percent)}%</span>`);
            else _push(`<!---->`);
            _push(`</div><span class="text-gray-400 text-[11px] mt-0.5">ID ${ssrInterpolate(prod.uid || prod.id)}</span></div><div class="text-right flex flex-col justify-center shrink-0"><span class="text-gray-400 text-[10px] uppercase tracking-wide">MAXSULOT NARXI</span>`);
            if (prod.old_price) _push(`<span class="text-gray-400 text-xs line-through">${ssrInterpolate(formatPrice(prod.old_price))} so&#39;m</span>`);
            else _push(`<!---->`);
            _push(`<span class="font-bold text-gray-900 text-sm">${ssrInterpolate(formatPrice(prod.price))} so&#39;m</span></div></div>`);
          });
          _push(`<!--]--></div>`);
        } else _push(`<!---->`);
        _push(`</div><div class="flex flex-col gap-2 border-b border-gray-100 pb-6"><label class="block text-xs font-medium text-gray-500 mb-1">Buyurtma holati</label><div class="grid grid-cols-1 md:grid-cols-4 gap-3"><button class="${ssrRenderClass(["w-full flex items-center justify-between px-4 py-2.5 border rounded-lg text-sm transition", form.status === 1 ? "border-[#1A3458] text-[#1A3458] font-medium shadow-sm bg-blue-50/30" : "border-gray-200 text-gray-600 hover:bg-gray-50"])}"> Jarayonda <div class="${ssrRenderClass(["w-4 h-4 rounded flex items-center justify-center", form.status === 1 ? "bg-[#1A3458]" : "bg-gray-200"])}">`);
        if (form.status === 1) _push(`<svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>`);
        else _push(`<!---->`);
        _push(`</div></button><button class="${ssrRenderClass(["w-full flex items-center justify-between px-4 py-2.5 border rounded-lg text-sm transition", form.status === 20 ? "border-[#1A3458] text-[#1A3458] font-medium shadow-sm bg-blue-50/30" : "border-gray-200 text-gray-600 hover:bg-gray-50"])}"> Yetkazib berildi <div class="${ssrRenderClass(["w-4 h-4 rounded flex items-center justify-center", form.status === 20 ? "bg-[#1A3458]" : "bg-gray-200"])}">`);
        if (form.status === 20) _push(`<svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>`);
        else _push(`<!---->`);
        _push(`</div></button><button class="${ssrRenderClass(["w-full flex items-center justify-between px-4 py-2.5 border rounded-lg text-sm transition", form.status === 5 ? "border-[#1A3458] text-[#1A3458] font-medium shadow-sm bg-blue-50/30" : "border-gray-200 text-gray-600 hover:bg-gray-50"])}"> Bekor qilindi <div class="${ssrRenderClass(["w-4 h-4 rounded flex items-center justify-center", form.status === 5 ? "bg-[#1A3458]" : "bg-gray-200"])}">`);
        if (form.status === 5) _push(`<svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>`);
        else _push(`<!---->`);
        _push(`</div></button><button class="${ssrRenderClass(["w-full flex items-center justify-between px-4 py-2.5 border rounded-lg text-sm transition", form.status === 2 ? "border-[#1A3458] text-[#1A3458] font-medium shadow-sm bg-blue-50/30" : "border-gray-200 text-gray-600 hover:bg-gray-50"])}"> \u041D\u0435 \u0434\u043E\u0437\u0432\u043E\u043D <div class="${ssrRenderClass(["w-4 h-4 rounded flex items-center justify-center", form.status === 2 ? "bg-[#1A3458]" : "bg-gray-200"])}">`);
        if (form.status === 2) _push(`<svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>`);
        else _push(`<!---->`);
        _push(`</div></button></div></div><div class="grid grid-cols-1 md:grid-cols-2 gap-4"><div><label class="block text-xs font-medium text-gray-500 mb-1.5">Narxi, so&#39;m</label><div class="w-full px-4 py-2.5 border-2 border-[#1A3458] rounded-md text-sm text-[#1A3458] font-bold flex justify-between items-center bg-white shadow-[0_0_0_2px_rgba(26,52,88,0.1)]"><span>${ssrInterpolate(formatPrice(calculatedTotal.value))} so&#39;m</span><span class="text-xs text-[#1A3458] font-medium">\u0413\u043E\u0442\u043E\u0432\u043E</span></div></div><div class="relative"><label class="block text-xs font-medium text-gray-500 mb-1.5">Chegirma</label><div class="${ssrRenderClass(["w-full px-4 py-2.5 rounded-lg text-sm flex items-center justify-between transition-colors shadow-sm relative z-10", "bg-[#1A3458] text-white cursor-pointer"])}"><span class="font-medium tracking-wide truncate pr-2">${ssrInterpolate(form.discount_id ? ((_m = (_l = (_k = unref(discountsResponse)) == null ? void 0 : _k.data) == null ? void 0 : _l.find((d) => d.id === form.discount_id)) == null ? void 0 : _m.name_uz) || "Chegirma" : "Chegirmasiz")}</span><svg class="${ssrRenderClass(["w-4 h-4 transition-transform duration-200 shrink-0", isDiscountOpen.value ? "rotate-180" : ""])}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg></div>`);
        if (isDiscountOpen.value) {
          _push(`<div class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-50 max-h-60 overflow-y-auto"><div class="${ssrRenderClass([form.discount_id === null ? "bg-gray-50 font-medium" : "", "px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"])}">Chegirmasiz</div><!--[-->`);
          ssrRenderList(((_n = unref(discountsResponse)) == null ? void 0 : _n.data) || [], (d) => {
            _push(`<div class="${ssrRenderClass([form.discount_id === d.id ? "bg-gray-50 font-medium" : "", "px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"])}">${ssrInterpolate(d.name_uz || d.name_ru)} (${ssrInterpolate(d.value)}${ssrInterpolate(d.value_type === "percent" ? "%" : " UZS")}) </div>`);
          });
          _push(`<!--]--></div>`);
        } else _push(`<!---->`);
        if (isDiscountOpen.value) _push(`<div class="fixed inset-0 z-40"></div>`);
        else _push(`<!---->`);
        _push(`</div></div><div class="pt-6 flex flex-col md:flex-row gap-3">`);
        if (isCreating.value || activeId.value) {
          _push(`<button type="button"${ssrIncludeBooleanAttr(isLoading.value || !selectedCustomer.value || selectedProducts.value.length === 0) ? " disabled" : ""} class="bg-[#1A3458] text-white px-6 py-2.5 rounded-md shadow-sm hover:bg-[#2a4165] transition font-medium flex items-center justify-center gap-2.5 disabled:opacity-50 cursor-pointer flex-1 md:flex-none"><span>\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0441\u0434\u0435\u043B\u043A\u0443</span>`);
          if (isLoading.value) _push(`<svg class="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>`);
          else _push(`<!---->`);
          _push(`</button>`);
        } else _push(`<!---->`);
        if (!isCreating.value && activeId.value) _push(`<button type="button"${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="bg-red-100 text-red-600 px-6 py-2.5 rounded-md shadow-sm hover:bg-red-200 transition font-medium flex items-center justify-center disabled:opacity-70 flex-1 md:flex-none"> \u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0441\u0434\u0435\u043B\u043A\u0443 </button>`);
        else _push(`<!---->`);
        _push(`</div></div></div>`);
      } else _push(`<!---->`);
      if (!isCreating.value && !activeId.value) _push(`<div class="flex flex-col items-center justify-center py-20 text-gray-400"><svg class="w-16 h-16 mb-4 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg><p class="text-sm">Bitim tafsilotlarini ko&#39;rish uchun chapdagi ro&#39;yxatdan tanlang<br>yoki yangi bitim yarating.</p></div>`);
      else _push(`<!---->`);
      _push(`</div></div></div>`);
    };
  }
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/deals.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=deals-Bm9NodkH.mjs.map
