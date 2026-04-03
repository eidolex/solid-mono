import { f as ssrElement, m as mergeProps, h as createComponent, e as ssr, g as ssrHydrationKey } from "../server.js";
import { C as Card } from "./card-qAjyHXKK.js";
import "node:async_hooks";
import "node:stream/web";
function Button(props) {
  const className = ["inline-flex items-center justify-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 disabled:cursor-not-allowed disabled:opacity-60", props.class].filter(Boolean).join(" ");
  return ssrElement("button", mergeProps(props, {
    "class": className
  }), void 0, true);
}
var _tmpl$ = ["<h2", ' class="text-xl font-semibold text-emerald-900">Admin Home</h2>'], _tmpl$2 = ["<p", ' class="text-sm text-emerald-800">This admin app is a separate TanStack Start app in the same Turborepo workspace.</p>'];
function HomePage() {
  return createComponent(Card, {
    "class": "space-y-4 border-emerald-200 bg-emerald-50/80",
    get children() {
      return [ssr(_tmpl$, ssrHydrationKey()), ssr(_tmpl$2, ssrHydrationKey()), createComponent(Button, {
        onClick: () => window.alert("Admin shared UI button is working!"),
        children: "Test Shared UI"
      })];
    }
  });
}
export {
  HomePage as component
};
