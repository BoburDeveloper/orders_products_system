import { s as stateDiagnostics, b as useNuxtApp } from '../virtual/entry.mjs';
import { toRef, isRef } from 'vue';

var useStateKeyPrefix = "$s";
function useState(...args) {
  var _a, _b;
  const autoKey = typeof args[args.length - 1] === "string" ? args.pop() : void 0;
  if (typeof args[0] !== "string") args.unshift(autoKey);
  const [_key, init] = args;
  if (!_key || typeof _key !== "string") throw stateDiagnostics.NUXT_E7009({ key: _key });
  if (init !== void 0 && typeof init !== "function") throw stateDiagnostics.NUXT_E7007({ type: typeof init });
  const key = useStateKeyPrefix + _key;
  const nuxtApp = useNuxtApp();
  const state = toRef(nuxtApp.payload.state, key);
  if (init) (_b = (_a = nuxtApp._state)[key]) != null ? _b : _a[key] = { _default: init };
  if (state.value === void 0 && init) {
    const initialValue = init();
    if (isRef(initialValue)) {
      nuxtApp.payload.state[key] = initialValue;
      return initialValue;
    }
    state.value = initialValue;
  }
  return state;
}
var useWarehouse = () => {
  const priceFrom = useState("wh-price-from", () => "");
  const priceTo = useState("wh-price-to", () => "");
  const categories = useState("wh-categories", () => [
    {
      name: "Yotoq xona mebellari",
      isOpen: false,
      subcategories: [
        "Krovat",
        "Shkaf",
        "Tumba"
      ]
    },
    {
      name: "Oshxona mebellari",
      isOpen: true,
      subcategories: ["\u0421\u0442\u043E\u043B", "\u0421\u0442\u0443\u043B"]
    },
    {
      name: "Mehmon xona mebellari",
      isOpen: false,
      subcategories: ["Divan", "Kreslo"]
    },
    {
      name: "Ofis mebellari",
      isOpen: false,
      subcategories: [
        "Stol",
        "Kreslo",
        "Shkaf"
      ]
    },
    {
      name: "Bolalar xonasi mebellari",
      isOpen: false,
      subcategories: ["Krovat", "Stol"]
    }
  ]);
  const toggleCategory = (cat) => {
    cat.isOpen = !cat.isOpen;
  };
  return {
    priceFrom,
    priceTo,
    categories,
    toggleCategory
  };
};

export { useWarehouse as u };
//# sourceMappingURL=useWarehouse-DI0mFE0l.mjs.map
