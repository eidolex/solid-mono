import { createFileRoute } from '@tanstack/solid-router'
import { Card, Button } from '@repo/ui'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <Card class="space-y-4 border-emerald-200 bg-emerald-50/80">
      <h2 class="text-xl font-semibold text-emerald-900">Admin Home</h2>
      <p class="text-sm text-emerald-800">
        This admin app is a separate TanStack Start app in the same Turborepo workspace.
      </p>
      <Button onClick={() => window.alert('Admin shared UI button is working!')}>Test Shared UI</Button>
    </Card>
  )
}
