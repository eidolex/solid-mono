/// <reference types="vite/client" />
import { HeadContent, Link, Outlet, Scripts, createRootRoute } from '@tanstack/solid-router'
import { HydrationScript } from 'solid-js/web'
import appCss from '../styles/app.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Portal | TanStack Start Monorepo' },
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
      <body class="bg-slate-50 text-slate-900">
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
      <header class="mb-8 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-700 p-6 text-white shadow-lg">
        <h1 class="text-2xl font-bold">Portal</h1>
        <p class="mt-1 text-sm text-cyan-50">TanStack Start + Solid + Bun</p>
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
