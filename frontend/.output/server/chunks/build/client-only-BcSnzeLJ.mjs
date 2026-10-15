import { j as sanitizeTag } from '../virtual/entry.mjs';
import { defineComponent, shallowRef, getCurrentInstance, provide, cloneVNode, h, createElementBlock } from 'vue';

defineComponent({
  name: "ServerPlaceholder",
  render() {
    return createElementBlock("div");
  }
});
var clientOnlySymbol = /* @__PURE__ */ Symbol.for("nuxt:client-only");
var ClientOnly = defineComponent({
  name: "ClientOnly",
  inheritAttrs: false,
  props: [
    "fallback",
    "placeholder",
    "placeholderTag",
    "fallbackTag"
  ],
  setup(props, { slots, attrs }) {
    const mounted = shallowRef(false);
    const vm = getCurrentInstance();
    if (vm) vm._nuxtClientOnly = true;
    provide(clientOnlySymbol, true);
    return () => {
      var _a;
      if (mounted.value) {
        const vnodes = (_a = slots.default) == null ? void 0 : _a.call(slots);
        if (vnodes && vnodes.length === 1) return [cloneVNode(vnodes[0], attrs)];
        return vnodes;
      }
      const slot = slots.fallback || slots.placeholder;
      if (slot) return h(slot);
      const fallbackStr = props.fallback || props.placeholder || "";
      const fallbackTag = sanitizeTag(props.fallbackTag || props.placeholderTag, "span");
      return createElementBlock(fallbackTag, attrs, fallbackStr);
    };
  }
});

export { ClientOnly as C };
//# sourceMappingURL=client-only-BcSnzeLJ.mjs.map
