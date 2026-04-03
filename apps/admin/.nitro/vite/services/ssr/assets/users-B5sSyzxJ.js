import { e as ssr, w as escape, h as createComponent, g as ssrHydrationKey } from "../server.js";
import { C as Card } from "./card-qAjyHXKK.js";
import "node:async_hooks";
import "node:stream/web";
var _tmpl$ = ["<section", ' class="space-y-4"><h2 class="text-xl font-semibold">Users</h2><p class="text-sm text-slate-300">No API routes are created yet by design. This screen is ready for future server integration.</p><div class="grid gap-3">', "</div></section>"], _tmpl$2 = ["<p", ' class="text-sm font-medium">', "</p>"], _tmpl$3 = ["<p", ' class="text-sm text-slate-400">', "</p>"];
const placeholderUsers = [{
  id: "no-data",
  name: "No users yet",
  email: "Add migrations and data when ready."
}];
function UsersPage() {
  return ssr(_tmpl$, ssrHydrationKey(), escape(placeholderUsers.map((user) => createComponent(Card, {
    "class": "border-emerald-700 bg-slate-900/80 text-slate-100",
    get children() {
      return [ssr(_tmpl$2, ssrHydrationKey(), escape(user.name)), ssr(_tmpl$3, ssrHydrationKey(), escape(user.email))];
    }
  }))));
}
export {
  UsersPage as component
};
