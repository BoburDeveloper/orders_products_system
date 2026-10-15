import { c as appDiagnostics, b as useNuxtApp, e as asyncDataDefaults, f as fetchDefaults, p as prodReporters, g as docsBase, $ as $fetch$1$1, h as createError$1 } from '../virtual/entry.mjs';
import { b as useRequestFetch } from './authElements-BtGioBWZ.mjs';
import { defineProdDiagnostics } from 'nostics';
import { isRef, computed, toValue, getCurrentInstance, onServerPrefetch, reactive, ref, shallowRef, nextTick, unref, toRef, queuePostFlushCb } from 'vue';
import { isPlainObject } from '@vue/shared';
import { fnv1a64Base36 } from 'fnv1a-64';
import { identify } from 'object-identity';

function hashKey(value) {
  return fnv1a64Base36(identify(value));
}
function defineKeyedFunctionFactory(factory) {
  const placeholder = function() {
    throw appDiagnostics.NUXT_E1007({ name: factory.name });
  };
  return Object.defineProperty(placeholder, "__nuxt_factory", {
    enumerable: false,
    get: () => factory.factory
  });
}
var dataDiagnostics = /* @__PURE__ */ defineProdDiagnostics({
  docsBase,
  reporters: prodReporters
});
function debounceTick(fn, options = {}) {
  let leadingValue;
  let active = false;
  let resolveList = [];
  let currentPromise;
  let trailingArgs;
  const applyFn = (_this, args) => {
    const promise = _applyPromised(fn, _this, args);
    currentPromise = promise;
    promise.finally(() => {
      currentPromise = void 0;
      if (trailingArgs && !active) {
        const args2 = trailingArgs;
        trailingArgs = void 0;
        applyFn(_this, args2);
      }
    });
    return promise;
  };
  return function(...args) {
    trailingArgs = args;
    if (currentPromise) return currentPromise;
    return new Promise((resolve) => {
      const shouldCallNow = options.leading && !active;
      if (!active) {
        active = true;
        queuePostFlushCb(() => {
          active = false;
          const flushArgs = trailingArgs != null ? trailingArgs : args;
          trailingArgs = void 0;
          const promise = options.leading ? leadingValue : applyFn(this, flushArgs);
          for (const _resolve of resolveList) _resolve(promise);
          resolveList = [];
        });
      }
      if (shouldCallNow) {
        leadingValue = applyFn(this, args);
        resolve(leadingValue);
      } else resolveList.push(resolve);
    });
  };
}
async function _applyPromised(fn, _this, args) {
  return await fn.apply(_this, args);
}
var createUseAsyncData = defineKeyedFunctionFactory({
  name: "createUseAsyncData",
  factory(options = {}) {
    function useAsyncData2(...args) {
      var _a, _b, _c, _d, _e, _f, _g, _h;
      const autoKey = typeof args[args.length - 1] === "string" ? args.pop() : void 0;
      if (_isAutoKeyNeeded(args[0], args[1])) args.unshift(autoKey);
      let [_key, _handler, opts = {}] = args;
      const key = isRef(_key) || typeof _key === "function" ? computed(() => toValue(_key)) : { value: _key };
      if (!key.value || typeof key.value !== "string") throw dataDiagnostics.NUXT_E3008();
      if (typeof _handler !== "function") throw dataDiagnostics.NUXT_E3009();
      const shouldFactoryOptionsOverride = typeof options === "function";
      const nuxtApp = useNuxtApp();
      const factoryOptions = shouldFactoryOptionsOverride ? options(opts) : options;
      if (!shouldFactoryOptionsOverride) for (const key2 in factoryOptions) {
        if (factoryOptions[key2] === void 0) continue;
        if (opts[key2] !== void 0) continue;
        opts[key2] = factoryOptions[key2];
      }
      (_a = opts.server) != null ? _a : opts.server = true;
      (_b = opts.default) != null ? _b : opts.default = getDefault;
      (_c = opts.getCachedData) != null ? _c : opts.getCachedData = getDefaultCachedData;
      (_d = opts.lazy) != null ? _d : opts.lazy = false;
      (_e = opts.immediate) != null ? _e : opts.immediate = true;
      (_f = opts.deep) != null ? _f : opts.deep = asyncDataDefaults.deep;
      (_g = opts.dedupe) != null ? _g : opts.dedupe = "cancel";
      (_h = opts.enabled) != null ? _h : opts.enabled = true;
      if (shouldFactoryOptionsOverride) for (const key2 in factoryOptions) {
        if (factoryOptions[key2] === void 0) continue;
        opts[key2] = factoryOptions[key2];
      }
      nuxtApp._asyncData[key.value];
      function createInitialFetch() {
        const initialFetchOptions = {
          cause: "initial",
          dedupe: opts.dedupe
        };
        const existing = nuxtApp._asyncData[key.value];
        if (!(existing == null ? void 0 : existing._init)) {
          initialFetchOptions.cachedData = opts.getCachedData(key.value, nuxtApp, { cause: "initial" });
          nuxtApp._asyncData[key.value] = buildAsyncData(nuxtApp, key.value, _handler, opts, initialFetchOptions.cachedData);
          nuxtApp._asyncData[key.value]._initialCachedData = initialFetchOptions.cachedData;
        } else if (nuxtApp._asyncDataPromises[key.value]) initialFetchOptions.cachedData = existing._initialCachedData;
        return () => nuxtApp._asyncData[key.value].execute(initialFetchOptions);
      }
      const initialFetch = createInitialFetch();
      const asyncData = nuxtApp._asyncData[key.value];
      asyncData._deps++;
      if (opts.server !== false && nuxtApp.payload.serverRendered && opts.immediate) {
        const promise = initialFetch();
        if (getCurrentInstance()) onServerPrefetch(() => promise);
        else nuxtApp.hook("app:created", async () => {
          await promise;
        });
      }
      const asyncReturn = {
        data: writableComputedRef(() => {
          var _a2;
          return (_a2 = nuxtApp._asyncData[key.value]) == null ? void 0 : _a2.data;
        }),
        pending: writableComputedRef(() => {
          var _a2;
          return (_a2 = nuxtApp._asyncData[key.value]) == null ? void 0 : _a2.pending;
        }),
        status: writableComputedRef(() => {
          var _a2;
          return (_a2 = nuxtApp._asyncData[key.value]) == null ? void 0 : _a2.status;
        }),
        error: writableComputedRef(() => {
          var _a2;
          return (_a2 = nuxtApp._asyncData[key.value]) == null ? void 0 : _a2.error;
        }),
        refresh: (...args2) => {
          var _a2;
          if (!((_a2 = nuxtApp._asyncData[key.value]) == null ? void 0 : _a2._init)) return createInitialFetch()();
          return nuxtApp._asyncData[key.value].execute(...args2);
        },
        execute: (...args2) => asyncReturn.refresh(...args2),
        clear: () => {
          const entry = nuxtApp._asyncData[key.value];
          if (entry == null ? void 0 : entry._abortController) try {
            entry._abortController.abort(new DOMException("AsyncData aborted by user.", "AbortError"));
          } finally {
            entry._abortController = void 0;
          }
          clearNuxtDataByKey(nuxtApp, key.value);
        }
      };
      const asyncDataPromise = Promise.resolve(nuxtApp._asyncDataPromises[key.value]).then(() => asyncReturn);
      Object.assign(asyncDataPromise, asyncReturn);
      Object.defineProperties(asyncDataPromise, {
        then: {
          enumerable: true,
          value: asyncDataPromise.then.bind(asyncDataPromise)
        },
        catch: {
          enumerable: true,
          value: asyncDataPromise.catch.bind(asyncDataPromise)
        },
        finally: {
          enumerable: true,
          value: asyncDataPromise.finally.bind(asyncDataPromise)
        }
      });
      return asyncDataPromise;
    }
    return useAsyncData2;
  }
});
var useAsyncData = createUseAsyncData.__nuxt_factory();
createUseAsyncData.__nuxt_factory({
  lazy: true,
  _functionName: "useLazyAsyncData"
});
function writableComputedRef(getter) {
  return computed({
    get() {
      var _a;
      return (_a = getter()) == null ? void 0 : _a.value;
    },
    set(value) {
      const ref2 = getter();
      if (ref2) ref2.value = value;
    }
  });
}
function _isAutoKeyNeeded(keyOrFetcher, fetcher) {
  if (typeof keyOrFetcher === "string") return false;
  if (typeof keyOrFetcher === "object" && keyOrFetcher !== null) return false;
  if (typeof keyOrFetcher === "function" && typeof fetcher === "function") return false;
  return true;
}
function clearNuxtDataByKey(nuxtApp, key) {
  delete nuxtApp.payload.data[key];
  delete nuxtApp.payload._errors[key];
  if (nuxtApp._asyncData[key]) {
    nuxtApp._asyncData[key].data.value = unref(nuxtApp._asyncData[key]._default());
    nuxtApp._asyncData[key].error.value = void 0;
    nuxtApp._asyncData[key].status.value = "idle";
    nuxtApp._asyncData[key]._initialCachedData = void 0;
  }
  delete nuxtApp._asyncDataPromises[key];
}
function pick(obj, keys) {
  const newObj = {};
  for (const key of keys) newObj[key] = obj[key];
  return newObj;
}
function buildAsyncData(nuxtApp, key, _handler, options, initialCachedData) {
  var _a, _b;
  (_b = (_a = nuxtApp.payload._errors)[key]) != null ? _b : _a[key] = void 0;
  const hasCustomGetCachedData = options.getCachedData !== getDefaultCachedData;
  const handler = _handler ;
  const _ref = options.deep ? ref : shallowRef;
  const hasCachedData = initialCachedData !== void 0;
  const unsubRefreshAsyncData = nuxtApp.hook("app:data:refresh", async (keys) => {
    if (!keys || keys.includes(key)) await asyncData.execute({ cause: "refresh:hook" });
  });
  const asyncData = {
    data: _ref(hasCachedData ? initialCachedData : options.default()),
    pending: computed(() => asyncData.status.value === "pending"),
    error: toRef(nuxtApp.payload._errors, key),
    status: shallowRef("idle"),
    execute: (...args) => {
      var _a2, _b2;
      const [_opts, newValue = void 0] = args;
      const opts = _opts && newValue === void 0 && typeof _opts === "object" ? _opts : {};
      if (nuxtApp._asyncDataPromises[key]) {
        if (((_a2 = opts.dedupe) != null ? _a2 : options.dedupe) === "defer") return nuxtApp._asyncDataPromises[key];
      }
      {
        const cachedData = "cachedData" in opts ? opts.cachedData : options.getCachedData(key, nuxtApp, { cause: (_b2 = opts.cause) != null ? _b2 : "refresh:manual" });
        if (cachedData !== void 0) {
          nuxtApp.payload.data[key] = asyncData.data.value = cachedData;
          asyncData.error.value = void 0;
          asyncData.status.value = "success";
          return Promise.resolve(cachedData);
        }
      }
      if (toValue(options.enabled) === false) return Promise.resolve(asyncData.data.value);
      if (asyncData._abortController) asyncData._abortController.abort(new DOMException("AsyncData request cancelled by deduplication", "AbortError"));
      asyncData._abortController = new AbortController();
      asyncData.status.value = "pending";
      const cleanupController = new AbortController();
      const promise = new Promise((resolve, reject) => {
        var _a3, _b3;
        try {
          const timeout = (_a3 = opts.timeout) != null ? _a3 : options.timeout;
          const mergedSignal = mergeAbortSignals([(_b3 = asyncData._abortController) == null ? void 0 : _b3.signal, opts == null ? void 0 : opts.signal], cleanupController.signal, timeout);
          if (mergedSignal.aborted) {
            const reason = mergedSignal.reason;
            reject(reason instanceof Error ? reason : new DOMException(String(reason != null ? reason : "Aborted"), "AbortError"));
            return;
          }
          mergedSignal.addEventListener("abort", () => {
            const reason = mergedSignal.reason;
            reject(reason instanceof Error ? reason : new DOMException(String(reason != null ? reason : "Aborted"), "AbortError"));
          }, {
            once: true,
            signal: cleanupController.signal
          });
          return Promise.resolve(handler(nuxtApp, { signal: mergedSignal })).then(resolve, reject);
        } catch (err) {
          reject(err);
        }
      }).then(async (_result) => {
        if (nuxtApp._asyncDataPromises[key] !== promise) return;
        let result = _result;
        if (options.transform) result = await options.transform(_result);
        if (options.pick) result = pick(result, options.pick);
        nuxtApp.payload.data[key] = result;
        asyncData.data.value = result;
        asyncData.error.value = void 0;
        asyncData.status.value = "success";
      }).catch((error) => {
        var _a3;
        if (nuxtApp._asyncDataPromises[key] !== promise) return nuxtApp._asyncDataPromises[key];
        if ((_a3 = asyncData._abortController) == null ? void 0 : _a3.signal.aborted) return nuxtApp._asyncDataPromises[key];
        if (typeof DOMException !== "undefined" && error instanceof DOMException && error.name === "AbortError") {
          asyncData.status.value = "idle";
          return nuxtApp._asyncDataPromises[key];
        }
        asyncData.error.value = createError$1(error);
        asyncData.data.value = unref(options.default());
        asyncData.status.value = "error";
      }).finally(() => {
        cleanupController.abort();
        if (nuxtApp._asyncDataPromises[key] === promise) delete nuxtApp._asyncDataPromises[key];
      });
      nuxtApp._asyncDataPromises[key] = promise;
      return nuxtApp._asyncDataPromises[key];
    },
    _execute: debounceTick((...args) => asyncData.execute(...args)),
    _default: options.default,
    _deps: 0,
    _init: true,
    _hash: void 0,
    _off: () => {
      var _a2, _b2;
      unsubRefreshAsyncData();
      if ((_a2 = nuxtApp._asyncData[key]) == null ? void 0 : _a2._init) nuxtApp._asyncData[key]._init = false;
      if (nuxtApp._asyncDataPromises[key]) {
        (_b2 = asyncData._abortController) == null ? void 0 : _b2.abort(new DOMException("AsyncData request cancelled by unmount", "AbortError"));
        delete nuxtApp._asyncDataPromises[key];
        if (asyncData.status.value === "pending") asyncData.status.value = "idle";
      }
      if (!hasCustomGetCachedData) nextTick(() => {
        var _a3;
        if (!((_a3 = nuxtApp._asyncData[key]) == null ? void 0 : _a3._init)) {
          clearNuxtDataByKey(nuxtApp, key);
          asyncData.execute = () => Promise.resolve();
        }
      });
    }
  };
  return asyncData;
}
var getDefault = () => void 0;
var getDefaultCachedData = (key, nuxtApp, ctx) => {
  if (nuxtApp.isHydrating) return nuxtApp.payload.data[key];
  if (ctx.cause !== "refresh:manual" && ctx.cause !== "refresh:hook") return nuxtApp.static.data[key];
};
function mergeAbortSignals(signals, cleanupSignal, timeout) {
  var _a, _b, _c;
  const list = signals.filter((s) => !!s);
  if (typeof timeout === "number" && timeout >= 0) {
    const timeoutSignal = (_a = AbortSignal.timeout) == null ? void 0 : _a.call(AbortSignal, timeout);
    if (timeoutSignal) list.push(timeoutSignal);
  }
  if (AbortSignal.any) return AbortSignal.any(list);
  const controller = new AbortController();
  for (const sig of list) if (sig.aborted) {
    const reason = (_b = sig.reason) != null ? _b : new DOMException("Aborted", "AbortError");
    try {
      controller.abort(reason);
    } catch {
      controller.abort();
    }
    return controller.signal;
  }
  const onAbort = () => {
    var _a2, _b2;
    const reason = (_b2 = (_a2 = list.find((s) => s.aborted)) == null ? void 0 : _a2.reason) != null ? _b2 : new DOMException("Aborted", "AbortError");
    try {
      controller.abort(reason);
    } catch {
      controller.abort();
    }
  };
  for (const sig of list) (_c = sig.addEventListener) == null ? void 0 : _c.call(sig, "abort", onAbort, {
    once: true,
    signal: cleanupSignal
  });
  return controller.signal;
}
var $fetch$1 = $fetch$1$1;
var MAYBE_REF_OR_GETTER_OPTION_KEYS = [
  "method",
  "baseURL",
  "query",
  "params",
  "body",
  "headers"
];
function generateOptionSegments(opts) {
  var _a;
  const segments = [((_a = toValue(opts.method)) == null ? void 0 : _a.toUpperCase()) || "GET", toValue(opts.baseURL)];
  for (const _obj of [opts.query || opts.params]) {
    const obj = toValue(_obj);
    if (!obj) continue;
    const unwrapped = {};
    for (const [key, value] of Object.entries(obj)) unwrapped[toValue(key)] = toValue(value);
    segments.push(unwrapped);
  }
  if (opts.body) {
    const value = toValue(opts.body);
    if (!value) segments.push(hashKey(value));
    else if (value instanceof ArrayBuffer) segments.push(hashKey(Object.fromEntries([...new Uint8Array(value).entries()].map(([k, v]) => [k, v.toString()]))));
    else if (value instanceof FormData) {
      const entries = [];
      for (const entry of value.entries()) {
        const [key, val] = entry;
        entries.push([key, val instanceof File ? `${val.name}:${val.size}:${val.lastModified}` : val]);
      }
      segments.push(hashKey(entries));
    } else if (isPlainObject(value)) segments.push(hashKey(reactive(value)));
    else try {
      segments.push(hashKey(value));
    } catch {
      dataDiagnostics.NUXT_E3002({ cause: value });
    }
  }
  return segments;
}
var createUseFetch = defineKeyedFunctionFactory({
  name: "createUseFetch",
  factory(options = {}) {
    function useFetch2(request, arg1, arg2) {
      const [opts = {}, autoKey] = typeof arg1 === "string" ? [{}, arg1] : [arg1, arg2];
      const factoryOptions = typeof options === "function" ? options(opts) : options;
      const { server, lazy, default: defaultFn, transform, pick: pick2, watch: watchSources, immediate, getCachedData, deep, dedupe, timeout, enabled, ...fetchOptions } = {
        ...typeof options === "function" ? {} : factoryOptions,
        ...opts,
        ...typeof options === "function" ? factoryOptions : {}
      };
      const _request = computed(() => toValue(request));
      const key = computed(() => toValue(fetchOptions.key) || "$f" + hashKey([
        autoKey,
        typeof _request.value === "string" ? _request.value : "",
        ...generateOptionSegments(fetchOptions)
      ]));
      if (!fetchOptions.baseURL && typeof _request.value === "string" && _request.value[0] === "/" && _request.value[1] === "/") throw dataDiagnostics.NUXT_E3001({ url: _request.value });
      const _fetchOptions = reactive({
        ...fetchDefaults,
        ...fetchOptions,
        cache: typeof fetchOptions.cache === "boolean" ? void 0 : fetchOptions.cache
      });
      const _asyncDataOptions = {
        server,
        lazy,
        default: defaultFn,
        transform,
        pick: pick2,
        immediate,
        getCachedData,
        deep,
        dedupe,
        timeout,
        enabled,
        watch: watchSources === false ? [] : [...watchSources || [], _fetchOptions]
      };
      if (watchSources === false) _asyncDataOptions._keyTriggersExecute = false;
      return useAsyncData(key, (_, { signal }) => {
        let _$fetch = fetchOptions.$fetch || $fetch$1;
        if (!fetchOptions.$fetch) {
          if (typeof _request.value === "string" && _request.value[0] === "/" && (!toValue(fetchOptions.baseURL) || toValue(fetchOptions.baseURL)[0] === "/")) _$fetch = useRequestFetch();
        }
        const resolvedOptions = {
          signal,
          ..._fetchOptions
        };
        for (const key2 of MAYBE_REF_OR_GETTER_OPTION_KEYS) if (typeof resolvedOptions[key2] === "function") resolvedOptions[key2] = toValue(resolvedOptions[key2]);
        return _$fetch(_request.value, resolvedOptions);
      }, _asyncDataOptions);
    }
    return useFetch2;
  }
});
var useFetch = createUseFetch.__nuxt_factory();
createUseFetch.__nuxt_factory({
  lazy: true,
  _functionName: "useLazyFetch"
});

export { useFetch as u };
//# sourceMappingURL=fetch-BvF2DLF8.mjs.map
