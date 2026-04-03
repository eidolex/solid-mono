import { createFileRoute } from '@tanstack/solid-router'
import { Card } from '@repo/ui'

const placeholderUsers = [
  { id: 'no-data', name: 'No users yet', email: 'Add migrations and data when ready.' },
]

export const Route = createFileRoute('/users')({
  component: UsersPage,
})

function UsersPage() {
  return (
    <section class="space-y-4">
      <h2 class="text-xl font-semibold">Users</h2>
      <p class="text-sm text-slate-300">
        No API routes are created yet by design. This screen is ready for future server integration.
      </p>
      <div class="grid gap-3">
        {placeholderUsers.map((user) => (
          <Card class="border-emerald-700 bg-slate-900/80 text-slate-100">
            <p class="text-sm font-medium">{user.name}</p>
            <p class="text-sm text-slate-400">{user.email}</p>
          </Card>
        ))}
      </div>
    </section>
  )
}
