/// <reference types="vite/client" />
import { HeadContent, Link, Outlet, Scripts, createRootRoute } from '@tanstack/solid-router'
import { HydrationScript } from 'solid-js/web'
import appCss from '../styles/app.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Admin | TanStack Start Monorepo' },
    ],
    links: [{ rel: 'stylesheet', href: appCss }],
  }),
  shellComponent: RootDocument,
  component: RootLayout,
})

function RootDocument(props: { children: import('solid-js').JSX.Element }) {
  return (
    <html lang="en">
      <head>
        <HydrationScript />
      </head>
      <body class="bg-slate-950 text-slate-100">
        <HeadContent />
        {props.children}
        <Scripts />
      </body>
    </html>
  )
}

function RootLayout() {
  return (
    <main class="mx-auto min-h-screen max-w-5xl px-4 py-8">
      <header class="mb-8 rounded-xl bg-gradient-to-r from-emerald-700 to-teal-600 p-6 text-white shadow-xl shadow-emerald-900/20">
        <h1 class="text-2xl font-bold">Admin</h1>
        <p class="mt-1 text-sm text-emerald-50">Shared database schema with portal</p>
        <nav class="mt-4 flex gap-4 text-sm font-medium">
          <Link to="/" activeProps={{ class: 'underline' }} activeOptions={{ exact: true }}>
            Home
          </Link>
          <Link to="/users" activeProps={{ class: 'underline' }}>
            Users
          </Link>
        </nav>
      </header>
      <Outlet />
    </main>
  )
}
