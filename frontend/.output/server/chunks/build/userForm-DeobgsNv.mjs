import { C as ClientOnly } from './client-only-BcSnzeLJ.mjs';
import { u as useAuth } from './authElements-BtGioBWZ.mjs';
import { u as useLoading } from './useLoading-C5UUi4IH.mjs';
import { ref, reactive, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderClass, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderDynamicModel, ssrRenderList, ssrLooseEqual, ssrRenderComponent } from 'vue/server-renderer';

var _sfc_main = {
  __name: "UserForm",
  __ssrInlineRender: true,
  props: {
    userId: {
      type: Number,
      default: null
    },
    isProfile: {
      type: Boolean,
      default: false
    },
    isCreate: {
      type: Boolean,
      default: false
    }
  },
  emits: ["created"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    useAuth();
    useLoading();
    ref(null);
    const previewUrl = ref(null);
    const isLoading = ref(false);
    ref(null);
    const isEditing = reactive({
      name: props.isCreate,
      username: props.isCreate,
      phone: props.isCreate,
      password: props.isCreate,
      sort: props.isCreate,
      view_id: props.isCreate,
      email: props.isCreate
    });
    ref(null);
    ref(null);
    ref(null);
    ref(null);
    ref(null);
    ref(null);
    ref(null);
    const rolesData = ref([]);
    const positionsData = ref([]);
    const form = reactive({
      id: null,
      name: "",
      username: "",
      phone: "",
      password: "",
      status: 1,
      role_id: null,
      position_id: null,
      platform_id: null,
      sort: 10,
      email: "",
      view_id: null,
      avatar: null
    });
    const isStatusOpen = ref(false);
    const isRoleOpen = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      const _component_ClientOnly = ClientOnly;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex-1 max-w-5xl w-full" }, _attrs))}><div class="flex justify-between items-center mb-6"><h2 class="text-lg font-bold text-gray-800"> #Networks ${ssrInterpolate(form.id ? "(ID: " + form.id + ")" : "(\u041D\u043E\u0432\u044B\u0439 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C)")}</h2><span class="${ssrRenderClass([form.status === 1 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700", "px-3 py-1 rounded-full text-xs font-semibold"])}">${ssrInterpolate(form.status === 1 ? "\u0410\u043A\u0442\u0438\u0432\u0435\u043D" : "\u041D\u0435\u0430\u043A\u0442\u0438\u0432\u0435\u043D")}</span></div><div class="flex flex-col md:flex-row gap-8 md:gap-10"><div class="mx-auto md:mx-0 w-[200px] h-[200px] md:w-[280px] md:h-[280px] shrink-0 relative"><div class="w-full h-full bg-[#557298] rounded-xl flex items-center justify-center shadow-inner border border-[#4a6b8c] cursor-pointer hover:bg-[#4a6b8c] transition relative overflow-hidden group"><input type="file" class="hidden" accept="image/*">`);
      if (previewUrl.value) _push(`<div class="w-full h-full relative"><img${ssrRenderAttr("src", previewUrl.value)} class="w-full h-full object-cover" alt="Avatar Preview"><div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200"><button type="button" class="absolute top-[2px] right-[2px] bg-red-500 hover:bg-red-600 text-white p-1 rounded-md transition-colors shadow-sm" title="\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435"><svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg></button></div></div>`);
      else _push(`<div class="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white/30 flex items-center justify-center group-hover:scale-105 transition-transform"><svg class="w-12 h-12 md:w-16 md:h-16 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg></div>`);
      _push(`</div></div><div class="flex-1 space-y-5 md:space-y-4 w-full"><div class="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-4"><div><label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">\u0418\u043C\u044F \u0444\u0430\u043C\u0438\u043B\u0438\u044F</label><div class="relative w-full"><input type="text"${ssrRenderAttr("value", form.name)}${ssrIncludeBooleanAttr(!isEditing.name) ? " readonly" : ""} class="${ssrRenderClass(["w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm", isEditing.name && !props.isCreate ? "border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900" : props.isCreate ? "border-gray-300 bg-white text-gray-900" : "border-gray-300 bg-white text-gray-700 cursor-default"])}"><button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">${ssrInterpolate(isEditing.name ? "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C" : "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C")}</button></div></div><div><label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">\u041B\u043E\u0433\u0438\u043D (Username)</label><div class="relative w-full"><input type="text"${ssrRenderAttr("value", form.username)}${ssrIncludeBooleanAttr(!isEditing.username) ? " readonly" : ""} class="${ssrRenderClass(["w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm", isEditing.username && !props.isCreate ? "border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900" : props.isCreate ? "border-gray-300 bg-white text-gray-900" : "border-gray-300 bg-white text-gray-700 cursor-default"])}"><button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">${ssrInterpolate(isEditing.username ? "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C" : "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C")}</button></div></div><div><label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">\u041D\u043E\u043C\u0435\u0440 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430</label><div class="relative w-full"><input type="text"${ssrRenderAttr("value", form.phone)}${ssrIncludeBooleanAttr(!isEditing.phone) ? " readonly" : ""} class="${ssrRenderClass(["w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm", isEditing.phone && !props.isCreate ? "border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900" : props.isCreate ? "border-gray-300 bg-white text-gray-900" : "border-gray-300 bg-white text-gray-700 cursor-default"])}"><button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">${ssrInterpolate(isEditing.phone ? "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C" : "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C")}</button></div></div><div><label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">\u041F\u0430\u0440\u043E\u043B\u044C</label><div class="relative w-full"><input${ssrRenderAttr("type", isEditing.password ? "text" : "password")}${ssrRenderDynamicModel(isEditing.password ? "text" : "password", form.password, null)} autocomplete="new-password"${ssrIncludeBooleanAttr(!isEditing.password) ? " readonly" : ""} class="${ssrRenderClass(["w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm", isEditing.password && !props.isCreate ? "border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900" : props.isCreate ? "border-gray-300 bg-white text-gray-900" : "border-gray-300 bg-white text-gray-700 cursor-default"])}"><button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">${ssrInterpolate(isEditing.password ? "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C" : "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C")}</button></div></div></div><div class="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-4 pt-2"><div><label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">View ID</label><div class="relative w-full"><input type="text"${ssrRenderAttr("value", form.view_id)}${ssrIncludeBooleanAttr(!isEditing.view_id) ? " readonly" : ""} class="${ssrRenderClass(["w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm", isEditing.view_id && !props.isCreate ? "border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900" : props.isCreate ? "border-gray-300 bg-white text-gray-900" : "border-gray-300 bg-white text-gray-700 cursor-default"])}"><button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">${ssrInterpolate(isEditing.view_id ? "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C" : "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C")}</button></div></div><div class="relative"><label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">\u0421\u0442\u0430\u0442\u0443\u0441</label><div class="w-full px-4 py-2.5 bg-[#1A3458] text-white rounded-lg text-sm flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm relative z-50"><span class="font-medium tracking-wide truncate pr-2">${ssrInterpolate(form.status === 1 ? "\u0410\u043A\u0442\u0438\u0432\u0435\u043D" : "\u041D\u0435\u0430\u043A\u0442\u0438\u0432\u0435\u043D")}</span><svg class="${ssrRenderClass(["w-4 h-4 transition-transform duration-200 shrink-0", isStatusOpen.value ? "rotate-180" : ""])}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg></div>`);
      if (isStatusOpen.value) _push(`<div class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-[60]"><div class="${ssrRenderClass([form.status === 1 ? "bg-gray-50 font-medium" : "", "px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"])}"> \u0410\u043A\u0442\u0438\u0432\u0435\u043D </div><div class="${ssrRenderClass([form.status === 0 ? "bg-gray-50 font-medium" : "", "px-5 py-2.5 text-sm text-[#E02424] hover:bg-gray-50 cursor-pointer transition-colors"])}"> \u041D\u0435\u0430\u043A\u0442\u0438\u0432\u0435\u043D </div></div>`);
      else _push(`<!---->`);
      if (isStatusOpen.value) _push(`<div class="fixed inset-0 z-40"></div>`);
      else _push(`<!---->`);
      _push(`</div><div class="relative"><label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">\u0420\u043E\u043B\u044C (Role)</label><div class="w-full px-4 py-2.5 bg-[#1A3458] text-white rounded-lg text-sm flex items-center justify-between cursor-pointer transition-colors hover:bg-[#2a4165] shadow-sm relative z-50"><span class="font-medium tracking-wide truncate pr-2">${ssrInterpolate(((_b = (_a = rolesData.value) == null ? void 0 : _a.find((r) => r.id === form.role_id)) == null ? void 0 : _b.name) || "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0440\u043E\u043B\u044C")}</span><svg class="${ssrRenderClass(["w-4 h-4 transition-transform duration-200 shrink-0", isRoleOpen.value ? "rotate-180" : ""])}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg></div>`);
      if (isRoleOpen.value) {
        _push(`<div class="absolute top-full left-0 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] py-2 z-[60] max-h-[250px] overflow-y-auto"><!--[-->`);
        ssrRenderList(rolesData.value, (role) => {
          _push(`<div class="${ssrRenderClass([form.role_id === role.id ? "bg-gray-50 font-medium" : "", "px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"])}">${ssrInterpolate(role.name)}</div>`);
        });
        _push(`<!--]--></div>`);
      } else _push(`<!---->`);
      if (isRoleOpen.value) _push(`<div class="fixed inset-0 z-40"></div>`);
      else _push(`<!---->`);
      _push(`</div></div><div class="pt-2 grid grid-cols-1 md:grid-cols-1 gap-5 md:gap-4 w-full"><div class="w-full flex flex-col md:col-span-2"><label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">\u0414\u043E\u043B\u0436\u043D\u043E\u0441\u0442\u044C (Position)</label><div class="grid grid-cols-2 w-full gap-2"><!--[-->`);
      ssrRenderList(positionsData.value, (pos) => {
        _push(`<label${ssrRenderAttr("title", pos.name_ru)} class="w-full flex items-center justify-between gap-2 border border-gray-300 rounded-md px-4 py-2.5 bg-white cursor-pointer hover:border-gray-400 transition min-w-0"><input type="radio"${ssrIncludeBooleanAttr(ssrLooseEqual(form.position_id, pos.id)) ? " checked" : ""}${ssrRenderAttr("value", pos.id)} class="hidden peer"><span class="text-sm text-gray-800 truncate">${ssrInterpolate(pos.name_ru)}</span><div class="w-4 h-4 shrink-0 rounded-sm bg-gray-200 flex items-center justify-center peer-checked:bg-[#557298] transition-colors">`);
        if (form.position_id === pos.id) _push(`<svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>`);
        else _push(`<!---->`);
        _push(`</div></label>`);
      });
      _push(`<!--]--></div></div><div class="w-full flex flex-col"><label class="block text-xs font-medium text-[#1A3458] mb-1.5 ml-1">Email</label><div class="relative w-full"><input type="text"${ssrRenderAttr("value", form.email)}${ssrIncludeBooleanAttr(!isEditing.email) ? " readonly" : ""} class="${ssrRenderClass(["w-full px-4 py-2.5 border rounded-md transition-colors pr-24 focus:outline-none text-sm", isEditing.email && !props.isCreate ? "border-[#1A3458] bg-white ring-1 ring-[#1A3458] text-gray-900" : props.isCreate ? "border-gray-300 bg-white text-gray-900" : "border-gray-300 bg-white text-gray-700 cursor-default"])}"><button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600 transition">${ssrInterpolate(isEditing.email ? "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C" : "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C")}</button></div></div></div>`);
      if (!__props.isProfile) {
        _push(`<div class="pt-2"><button type="button"${ssrIncludeBooleanAttr(isLoading.value) ? " disabled" : ""} class="bg-[#1A3458] text-white px-6 py-2.5 rounded-md shadow-sm hover:bg-[#2a4165] transition w-full md:w-auto font-medium flex items-center justify-center gap-2.5 disabled:opacity-70 cursor-pointer"><span>${ssrInterpolate(props.isCreate ? "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F" : "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F")}</span>`);
        if (isLoading.value) _push(`<svg class="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>`);
        else _push(`<!---->`);
        _push(`</button></div>`);
      } else _push(`<!---->`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</div></div></div>`);
    };
  }
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/userForm.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=userForm-DeobgsNv.mjs.map
