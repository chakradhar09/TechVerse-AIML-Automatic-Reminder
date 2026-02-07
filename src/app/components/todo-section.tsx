'use client'

import { useState, useTransition } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Plus, Trash2, CheckCircle, Circle, AlertTriangle,
  CalendarClock, ListTodo, ChevronDown, ChevronUp, Sparkles,
} from 'lucide-react'
import type { Todo } from '@/utils/types'

/* ─── priority badge ─── */
const priorityConfig = {
  high:   { color: 'text-rose-400',   bg: 'bg-rose-500/10 border-rose-500/30',   label: 'High' },
  medium: { color: 'text-amber-400',  bg: 'bg-amber-500/10 border-amber-500/30',  label: 'Medium' },
  low:    { color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/30', label: 'Low' },
}

/* ─── helpers ─── */
function deadlineLabel(iso: string) {
  const now = Date.now()
  const dl  = new Date(iso).getTime()
  const h   = (dl - now) / 3_600_000

  if (h < 0)  return { text: 'Overdue',  cls: 'text-rose-400' }
  if (h < 6)  return { text: `${Math.ceil(h)}h left`,  cls: 'text-rose-400' }
  if (h < 24) return { text: `${Math.ceil(h)}h left`,  cls: 'text-amber-400' }
  const d = Math.ceil(h / 24)
  return { text: `${d}d left`, cls: 'text-gray-400' }
}

/* ═══════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════════ */
export default function TodoSection({ initial }: { initial: Todo[] }) {
  const [todos, setTodos]       = useState<Todo[]>(initial)
  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter]     = useState<'all' | 'pending' | 'completed'>('all')
  const [isPending, startTransition] = useTransition()

  /* ─── ADD ─── */
  async function handleAdd(formData: FormData) {
    const title    = formData.get('title') as string
    const deadline = formData.get('deadline') as string
    const priority = formData.get('priority') as string
    const desc     = formData.get('description') as string

    if (!title || !deadline) return

    startTransition(async () => {
      const res  = await fetch('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, deadline, priority, description: desc }),
      })
      const data = await res.json()
      if (data.success) {
        setTodos(prev => [data.todo, ...prev])
        setShowForm(false)
      }
    })
  }

  /* ─── TOGGLE ─── */
  async function toggleStatus(id: string, current: string) {
    const newStatus = current === 'completed' ? 'pending' : 'completed'
    startTransition(async () => {
      const res  = await fetch(`/api/todos/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      const data = await res.json()
      if (data.success) {
        setTodos(prev => prev.map(t => (t.id === id ? data.todo : t)))
      }
    })
  }

  /* ─── DELETE ─── */
  async function handleDelete(id: string) {
    startTransition(async () => {
      const res = await fetch(`/api/todos/${id}`, { method: 'DELETE' })
      const data = await res.json()
      if (data.success) setTodos(prev => prev.filter(t => t.id !== id))
    })
  }

  /* ─── filtered list ─── */
  const visible = todos.filter(t => {
    if (filter === 'pending')   return t.status === 'pending'
    if (filter === 'completed') return t.status === 'completed'
    return true
  })

  const pendingCount   = todos.filter(t => t.status === 'pending').length
  const completedCount = todos.filter(t => t.status === 'completed').length

  return (
    <div className="rounded-3xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl p-8">
      {/* ── Header ── */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/20">
            <ListTodo className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">To-Do Tasks</h2>
            <p className="text-gray-500 text-sm">
              {pendingCount} pending · {completedCount} completed
            </p>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowForm(f => !f)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-shadow"
        >
          {showForm ? <ChevronUp className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {showForm ? 'Cancel' : 'Add Task'}
        </motion.button>
      </div>

      {/* ── Add form ── */}
      <AnimatePresence>
        {showForm && (
          <motion.form
            key="add-form"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            action={handleAdd}
            className="overflow-hidden mb-6"
          >
            <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-5 space-y-4">
              {/* Title */}
              <input
                name="title"
                placeholder="Task title…"
                required
                className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/40 transition"
              />

              {/* Description */}
              <textarea
                name="description"
                placeholder="Description (optional)"
                rows={2}
                className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/40 transition resize-none"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Deadline */}
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5 font-medium">Deadline</label>
                  <input
                    type="datetime-local"
                    name="deadline"
                    required
                    className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/40 transition [color-scheme:dark]"
                  />
                </div>

                {/* Priority */}
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5 font-medium">Priority</label>
                  <select
                    name="priority"
                    defaultValue="medium"
                    className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/40 transition appearance-none [color-scheme:dark]"
                  >
                    <option value="low" className="bg-[#0a0a1a]">Low</option>
                    <option value="medium" className="bg-[#0a0a1a]">Medium</option>
                    <option value="high" className="bg-[#0a0a1a]">High</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                {isPending ? 'Adding…' : 'Add Task'}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* ── Filters ── */}
      <div className="flex items-center gap-2 mb-5">
        {(['all', 'pending', 'completed'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold capitalize transition-all ${
              filter === f
                ? 'bg-white/10 text-white border border-white/20'
                : 'text-gray-500 hover:text-gray-300 border border-transparent'
            }`}
          >
            {f}
            {f === 'pending' && pendingCount > 0 && (
              <span className="ml-1.5 text-amber-400">({pendingCount})</span>
            )}
          </button>
        ))}
      </div>

      {/* ── List ── */}
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {visible.length > 0 ? (
            visible.map((todo, i) => {
              const dl    = deadlineLabel(todo.deadline)
              const pConf = priorityConfig[todo.priority]
              const done  = todo.status === 'completed'

              return (
                <motion.div
                  key={todo.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -80 }}
                  transition={{ delay: i * 0.05, duration: 0.35 }}
                  className={`group relative rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-sm p-5 transition-all duration-300 ${
                    done ? 'opacity-60' : ''
                  }`}
                >
                  {/* Left accent */}
                  <div
                    className={`absolute left-0 top-4 bottom-4 w-[3px] rounded-full ${
                      done
                        ? 'bg-emerald-500'
                        : todo.priority === 'high'
                          ? 'bg-rose-500'
                          : todo.priority === 'medium'
                            ? 'bg-amber-500'
                            : 'bg-blue-500'
                    }`}
                  />

                  <div className="flex items-start gap-3 ml-3">
                    {/* Toggle */}
                    <button
                      onClick={() => toggleStatus(todo.id, todo.status)}
                      className="mt-0.5 shrink-0"
                      disabled={isPending}
                    >
                      {done ? (
                        <CheckCircle className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <Circle className="w-5 h-5 text-gray-500 hover:text-cyan-400 transition-colors" />
                      )}
                    </button>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3
                        className={`font-semibold text-base transition-colors truncate ${
                          done
                            ? 'line-through text-gray-500'
                            : 'text-white group-hover:text-cyan-300'
                        }`}
                      >
                        {todo.title}
                      </h3>

                      {todo.description && (
                        <p className="text-gray-500 text-sm mt-1 truncate">{todo.description}</p>
                      )}

                      <div className="flex flex-wrap items-center gap-3 mt-2">
                        {/* Deadline */}
                        <span className={`inline-flex items-center gap-1 text-xs font-mono ${dl.cls}`}>
                          <CalendarClock className="w-3.5 h-3.5" />
                          {new Date(todo.deadline).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                          <span className="ml-1 opacity-70">· {dl.text}</span>
                        </span>

                        {/* Priority badge */}
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${pConf.bg} ${pConf.color}`}>
                          {pConf.label}
                        </span>

                        {/* Reminder indicator */}
                        {todo.reminderSent && (
                          <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400">
                            <AlertTriangle className="w-3 h-3" /> Reminder sent
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Delete */}
                    <button
                      onClick={() => handleDelete(todo.id)}
                      disabled={isPending}
                      className="shrink-0 p-2 rounded-xl opacity-0 group-hover:opacity-100 hover:bg-rose-500/10 text-gray-500 hover:text-rose-400 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )
            })
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 text-gray-500"
            >
              <ListTodo className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p className="text-sm">
                {filter === 'all'
                  ? 'No tasks yet. Add one above!'
                  : `No ${filter} tasks.`}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
