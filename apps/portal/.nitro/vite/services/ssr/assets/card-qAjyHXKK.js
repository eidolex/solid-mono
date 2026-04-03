import { e as ssr, w as escape, g as ssrHydrationKey, S as ssrAttribute } from "../server.js";
var _tmpl$ = ["<section", ">", "</section>"];
function Card(props) {
  const className = ["rounded-xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur", props.class].filter(Boolean).join(" ");
  return ssr(_tmpl$, ssrHydrationKey() + ssrAttribute("class", escape(className, true)), escape(props.children));
}
export {
  Card as C
};
