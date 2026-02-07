import { db } from '@/utils/firebase-admin'
import { Todo } from '@/utils/types'

const COLLECTION = 'todos'

// In-memory fallback when Firebase is not configured
let mockTodos: Todo[] = getDefaultTodos()

// ──────────── CREATE ────────────
export async function createTodo(data: {
  title: string
  description?: string
  deadline: string
  priority?: 'low' | 'medium' | 'high'
  recipientPhone?: string
  calendarEventId?: string
}): Promise<Todo> {
  const todo: Omit<Todo, 'id'> = {
    title: data.title,
    description: data.description || '',
    deadline: data.deadline,
    priority: data.priority || 'medium',
    status: 'pending',
    recipientPhone: data.recipientPhone || '',
    reminderSent: false,
    calendarEventId: data.calendarEventId || null,
    createdAt: new Date().toISOString(),
    completedAt: null,
  }

  if (db) {
    const docRef = await db.collection(COLLECTION).add(todo)
    return { ...todo, id: docRef.id }
  }

  const id = `todo_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`
  const saved = { ...todo, id }
  mockTodos.unshift(saved)
  return saved
}

// ──────────── READ ────────────
export async function getTodos(): Promise<Todo[]> {
  if (db) {
    const snapshot = await db
      .collection(COLLECTION)
      .orderBy('deadline', 'asc')
      .get()

    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt:
        doc.data().createdAt?.toDate?.()?.toISOString() || doc.data().createdAt,
      completedAt:
        doc.data().completedAt?.toDate?.()?.toISOString() || doc.data().completedAt || null,
    })) as Todo[]
  }

  return mockTodos
}

// ──────────── UPDATE ────────────
export async function updateTodo(
  id: string,
  updates: Partial<Pick<Todo, 'title' | 'description' | 'deadline' | 'priority' | 'status' | 'reminderSent'>>,
): Promise<Todo | null> {
  const patchData: Record<string, unknown> = { ...updates }

  if (updates.status === 'completed') {
    patchData.completedAt = new Date().toISOString()
  }

  if (db) {
    const ref = db.collection(COLLECTION).doc(id)
    const snap = await ref.get()
    if (!snap.exists) return null
    await ref.update(patchData)
    const updated = await ref.get()
    return { id, ...updated.data() } as Todo
  }

  const idx = mockTodos.findIndex(t => t.id === id)
  if (idx === -1) return null
  mockTodos[idx] = { ...mockTodos[idx], ...patchData } as Todo
  return mockTodos[idx]
}

// ──────────── GET BY ID ────────────
export async function getTodoById(id: string): Promise<Todo | null> {
  if (db) {
    const snap = await db.collection(COLLECTION).doc(id).get()
    if (!snap.exists) return null
    return { id: snap.id, ...snap.data() } as Todo
  }
  return mockTodos.find(t => t.id === id) || null
}

// ──────────── DELETE ────────────
export async function deleteTodo(id: string): Promise<Todo | null> {
  if (db) {
    const ref = db.collection(COLLECTION).doc(id)
    const snap = await ref.get()
    if (!snap.exists) return null
    const data = { id: snap.id, ...snap.data() } as Todo
    await ref.delete()
    return data
  }

  const idx = mockTodos.findIndex(t => t.id === id)
  if (idx === -1) return null
  const [removed] = mockTodos.splice(idx, 1)
  return removed
}

// ──────────── GET UPCOMING (for auto-reminders) ────────────
export async function getUpcomingTodos(withinHours = 24): Promise<Todo[]> {
  const all = await getTodos()
  const now = Date.now()
  const cutoff = now + withinHours * 60 * 60 * 1000

  return all.filter(t => {
    if (t.status === 'completed' || t.reminderSent) return false
    const dl = new Date(t.deadline).getTime()
    return dl > now && dl <= cutoff
  })
}

// ──────────── DEFAULTS ────────────
function getDefaultTodos(): Todo[] {
  const now = new Date()
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000)
  const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)

  return [
    {
      id: 'todo-demo-1',
      title: 'Finish Hackathon Presentation',
      description: 'Prepare slides and demo for TechVerse AIML showcase',
      deadline: tomorrow.toISOString(),
      priority: 'high',
      status: 'pending',
      recipientPhone: '+1234567890',
      reminderSent: false,
      calendarEventId: null,
      createdAt: now.toISOString(),
      completedAt: null,
    },
    {
      id: 'todo-demo-2',
      title: 'Review N8N Workflow',
      description: 'Check all nodes and test the full pipeline end-to-end',
      deadline: nextWeek.toISOString(),
      priority: 'medium',
      status: 'pending',
      recipientPhone: '+1234567890',
      reminderSent: false,
      calendarEventId: null,
      createdAt: now.toISOString(),
      completedAt: null,
    },
    {
      id: 'todo-demo-3',
      title: 'Set Up Firebase Credentials',
      description: 'Configure .env.local with Firebase service account key',
      deadline: now.toISOString(),
      priority: 'low',
      status: 'completed',
      recipientPhone: '+1234567890',
      reminderSent: true,
      calendarEventId: null,
      createdAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      completedAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ]
}
