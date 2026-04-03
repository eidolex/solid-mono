import { r as rootRouteId, i as invariant, t as trimPathLeft, j as joinPaths, a as trimPathRight, b as redirect, c as createSignal, s as splitProps, d as createMemo, e as ssr, f as ssrElement, g as ssrHydrationKey, h as createComponent, m as mergeProps, D as Dynamic, u as useRouter, k as untrack, l as isDangerousProtocol, n as exactPathTest, o as removeTrailingSlash, p as deepEqual, q as functionalUpdate, v as isServer, w as escape, x as useContext, y as nearestMatchContext, z as replaceEqualDeep, A as isModuleNotFoundError, B as createResource, C as createNonReactiveReadonlyStore, E as createNonReactiveMutableStore, R as RouterCore, F as useAssets, G as createContext, H as createUniqueId, I as createRenderEffect, J as onCleanup, K as escapeHtml, L as getAssetCrossOrigin, M as resolveManifestAssetLink, N as For, O as Outlet, P as HydrationScript, Q as NoHydration } from "../server.js";
import "node:async_hooks";
import "node:stream/web";
var preloadWarning = "Error preloading route! ☝️";
var BaseRoute = class {
  get to() {
    return this._to;
  }
  get id() {
    return this._id;
  }
  get path() {
    return this._path;
  }
  get fullPath() {
    return this._fullPath;
  }
  constructor(options) {
    this.init = (opts) => {
      this.originalIndex = opts.originalIndex;
      const options2 = this.options;
      const isRoot = !options2?.path && !options2?.id;
      this.parentRoute = this.options.getParentRoute?.();
      if (isRoot) this._path = rootRouteId;
      else if (!this.parentRoute) {
        invariant();
      }
      let path = isRoot ? rootRouteId : options2?.path;
      if (path && path !== "/") path = trimPathLeft(path);
      const customId = options2?.id || path;
      let id = isRoot ? rootRouteId : joinPaths([this.parentRoute.id === "__root__" ? "" : this.parentRoute.id, customId]);
      if (path === "__root__") path = "/";
      if (id !== "__root__") id = joinPaths(["/", id]);
      const fullPath = id === "__root__" ? "/" : joinPaths([this.parentRoute.fullPath, path]);
      this._path = path;
      this._id = id;
      this._fullPath = fullPath;
      this._to = trimPathRight(fullPath);
    };
    this.addChildren = (children) => {
      return this._addFileChildren(children);
    };
    this._addFileChildren = (children) => {
      if (Array.isArray(children)) this.children = children;
      if (typeof children === "object" && children !== null) this.children = Object.values(children);
      return this;
    };
    this._addFileTypes = () => {
      return this;
    };
    this.updateLoader = (options2) => {
      Object.assign(this.options, options2);
      return this;
    };
    this.update = (options2) => {
      Object.assign(this.options, options2);
      return this;
    };
    this.lazy = (lazyFn) => {
      this.lazyFn = lazyFn;
      return this;
    };
    this.redirect = (opts) => redirect({
      from: this.fullPath,
      ...opts
    });
    this.options = options || {};
    this.isRoot = !options?.getParentRoute;
    if (options?.id && options?.path) throw new Error(`Route cannot have both an 'id' and a 'path' option.`);
  }
};
var BaseRootRoute = class extends BaseRoute {
  constructor(options) {
    super(options);
  }
};
function useHydrated() {
  const [hydrated] = createSignal(false);
  return hydrated;
}
function chain(callbacks) {
  return (...args) => {
    for (const callback of callbacks)
      callback && callback(...args);
  };
}
function mergeRefs(...refs) {
  return chain(refs);
}
function useIntersectionObserver(ref, callback, intersectionObserverOptions = {}, options = {}) {
  let observerRef = null;
  return () => observerRef;
}
var _tmpl$$1 = ["<svg", ">", "</svg>"];
const timeoutMap = /* @__PURE__ */ new WeakMap();
function useLinkProps(options) {
  const router = useRouter();
  const [isTransitioning, setIsTransitioning] = createSignal(false);
  const shouldHydrateHash = !isServer;
  const hasHydrated = useHydrated();
  const [local, rest] = splitProps(mergeProps({
    activeProps: STATIC_ACTIVE_PROPS_GET,
    inactiveProps: STATIC_INACTIVE_PROPS_GET
  }, options), ["activeProps", "inactiveProps", "activeOptions", "to", "preload", "preloadDelay", "hashScrollIntoView", "replace", "startTransition", "resetScroll", "viewTransition", "target", "disabled", "style", "class", "onClick", "onBlur", "onFocus", "onMouseEnter", "onMouseLeave", "onMouseOver", "onMouseOut", "onTouchStart", "ignoreBlocker"]);
  const [_, propsSafeToSpread] = splitProps(rest, ["params", "search", "hash", "state", "mask", "reloadDocument", "unsafeRelative"]);
  const currentLocation = createMemo(() => router.stores.location.state, void 0);
  const _options = () => options;
  const next = createMemo(() => {
    const _fromLocation = currentLocation();
    const options2 = {
      _fromLocation,
      ..._options()
    };
    return untrack(() => router.buildLocation(options2));
  });
  const hrefOption = createMemo(() => {
    if (_options().disabled) return void 0;
    const location = next().maskedLocation ?? next();
    const publicHref = location.publicHref;
    const external = location.external;
    if (external) {
      return {
        href: publicHref,
        external: true
      };
    }
    return {
      href: router.history.createHref(publicHref) || "/",
      external: false
    };
  });
  const externalLink = createMemo(() => {
    const _href = hrefOption();
    if (_href?.external) {
      if (isDangerousProtocol(_href.href, router.protocolAllowlist)) {
        if (false) ;
        return void 0;
      }
      return _href.href;
    }
    const to = _options().to;
    const safeInternal = isSafeInternal(to);
    if (safeInternal) return void 0;
    if (typeof to !== "string" || to.indexOf(":") === -1) return void 0;
    try {
      new URL(to);
      if (isDangerousProtocol(to, router.protocolAllowlist)) {
        if (false) ;
        return void 0;
      }
      return to;
    } catch {
    }
    return void 0;
  });
  const preload = createMemo(() => {
    if (_options().reloadDocument || externalLink()) {
      return false;
    }
    return local.preload ?? router.options.defaultPreload;
  });
  const preloadDelay = () => local.preloadDelay ?? router.options.defaultPreloadDelay ?? 0;
  const isActive = createMemo(() => {
    if (externalLink()) return false;
    const activeOptions = local.activeOptions;
    const current = currentLocation();
    const nextLocation = next();
    if (activeOptions?.exact) {
      const testExact = exactPathTest(current.pathname, nextLocation.pathname, router.basepath);
      if (!testExact) {
        return false;
      }
    } else {
      const currentPath = removeTrailingSlash(current.pathname, router.basepath);
      const nextPath = removeTrailingSlash(nextLocation.pathname, router.basepath);
      const pathIsFuzzyEqual = currentPath.startsWith(nextPath) && (currentPath.length === nextPath.length || currentPath[nextPath.length] === "/");
      if (!pathIsFuzzyEqual) {
        return false;
      }
    }
    if (activeOptions?.includeSearch ?? true) {
      const searchTest = deepEqual(current.search, nextLocation.search, {
        partial: !activeOptions?.exact,
        ignoreUndefined: !activeOptions?.explicitUndefined
      });
      if (!searchTest) {
        return false;
      }
    }
    if (activeOptions?.includeHash) {
      const currentHash = shouldHydrateHash && !hasHydrated() ? "" : current.hash;
      return currentHash === nextLocation.hash;
    }
    return true;
  });
  const doPreload = () => router.preloadRoute({
    ..._options(),
    _builtLocation: next()
  }).catch((err) => {
    console.warn(err);
    console.warn(preloadWarning);
  });
  const preloadViewportIoCallback = (entry) => {
    if (entry?.isIntersecting) {
      doPreload();
    }
  };
  const [ref, setRef] = createSignal(null);
  useIntersectionObserver(ref, preloadViewportIoCallback, {}, {
    disabled: !!local.disabled || !(preload() === "viewport")
  });
  if (externalLink()) {
    return mergeProps(propsSafeToSpread, {
      ref: mergeRefs(setRef, _options().ref),
      href: externalLink()
    }, splitProps(local, ["target", "disabled", "style", "class", "onClick", "onBlur", "onFocus", "onMouseEnter", "onMouseLeave", "onMouseOut", "onMouseOver", "onTouchStart"])[0]);
  }
  const handleClick = (e) => {
    const elementTarget = e.currentTarget.getAttribute("target");
    const effectiveTarget = local.target !== void 0 ? local.target : elementTarget;
    if (!local.disabled && !isCtrlEvent(e) && !e.defaultPrevented && (!effectiveTarget || effectiveTarget === "_self") && e.button === 0) {
      e.preventDefault();
      setIsTransitioning(true);
      const unsub = router.subscribe("onResolved", () => {
        unsub();
        setIsTransitioning(false);
      });
      router.navigate({
        ..._options(),
        replace: local.replace,
        resetScroll: local.resetScroll,
        hashScrollIntoView: local.hashScrollIntoView,
        startTransition: local.startTransition,
        viewTransition: local.viewTransition,
        ignoreBlocker: local.ignoreBlocker
      });
    }
  };
  const enqueueIntentPreload = (e) => {
    if (local.disabled || preload() !== "intent") return;
    if (!preloadDelay()) {
      doPreload();
      return;
    }
    const eventTarget = e.currentTarget || e.target;
    if (!eventTarget || timeoutMap.has(eventTarget)) return;
    timeoutMap.set(eventTarget, setTimeout(() => {
      timeoutMap.delete(eventTarget);
      doPreload();
    }, preloadDelay()));
  };
  const handleTouchStart = (_2) => {
    if (local.disabled || preload() !== "intent") return;
    doPreload();
  };
  const handleLeave = (e) => {
    if (local.disabled) return;
    const eventTarget = e.currentTarget || e.target;
    if (eventTarget) {
      const id = timeoutMap.get(eventTarget);
      clearTimeout(id);
      timeoutMap.delete(eventTarget);
    }
  };
  const simpleStyling = createMemo(() => local.activeProps === STATIC_ACTIVE_PROPS_GET && local.inactiveProps === STATIC_INACTIVE_PROPS_GET && local.class === void 0 && local.style === void 0);
  const onClick = createComposedHandler(() => local.onClick, handleClick);
  const onBlur = createComposedHandler(() => local.onBlur, handleLeave);
  const onFocus = createComposedHandler(() => local.onFocus, enqueueIntentPreload);
  const onMouseEnter = createComposedHandler(() => local.onMouseEnter, enqueueIntentPreload);
  const onMouseOver = createComposedHandler(() => local.onMouseOver, enqueueIntentPreload);
  const onMouseLeave = createComposedHandler(() => local.onMouseLeave, handleLeave);
  const onMouseOut = createComposedHandler(() => local.onMouseOut, handleLeave);
  const onTouchStart = createComposedHandler(() => local.onTouchStart, handleTouchStart);
  const resolvedProps = createMemo(() => {
    const active = isActive();
    const base = {
      href: hrefOption()?.href,
      ref: mergeRefs(setRef, _options().ref),
      onClick,
      onBlur,
      onFocus,
      onMouseEnter,
      onMouseOver,
      onMouseLeave,
      onMouseOut,
      onTouchStart,
      disabled: !!local.disabled,
      target: local.target,
      ...local.disabled && STATIC_DISABLED_PROPS,
      ...isTransitioning() && STATIC_TRANSITIONING_ATTRIBUTES
    };
    if (simpleStyling()) {
      return {
        ...base,
        ...active && STATIC_DEFAULT_ACTIVE_ATTRIBUTES
      };
    }
    const activeProps = active ? functionalUpdate(local.activeProps, {}) ?? EMPTY_OBJECT : EMPTY_OBJECT;
    const inactiveProps = active ? EMPTY_OBJECT : functionalUpdate(local.inactiveProps, {});
    const style = {
      ...local.style,
      ...activeProps.style,
      ...inactiveProps.style
    };
    const className = [local.class, activeProps.class, inactiveProps.class].filter(Boolean).join(" ");
    return {
      ...activeProps,
      ...inactiveProps,
      ...base,
      ...Object.keys(style).length ? {
        style
      } : void 0,
      ...className ? {
        class: className
      } : void 0,
      ...active && STATIC_ACTIVE_ATTRIBUTES
    };
  });
  return mergeProps(propsSafeToSpread, resolvedProps);
}
const STATIC_ACTIVE_PROPS = {
  class: "active"
};
const STATIC_ACTIVE_PROPS_GET = () => STATIC_ACTIVE_PROPS;
const EMPTY_OBJECT = {};
const STATIC_INACTIVE_PROPS_GET = () => EMPTY_OBJECT;
const STATIC_DEFAULT_ACTIVE_ATTRIBUTES = {
  class: "active",
  "data-status": "active",
  "aria-current": "page"
};
const STATIC_DISABLED_PROPS = {
  role: "link",
  "aria-disabled": true
};
const STATIC_ACTIVE_ATTRIBUTES = {
  "data-status": "active",
  "aria-current": "page"
};
const STATIC_TRANSITIONING_ATTRIBUTES = {
  "data-transitioning": "transitioning"
};
function callHandler(event, handler) {
  if (typeof handler === "function") {
    handler(event);
  } else {
    handler[0](handler[1], event);
  }
  return event.defaultPrevented;
}
function createComposedHandler(getHandler, fallback) {
  return (event) => {
    const handler = getHandler();
    if (!handler || !callHandler(event, handler)) fallback(event);
  };
}
const Link$1 = (props) => {
  const [local, rest] = splitProps(props, ["_asChild", "children"]);
  const [_, linkProps] = splitProps(useLinkProps(rest), ["type"]);
  const children = createMemo(() => {
    const ch = local.children;
    if (typeof ch === "function") {
      return ch({
        get isActive() {
          return linkProps["data-status"] === "active";
        },
        get isTransitioning() {
          return linkProps["data-transitioning"] === "transitioning";
        }
      });
    }
    return ch;
  });
  if (local._asChild === "svg") {
    const [_2, svgLinkProps] = splitProps(linkProps, ["class"]);
    return ssr(_tmpl$$1, ssrHydrationKey(), ssrElement("a", svgLinkProps, () => escape(children()), false));
  }
  if (!local._asChild) {
    return ssrElement("a", linkProps, () => escape(children()), true);
  }
  return createComponent(Dynamic, mergeProps({
    get component() {
      return local._asChild;
    }
  }, linkProps, {
    get children() {
      return children();
    }
  }));
};
function isCtrlEvent(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function isSafeInternal(to) {
  if (typeof to !== "string") return false;
  const zero = to.charCodeAt(0);
  if (zero === 47) return to.charCodeAt(1) !== 47;
  return zero === 46;
}
function useMatch(opts) {
  const router = useRouter();
  const nearestMatch = opts.from ? void 0 : useContext(nearestMatchContext);
  const match = () => {
    if (opts.from) {
      return router.stores.getMatchStoreByRouteId(opts.from).state;
    }
    return nearestMatch?.match();
  };
  return createMemo((prev) => {
    const selectedMatch = match();
    if (selectedMatch === void 0) return void 0;
    const res = opts.select ? opts.select(selectedMatch) : selectedMatch;
    if (prev === void 0) return res;
    return replaceEqualDeep(prev, res);
  });
}
function useLoaderData(opts) {
  return useMatch({
    from: opts.from,
    strict: opts.strict,
    select: (s) => {
      return opts.select ? opts.select(s.loaderData) : s.loaderData;
    }
  });
}
function useLoaderDeps(opts) {
  return useMatch({
    ...opts,
    select: (s) => {
      return opts.select ? opts.select(s.loaderDeps) : s.loaderDeps;
    }
  });
}
function useParams(opts) {
  return useMatch({
    from: opts.from,
    strict: opts.strict,
    shouldThrow: opts.shouldThrow,
    select: (match) => {
      const params = opts.strict === false ? match.params : match._strictParams;
      return opts.select ? opts.select(params) : params;
    }
  });
}
function useSearch(opts) {
  return useMatch({
    from: opts.from,
    strict: opts.strict,
    shouldThrow: opts.shouldThrow,
    select: (match) => {
      const search = match.search;
      return opts.select ? opts.select(search) : search;
    }
  });
}
function useNavigate(_defaultOpts) {
  const router = useRouter();
  return (options) => {
    return router.navigate({
      ...options,
      from: options.from ?? _defaultOpts?.from
    });
  };
}
function useRouteContext(opts) {
  return useMatch({
    ...opts,
    select: (match) => opts.select ? opts.select(match.context) : match.context
  });
}
let Route$3 = class Route extends BaseRoute {
  /**
   * @deprecated Use the `createRoute` function instead.
   */
  constructor(options) {
    super(options);
    this.useMatch = (opts) => {
      return useMatch({
        select: opts?.select,
        from: this.id
      });
    };
    this.useRouteContext = (opts) => {
      return useRouteContext({
        ...opts,
        from: this.id
      });
    };
    this.useSearch = (opts) => {
      return useSearch({
        select: opts?.select,
        from: this.id
      });
    };
    this.useParams = (opts) => {
      return useParams({
        select: opts?.select,
        from: this.id
      });
    };
    this.useLoaderDeps = (opts) => {
      return useLoaderDeps({
        ...opts,
        from: this.id
      });
    };
    this.useLoaderData = (opts) => {
      return useLoaderData({
        ...opts,
        from: this.id
      });
    };
    this.useNavigate = () => {
      return useNavigate({
        from: this.fullPath
      });
    };
    this.Link = (props) => {
      const _self$ = this;
      return createComponent(Link$1, mergeProps({
        get from() {
          return _self$.fullPath;
        }
      }, props));
    };
  }
};
function createRoute(options) {
  return new Route$3(options);
}
class RootRoute extends BaseRootRoute {
  /**
   * @deprecated `RootRoute` is now an internal implementation detail. Use `createRootRoute()` instead.
   */
  constructor(options) {
    super(options);
    this.useMatch = (opts) => {
      return useMatch({
        select: opts?.select,
        from: this.id
      });
    };
    this.useRouteContext = (opts) => {
      return useRouteContext({
        ...opts,
        from: this.id
      });
    };
    this.useSearch = (opts) => {
      return useSearch({
        select: opts?.select,
        from: this.id
      });
    };
    this.useParams = (opts) => {
      return useParams({
        select: opts?.select,
        from: this.id
      });
    };
    this.useLoaderDeps = (opts) => {
      return useLoaderDeps({
        ...opts,
        from: this.id
      });
    };
    this.useLoaderData = (opts) => {
      return useLoaderData({
        ...opts,
        from: this.id
      });
    };
    this.useNavigate = () => {
      return useNavigate({
        from: this.fullPath
      });
    };
    this.Link = (props) => {
      const _self$2 = this;
      return createComponent(Link$1, mergeProps({
        get from() {
          return _self$2.fullPath;
        }
      }, props));
    };
  }
}
function createRootRoute(options) {
  return new RootRoute(options);
}
function createFileRoute(path) {
  if (typeof path === "object") {
    return new FileRoute(path, {
      silent: true
    }).createRoute(path);
  }
  return new FileRoute(path, {
    silent: true
  }).createRoute;
}
class FileRoute {
  constructor(path, _opts) {
    this.path = path;
    this.createRoute = (options) => {
      const route = createRoute(options);
      route.isRoot = false;
      return route;
    };
    this.silent = _opts?.silent;
  }
}
function lazyRouteComponent(importer, exportName) {
  let loadPromise;
  let comp;
  let error;
  const load = () => {
    if (!loadPromise) {
      loadPromise = importer().then((res) => {
        loadPromise = void 0;
        comp = res[exportName];
        return comp;
      }).catch((err) => {
        error = err;
      });
    }
    return loadPromise;
  };
  const lazyComp = function Lazy(props) {
    if (error) {
      if (isModuleNotFoundError(error)) {
        if (error instanceof Error && typeof window !== "undefined" && typeof sessionStorage !== "undefined") {
          const storageKey = `tanstack_router_reload:${error.message}`;
          if (!sessionStorage.getItem(storageKey)) {
            sessionStorage.setItem(storageKey, "1");
            window.location.reload();
            return {
              default: () => null
            };
          }
        }
      }
      throw error;
    }
    if (!comp) {
      const [compResource] = createResource(load, {
        initialValue: comp,
        ssrLoadFrom: "initial"
      });
      return createComponent(Dynamic, mergeProps({
        get component() {
          return compResource();
        }
      }, props));
    }
    return createComponent(Dynamic, mergeProps({
      component: comp
    }, props));
  };
  lazyComp.preload = load;
  return lazyComp;
}
function initRouterStores(stores, createReadonlyStore) {
  stores.childMatchIdByRouteId = createReadonlyStore(() => {
    const ids = stores.matchesId.state;
    const obj = {};
    for (let i = 0; i < ids.length - 1; i++) {
      const parentStore = stores.activeMatchStoresById.get(ids[i]);
      if (parentStore?.routeId) {
        obj[parentStore.routeId] = ids[i + 1];
      }
    }
    return obj;
  });
  stores.pendingRouteIds = createReadonlyStore(() => {
    const ids = stores.pendingMatchesId.state;
    const obj = {};
    for (const id of ids) {
      const store = stores.pendingMatchStoresById.get(id);
      if (store?.routeId) {
        obj[store.routeId] = true;
      }
    }
    return obj;
  });
}
if (typeof globalThis !== "undefined" && "FinalizationRegistry" in globalThis) {
  new FinalizationRegistry((cb) => cb());
}
const getStoreFactory = (opts) => {
  {
    return {
      createMutableStore: createNonReactiveMutableStore,
      createReadonlyStore: createNonReactiveReadonlyStore,
      batch: (fn) => fn(),
      init: (stores) => initRouterStores(stores, createNonReactiveReadonlyStore)
    };
  }
};
const createRouter = (options) => {
  return new Router(options);
};
class Router extends RouterCore {
  constructor(options) {
    super(options, getStoreFactory);
  }
}
const MetaContext = createContext();
const cascadingTags = ["title", "meta"];
const titleTagProperties = [];
const metaTagProperties = (
  // https://html.spec.whatwg.org/multipage/semantics.html#the-meta-element
  ["name", "http-equiv", "content", "charset", "media"].concat(["property"])
);
const getTagKey = (tag, properties) => {
  const tagProps = Object.fromEntries(Object.entries(tag.props).filter(([k]) => properties.includes(k)).sort());
  if (Object.hasOwn(tagProps, "name") || Object.hasOwn(tagProps, "property")) {
    tagProps.name = tagProps.name || tagProps.property;
    delete tagProps.property;
  }
  return tag.tag + JSON.stringify(tagProps);
};
function initServerProvider() {
  const tags = [];
  useAssets(() => ssr(renderTags(tags)));
  return {
    addTag(tagDesc) {
      if (cascadingTags.indexOf(tagDesc.tag) !== -1) {
        const properties = tagDesc.tag === "title" ? titleTagProperties : metaTagProperties;
        const tagDescKey = getTagKey(tagDesc, properties);
        const index = tags.findIndex((prev) => prev.tag === tagDesc.tag && getTagKey(prev, properties) === tagDescKey);
        if (index !== -1) {
          tags.splice(index, 1);
        }
      }
      tags.push(tagDesc);
      return tags.length;
    },
    removeTag(tag, index) {
    }
  };
}
const MetaProvider = (props) => {
  const actions = initServerProvider();
  return createComponent(MetaContext.Provider, {
    value: actions,
    get children() {
      return props.children;
    }
  });
};
const MetaTag = (tag, props, setting) => {
  useHead({
    tag,
    props,
    setting,
    id: createUniqueId(),
    get name() {
      return props.name || props.property;
    }
  });
  return null;
};
function useHead(tagDesc) {
  const c = useContext(MetaContext);
  if (!c) throw new Error("<MetaProvider /> should be in the tree");
  createRenderEffect(() => {
    const index = c.addTag(tagDesc);
    onCleanup(() => c.removeTag(tagDesc, index));
  });
}
function renderTags(tags) {
  return tags.map((tag) => {
    const keys = Object.keys(tag.props);
    const props = keys.map((k) => k === "children" ? "" : ` ${k}="${// @ts-expect-error
    escape(tag.props[k], true)}"`).join("");
    let children = tag.props.children;
    if (Array.isArray(children)) {
      children = children.join("");
    }
    if (tag.setting?.close) {
      return `<${tag.tag} data-sm="${tag.id}"${props}>${// @ts-expect-error
      tag.setting?.escape ? escape(children) : children || ""}</${tag.tag}>`;
    }
    return `<${tag.tag} data-sm="${tag.id}"${props}/>`;
  }).join("");
}
const Title = (props) => MetaTag("title", props, {
  escape: true,
  close: true
});
const Style = (props) => MetaTag("style", props, {
  close: true
});
const Meta = (props) => MetaTag("meta", props);
const Link = (props) => MetaTag("link", props);
function Asset({
  tag,
  attrs,
  children
}) {
  switch (tag) {
    case "title":
      return createComponent(Title, mergeProps(attrs, {
        children
      }));
    case "meta":
      return createComponent(Meta, attrs);
    case "link":
      return createComponent(Link, attrs);
    case "style":
      return createComponent(Style, mergeProps(attrs, {
        children
      }));
    case "script":
      return createComponent(Script, {
        attrs,
        children
      });
    default:
      return null;
  }
}
function Script({
  attrs,
  children
}) {
  useRouter();
  typeof attrs?.type === "string" && attrs.type !== "" && attrs.type !== "text/javascript" && attrs.type !== "module";
  if (attrs?.src && typeof attrs.src === "string") {
    return ssrElement("script", attrs, void 0, true);
  }
  if (typeof children === "string") {
    return ssrElement("script", mergeProps(attrs, {
      innerHTML: children
    }), void 0, true);
  }
  return null;
}
const useTags = (assetCrossOrigin) => {
  const router = useRouter();
  const nonce = router.options.ssr?.nonce;
  const activeMatches = createMemo(() => router.stores.activeMatchesSnapshot.state);
  const routeMeta = createMemo(() => activeMatches().map((match) => match.meta).filter(Boolean));
  const meta = createMemo(() => {
    const resultMeta = [];
    const metaByAttribute = {};
    let title;
    const routeMetasArray = routeMeta();
    for (let i = routeMetasArray.length - 1; i >= 0; i--) {
      const metas = routeMetasArray[i];
      for (let j = metas.length - 1; j >= 0; j--) {
        const m = metas[j];
        if (!m) continue;
        if (m.title) {
          if (!title) {
            title = {
              tag: "title",
              children: m.title
            };
          }
        } else if ("script:ld+json" in m) {
          try {
            const json = JSON.stringify(m["script:ld+json"]);
            resultMeta.push({
              tag: "script",
              attrs: {
                type: "application/ld+json"
              },
              children: escapeHtml(json)
            });
          } catch {
          }
        } else {
          const attribute = m.name ?? m.property;
          if (attribute) {
            if (metaByAttribute[attribute]) {
              continue;
            } else {
              metaByAttribute[attribute] = true;
            }
          }
          resultMeta.push({
            tag: "meta",
            attrs: {
              ...m,
              nonce
            }
          });
        }
      }
    }
    if (title) {
      resultMeta.push(title);
    }
    if (router.options.ssr?.nonce) {
      resultMeta.push({
        tag: "meta",
        attrs: {
          property: "csp-nonce",
          content: router.options.ssr.nonce
        }
      });
    }
    resultMeta.reverse();
    return resultMeta;
  });
  const links = createMemo(() => {
    const matches = activeMatches();
    const constructed = matches.map((match) => match.links).filter(Boolean).flat(1).map((link) => ({
      tag: "link",
      attrs: {
        ...link,
        nonce
      }
    }));
    const manifest = router.ssr?.manifest;
    const assets = matches.map((match) => manifest?.routes[match.routeId]?.assets ?? []).filter(Boolean).flat(1).filter((asset) => asset.tag === "link").map((asset) => ({
      tag: "link",
      attrs: {
        ...asset.attrs,
        crossOrigin: getAssetCrossOrigin(assetCrossOrigin, "stylesheet") ?? asset.attrs?.crossOrigin,
        nonce
      }
    }));
    return [...constructed, ...assets];
  });
  const preloadLinks = createMemo(() => {
    const matches = activeMatches();
    const preloadLinks2 = [];
    matches.map((match) => router.looseRoutesById[match.routeId]).forEach((route) => router.ssr?.manifest?.routes[route.id]?.preloads?.filter(Boolean).forEach((preload) => {
      const preloadLink = resolveManifestAssetLink(preload);
      preloadLinks2.push({
        tag: "link",
        attrs: {
          rel: "modulepreload",
          href: preloadLink.href,
          crossOrigin: getAssetCrossOrigin(assetCrossOrigin, "modulepreload") ?? preloadLink.crossOrigin,
          nonce
        }
      });
    }));
    return preloadLinks2;
  });
  const styles = createMemo(() => activeMatches().map((match) => match.styles).flat(1).filter(Boolean).map(({
    children,
    ...style
  }) => ({
    tag: "style",
    attrs: {
      ...style,
      nonce
    },
    children
  })));
  const headScripts = createMemo(() => activeMatches().map((match) => match.headScripts).flat(1).filter(Boolean).map(({
    children,
    ...script
  }) => ({
    tag: "script",
    attrs: {
      ...script,
      nonce
    },
    children
  })));
  return createMemo((prev) => {
    const next = uniqBy([...meta(), ...preloadLinks(), ...links(), ...styles(), ...headScripts()], (d) => {
      return JSON.stringify(d);
    });
    if (prev === void 0) {
      return next;
    }
    return replaceEqualDeep(prev, next);
  });
};
function uniqBy(arr, fn) {
  const seen = /* @__PURE__ */ new Set();
  return arr.filter((item) => {
    const key = fn(item);
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}
function HeadContent(props) {
  const tags = useTags(props.assetCrossOrigin);
  return createComponent(MetaProvider, {
    get children() {
      return createComponent(For, {
        get each() {
          return tags();
        },
        children: (tag) => createComponent(Asset, tag)
      });
    }
  });
}
const Scripts = () => {
  const router = useRouter();
  const nonce = router.options.ssr?.nonce;
  const activeMatches = createMemo(() => router.stores.activeMatchesSnapshot.state);
  const assetScripts = createMemo(() => {
    const assetScripts2 = [];
    const manifest = router.ssr?.manifest;
    if (!manifest) {
      return [];
    }
    activeMatches().map((match) => router.looseRoutesById[match.routeId]).forEach((route) => manifest.routes[route.id]?.assets?.filter((d) => d.tag === "script").forEach((asset) => {
      assetScripts2.push({
        tag: "script",
        attrs: {
          ...asset.attrs,
          nonce
        },
        children: asset.children
      });
    }));
    return assetScripts2;
  });
  const scripts = createMemo(() => activeMatches().map((match) => match.scripts).flat(1).filter(Boolean).map(({
    children,
    ...script
  }) => ({
    tag: "script",
    attrs: {
      ...script,
      nonce
    },
    children
  })));
  let serverBufferedScript = void 0;
  if (router.serverSsr) {
    serverBufferedScript = router.serverSsr.takeBufferedScripts();
  }
  const allScripts = [...scripts(), ...assetScripts()];
  if (serverBufferedScript) {
    allScripts.unshift(serverBufferedScript);
  }
  return allScripts.map((asset, i) => createComponent(Asset, asset));
};
const appCss = "/assets/app-CA7xOaFX.css";
var _tmpl$ = ["<head>", "</head>"], _tmpl$2 = ["<html", ' lang="en">', '<body class="bg-slate-950 text-slate-100"><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--></body></html>"], _tmpl$3 = ["<main", ' class="mx-auto min-h-screen max-w-5xl px-4 py-8"><header class="mb-8 rounded-xl bg-gradient-to-r from-emerald-700 to-teal-600 p-6 text-white shadow-xl shadow-emerald-900/20"><h1 class="text-2xl font-bold">Admin</h1><p class="mt-1 text-sm text-emerald-50">Shared database schema with portal</p><nav class="mt-4 flex gap-4 text-sm font-medium"><!--$-->', "<!--/--><!--$-->", "<!--/--></nav></header><!--$-->", "<!--/--></main>"];
const Route$2 = createRootRoute({
  head: () => ({
    meta: [{
      charset: "utf-8"
    }, {
      name: "viewport",
      content: "width=device-width, initial-scale=1"
    }, {
      title: "Admin | TanStack Start Monorepo"
    }],
    links: [{
      rel: "stylesheet",
      href: appCss
    }]
  }),
  shellComponent: RootDocument,
  component: RootLayout
});
function RootDocument(props) {
  return ssr(_tmpl$2, ssrHydrationKey(), createComponent(NoHydration, {
    get children() {
      return ssr(_tmpl$, escape(createComponent(HydrationScript, {})));
    }
  }), escape(createComponent(HeadContent, {})), escape(props.children), escape(createComponent(Scripts, {})));
}
function RootLayout() {
  return ssr(_tmpl$3, ssrHydrationKey(), escape(createComponent(Link$1, {
    to: "/",
    activeProps: {
      class: "underline"
    },
    activeOptions: {
      exact: true
    },
    children: "Home"
  })), escape(createComponent(Link$1, {
    to: "/users",
    activeProps: {
      class: "underline"
    },
    children: "Users"
  })), escape(createComponent(Outlet, {})));
}
const $$splitComponentImporter$1 = () => import("./users-B5sSyzxJ.js");
const Route$1 = createFileRoute("/users")({
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./index-f3qqYR5P.js");
const Route2 = createFileRoute("/")({
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const UsersRoute = Route$1.update({
  id: "/users",
  path: "/users",
  getParentRoute: () => Route$2
});
const IndexRoute = Route2.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$2
});
const rootRouteChildren = {
  IndexRoute,
  UsersRoute
};
const routeTree = Route$2._addFileChildren(rootRouteChildren)._addFileTypes();
function getRouter() {
  return createRouter({
    routeTree,
    defaultPreload: "intent",
    scrollRestoration: true
  });
}
export {
  getRouter
};
