import { ref, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';

var _sfc_main = {
  __name: "integrations",
  __ssrInlineRender: true,
  setup(__props) {
    const networks = ref([
      "Instagram",
      "Facebook",
      "Website",
      "Telegram",
      "Influencer"
    ]);
    const integrations = ref([
      "integration_1",
      "integration_2",
      "integration_3",
      "integration_4",
      "integration_5"
    ]);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex-1 w-full max-w-5xl flex flex-col gap-8" }, _attrs))}><div><h2 class="text-lg font-bold text-gray-900 mb-3">#Networks</h2><div class="border border-gray-200 rounded-lg bg-white overflow-hidden shadow-sm"><!--[-->`);
      ssrRenderList(networks.value, (item, index) => {
        _push(`<div class="flex items-center justify-between px-5 py-3.5 border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition-colors"><span class="text-sm text-gray-800">${ssrInterpolate(item)}</span><button class="text-sm text-gray-400 hover:text-[#1A3458] transition-colors focus:outline-none"> \u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C </button></div>`);
      });
      _push(`<!--]--></div></div><div><h2 class="text-lg font-bold text-gray-900 mb-3">#Integration</h2><div class="border border-gray-200 rounded-lg bg-white overflow-hidden shadow-sm"><!--[-->`);
      ssrRenderList(integrations.value, (item, index) => {
        _push(`<div class="flex items-center justify-between px-5 py-3.5 border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition-colors"><span class="text-sm text-gray-800">${ssrInterpolate(item)}</span><button class="text-sm text-gray-400 hover:text-[#1A3458] transition-colors focus:outline-none"> \u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C </button></div>`);
      });
      _push(`<!--]--></div></div></div>`);
    };
  }
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/integrations.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=integrations-BeWFDenB.mjs.map
