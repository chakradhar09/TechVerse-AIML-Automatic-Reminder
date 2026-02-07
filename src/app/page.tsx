import { getReminders, getStats } from '@/services/reminder-service'
import { getTodos } from '@/services/todo-service'
import Dashboard from './components/dashboard'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const [reminders, stats, todos] = await Promise.all([
    getReminders(20),
    getStats(),
    getTodos(),
  ])

  return <Dashboard reminders={reminders} stats={stats} todos={todos} />
}
