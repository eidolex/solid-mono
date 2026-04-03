import { createFileRoute } from '@tanstack/solid-router'
import { Card } from '@repo/ui'

const placeholderUsers = [
  { id: 'no-data', name: 'No users yet', email: 'Create data later via Drizzle migrations.' },
]

export const Route = createFileRoute('/users')({
  component: UsersPage,
})

function UsersPage() {
  return (
    <section class="space-y-4">
      <h2 class="text-xl font-semibold">Users</h2>
      <p class="text-sm text-slate-600">
        API routes are intentionally not created yet. This page is ready for future DB-backed data.
      </p>
      <div class="grid gap-3">
        {placeholderUsers.map((user) => (
          <Card>
            <p class="text-sm font-medium">{user.name}</p>
            <p class="text-sm text-slate-600">{user.email}</p>
          </Card>
        ))}
      </div>
    </section>
  )
}
