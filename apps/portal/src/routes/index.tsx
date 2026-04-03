import { createFileRoute } from '@tanstack/solid-router'
import { Card, Button } from '@repo/ui'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <Card class="space-y-4">
      <h2 class="text-xl font-semibold">Portal Home</h2>
      <p class="text-sm text-slate-600">
        This app runs TanStack Start with Solid.js on the Bun adapter via Nitro.
      </p>
      <Button onClick={() => window.alert('Shared UI button is working!')}>Test Shared UI</Button>
    </Card>
  )
}
