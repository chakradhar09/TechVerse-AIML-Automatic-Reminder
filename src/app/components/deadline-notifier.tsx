'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, X, AlertTriangle, Clock } from 'lucide-react'
import type { Todo } from '@/utils/types'

interface DeadlineAlert {
  id: string
  todo: Todo
  urgency: 'overdue' | 'critical' | 'warning' // overdue / < 1h / < 6h
  message: string
  dismissed: boolean
}

const POLL_INTERVAL = 60_000 // check every 60 seconds
const CRITICAL_HOURS = 1
const WARNING_HOURS  = 6

export default function DeadlineNotifier({ todos: initialTodos }: { todos: Todo[] }) {
  const [alerts, setAlerts]   = useState<DeadlineAlert[]>([])
  const [todos, setTodos]     = useState<Todo[]>(initialTodos)
  const dismissed             = useRef<Set<string>>(new Set())
  const notifiedBrowser       = useRef<Set<string>>(new Set())
  const hasPermission         = useRef(false)

  // Request browser notification permission on mount
  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'granted') {
        hasPermission.current = true
      } else if (Notification.permission !== 'denied') {
        Notification.requestPermission().then(p => {
          hasPermission.current = p === 'granted'
        })
      }
    }
  }, [])

  // Check deadlines
  const checkDeadlines = useCallback((todoList: Todo[]) => {
    const now = Date.now()
    const newAlerts: DeadlineAlert[] = []

    for (const todo of todoList) {
      if (todo.status === 'completed') continue
      if (dismissed.current.has(todo.id)) continue

      const dl = new Date(todo.deadline).getTime()
      const hoursLeft = (dl - now) / 3_600_000

      let urgency: DeadlineAlert['urgency'] | null = null
      let message = ''

      if (hoursLeft < 0) {
        urgency = 'overdue'
        message = `"${todo.title}" is overdue!`
      } else if (hoursLeft <= CRITICAL_HOURS) {
        urgency = 'critical'
        const mins = Math.max(1, Math.ceil(hoursLeft * 60))
        message = `"${todo.title}" is due in ${mins} min${mins > 1 ? 's' : ''}!`
      } else if (hoursLeft <= WARNING_HOURS) {
        urgency = 'warning'
        const hrs = Math.ceil(hoursLeft)
        message = `"${todo.title}" is due in ${hrs} hour${hrs > 1 ? 's' : ''}.`
      }

      if (urgency) {
        newAlerts.push({
          id: `${todo.id}_${urgency}`,
          todo,
          urgency,
          message,
          dismissed: false,
        })

        // Browser notification (only once per todo+urgency)
        const notifKey = `${todo.id}_${urgency}`
        if (hasPermission.current && !notifiedBrowser.current.has(notifKey)) {
          notifiedBrowser.current.add(notifKey)
          try {
            new Notification('⏰ Deadline Alert', {
              body: message,
              icon: '/favicon.ico',
              tag: notifKey,
            })
          } catch { /* ignore */ }
        }
      }
    }

    setAlerts(newAlerts)
  }, [])

  // Poll for updated todos and check deadlines
  useEffect(() => {
    checkDeadlines(todos) // initial check

    const interval = setInterval(async () => {
      try {
        const res = await fetch('/api/todos')
        const data = await res.json()
        if (data.success) {
          setTodos(data.todos)
          checkDeadlines(data.todos)
        }
      } catch { /* ignore */ }
    }, POLL_INTERVAL)

    return () => clearInterval(interval)
  }, [checkDeadlines, todos])

  // Dismiss an alert
  function dismiss(alertId: string, todoId: string) {
    dismissed.current.add(todoId)
    setAlerts(prev => prev.filter(a => a.id !== alertId))
  }

  const visibleAlerts = alerts.filter(a => !a.dismissed)
  if (visibleAlerts.length === 0) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {visibleAlerts.map(alert => {
          const config = {
            overdue:  { border: 'border-rose-500/40',  bg: 'bg-rose-500/10',  icon: <AlertTriangle className="w-5 h-5 text-rose-400" />,  accent: 'text-rose-400' },
            critical: { border: 'border-amber-500/40', bg: 'bg-amber-500/10', icon: <Clock className="w-5 h-5 text-amber-400" />,          accent: 'text-amber-400' },
            warning:  { border: 'border-blue-500/40',  bg: 'bg-blue-500/10',  icon: <Bell className="w-5 h-5 text-blue-400" />,            accent: 'text-blue-400' },
          }[alert.urgency]

          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 100, scale: 0.8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className={`pointer-events-auto rounded-2xl border ${config.border} ${config.bg} backdrop-blur-xl p-4 shadow-2xl shadow-black/30`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 shrink-0">{config.icon}</div>
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-bold uppercase tracking-wider ${config.accent} mb-1`}>
                    {alert.urgency === 'overdue' ? '🔴 Overdue' : alert.urgency === 'critical' ? '🟠 Due Soon' : '🔵 Upcoming'}
                  </p>
                  <p className="text-white text-sm font-medium">{alert.message}</p>
                  <p className="text-gray-500 text-xs mt-1 font-mono">
                    {new Date(alert.todo.deadline).toLocaleString('en-US', {
                      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
                    })}
                  </p>
                </div>
                <button
                  onClick={() => dismiss(alert.id, alert.todo.id)}
                  className="shrink-0 p-1.5 rounded-lg hover:bg-white/10 text-gray-500 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
