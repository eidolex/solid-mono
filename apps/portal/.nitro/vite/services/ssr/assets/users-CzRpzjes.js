import { e as ssr, w as escape, h as createComponent, g as ssrHydrationKey } from "../server.js";
import { C as Card } from "./card-qAjyHXKK.js";
import "node:async_hooks";
import "node:stream/web";
var _tmpl$ = ["<section", ' class="space-y-4"><h2 class="text-xl font-semibold">Users</h2><p class="text-sm text-slate-600">API routes are intentionally not created yet. This page is ready for future DB-backed data.</p><div class="grid gap-3">', "</div></section>"], _tmpl$2 = ["<p", ' class="text-sm font-medium">', "</p>"], _tmpl$3 = ["<p", ' class="text-sm text-slate-600">', "</p>"];
const placeholderUsers = [{
  id: "no-data",
  name: "No users yet",
  email: "Create data later via Drizzle migrations."
}];
function UsersPage() {
  return ssr(_tmpl$, ssrHydrationKey(), escape(placeholderUsers.map((user) => createComponent(Card, {
    get children() {
      return [ssr(_tmpl$2, ssrHydrationKey(), escape(user.name)), ssr(_tmpl$3, ssrHydrationKey(), escape(user.email))];
    }
  }))));
}
export {
  UsersPage as component
};
