import { a as useRuntimeConfig, $ as $fetch$1$1, n as navigateTo, b as useNuxtApp } from '../virtual/entry.mjs';
import { ref, customRef } from 'vue';
import { q as klona, t as getRequestHeader, v as isEqual, x as setCookie, y as getCookie, z as deleteCookie } from '../nitro/nitro.mjs';

function endIndex(str, min, len) {
	const index = str.indexOf(";", min);
	return index === -1 ? len : index;
}
function eqIndex(str, min, max) {
	const index = str.indexOf("=", min);
	return index < max ? index : -1;
}
function valueSlice(str, min, max) {
	if (min === max) return "";
	let start = min;
	let end = max;
	do {
		const code = str.charCodeAt(start);
		if (code !== 32 && code !== 9) break;
	} while (++start < end);
	while (end > start) {
		const code = str.charCodeAt(end - 1);
		if (code !== 32 && code !== 9) break;
		end--;
	}
	return str.slice(start, end);
}
const NullObject = /* @__PURE__ */ (() => {
	const C = function() {};
	C.prototype = Object.create(null);
	return C;
})();
function parse(str, options) {
	const obj = new NullObject();
	const len = str.length;
	if (len < 2) return obj;
	const dec = options?.decode || decode;
	const allowMultiple = options?.allowMultiple || false;
	let index = 0;
	do {
		const eqIdx = eqIndex(str, index, len);
		if (eqIdx === -1) break;
		const endIdx = endIndex(str, index, len);
		if (eqIdx > endIdx) {
			index = str.lastIndexOf(";", eqIdx - 1) + 1;
			continue;
		}
		const key = valueSlice(str, index, eqIdx);
		if (options?.filter && !options.filter(key)) {
			index = endIdx + 1;
			continue;
		}
		const val = dec(valueSlice(str, eqIdx + 1, endIdx));
		if (allowMultiple) {
			const existing = obj[key];
			if (existing === void 0) obj[key] = val;
			else if (Array.isArray(existing)) existing.push(val);
			else obj[key] = [existing, val];
		} else if (obj[key] === void 0) obj[key] = val;
		index = endIdx + 1;
	} while (index < len);
	return obj;
}
function decode(str) {
	if (!str.includes("%")) return str;
	try {
		return decodeURIComponent(str);
	} catch {
		return str;
	}
}

var $fetch$1 = $fetch$1$1;
function useRequestEvent(nuxtApp) {
  var _a;
  nuxtApp || (nuxtApp = useNuxtApp());
  return (_a = nuxtApp.ssrContext) == null ? void 0 : _a.event;
}
function useRequestFetch() {
  var _a;
  return ((_a = useRequestEvent()) == null ? void 0 : _a.$fetch) || $fetch$1;
}
function parseCookieValue(value) {
  if (value === "undefined") return;
  try {
    const parsed = JSON.parse(value);
    if (typeof parsed === "number" && String(parsed) !== value) return value;
    return parsed;
  } catch {
    return value;
  }
}
var CookieDefaults = {
  path: "/",
  watch: true,
  decode: (val) => val ? parseCookieValue(decodeURIComponent(val)) : val,
  encode: (val) => {
    if (typeof val !== "string" || val === "undefined") return encodeURIComponent(JSON.stringify(val));
    try {
      if (typeof JSON.parse(val) !== "string") return encodeURIComponent(JSON.stringify(val));
    } catch {
    }
    return encodeURIComponent(val);
  },
  refresh: false
};
function useCookie(name, _opts) {
  var _a, _b, _c;
  const opts = {
    ...CookieDefaults,
    ..._opts
  };
  (_a = opts.filter) != null ? _a : opts.filter = (key) => key === name;
  const cookies = readRawCookies(opts) || {};
  let delay;
  if (opts.maxAge !== void 0) delay = opts.maxAge * 1e3;
  else if (opts.expires) delay = opts.expires.getTime() - Date.now();
  const cookie = cookieServerRef(name, klona(delay !== void 0 && delay <= 0 ? void 0 : (_c = cookies[name]) != null ? _c : (_b = opts.default) == null ? void 0 : _b.call(opts)));
  {
    const nuxtApp = useNuxtApp();
    const writeFinalCookieValue = () => {
      const valueIsSame = isEqual(cookie.value, cookies[name]);
      if (opts.readonly || valueIsSame && !opts.refresh) return;
      nuxtApp._cookiesChanged || (nuxtApp._cookiesChanged = {});
      if (valueIsSame && opts.refresh && !nuxtApp._cookiesChanged[name]) return;
      nuxtApp._cookies || (nuxtApp._cookies = {});
      if (name in nuxtApp._cookies) {
        if (isEqual(cookie.value, nuxtApp._cookies[name])) return;
      }
      nuxtApp._cookies[name] = cookie.value;
      const encoded = cookie.value === null || cookie.value === void 0 ? void 0 : opts.encode(cookie.value);
      writeServerCookie(useRequestEvent(nuxtApp), name, encoded, opts);
    };
    const unhook = nuxtApp.hooks.hookOnce("app:rendered", writeFinalCookieValue);
    nuxtApp.hooks.hookOnce("app:error", () => {
      unhook();
      return writeFinalCookieValue();
    });
  }
  return cookie;
}
function readRawCookies(opts = {}) {
  return parse(getRequestHeader(useRequestEvent(), "cookie") || "", opts);
}
var identityEncode = (val) => val;
function toSerializeOptions(opts) {
  const { encode: _encode, decode: _decode, ...rest } = opts;
  return {
    ...rest,
    encode: identityEncode
  };
}
function writeServerCookie(event, name, value, opts = {}) {
  if (event) {
    const serializeOpts = toSerializeOptions(opts);
    if (value !== void 0) return setCookie(event, name, value, serializeOpts);
    if (getCookie(event, name) !== void 0) return deleteCookie(event, name, serializeOpts);
  }
}
function cookieServerRef(name, value) {
  const internalRef = ref(value);
  const nuxtApp = useNuxtApp();
  return customRef((track, trigger) => {
    return {
      get() {
        track();
        return internalRef.value;
      },
      set(newValue) {
        nuxtApp._cookiesChanged || (nuxtApp._cookiesChanged = {});
        nuxtApp._cookiesChanged[name] = true;
        internalRef.value = newValue;
        trigger();
      }
    };
  });
}
var useAuth = () => {
  const baseUrl = useRuntimeConfig().public.baseUrl;
  const logout = async () => {
    try {
      const csrfToken = useCookie("XSRF-TOKEN").value;
      await $fetch$1$1(`${baseUrl}/logout`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Accept": "application/json",
          "X-XSRF-TOKEN": csrfToken
        }
      });
      navigateTo("/login");
    } catch (error) {
      console.error("Chiqishda xatolik:", error);
    }
  };
  return {
    baseUrl,
    logout
  };
};

export { useCookie as a, useRequestFetch as b, useAuth as u };
//# sourceMappingURL=authElements-BtGioBWZ.mjs.map
