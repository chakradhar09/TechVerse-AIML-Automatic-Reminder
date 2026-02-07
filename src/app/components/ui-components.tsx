'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

// ============================================================
// Animated Container - Fade up with stagger
// ============================================================
export function FadeIn({
  children,
  delay = 0,
  duration = 0.5,
  className = '',
}: {
  children: ReactNode
  delay?: number
  duration?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// ============================================================
// Bento Card - Glowing hover effect (inspired by Aceternity UI)
// ============================================================
export function BentoCard({
  children,
  className = '',
  glowColor = 'rgba(139, 92, 246, 0.15)',
}: {
  children: ReactNode
  className?: string
  glowColor?: string
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`relative group overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-xl p-6 ${className}`}
      style={{ boxShadow: `0 0 0px ${glowColor}` }}
    >
      {/* Glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${glowColor}, transparent 40%)`,
        }}
      />
      {/* Border glow */}
      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none border border-purple-500/30" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}

// ============================================================
// Sparkle Text (inspired by Magic UI)
// ============================================================
export function SparkleText({ text, className = '' }: { text: string; className?: string }) {
  return (
    <motion.span
      className={`relative inline-block ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 animate-gradient-x">
        {text}
      </span>
    </motion.span>
  )
}

// ============================================================
// Animated Counter
// ============================================================
export function AnimatedCounter({ value, label, icon, color }: {
  value: number
  label: string
  icon: ReactNode
  color: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
      whileHover={{ scale: 1.05 }}
      className="relative group"
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-xl p-6">
        {/* Background icon watermark */}
        <div className="absolute -bottom-2 -right-2 opacity-[0.06] text-white scale-[3] pointer-events-none">
          {icon}
        </div>
        {/* Colored accent line */}
        <div className={`absolute top-0 left-0 right-0 h-[2px] ${color} opacity-80`} />
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-400">
            {label}
          </span>
          <div className={`p-2.5 rounded-xl ${color} bg-opacity-20`}>
            <div className="text-white">{icon}</div>
          </div>
        </div>
        <motion.p
          className="text-4xl font-black text-white tracking-tight"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {value}
        </motion.p>
        {/* Hover glow */}
        <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 ${color} blur-xl pointer-events-none`} />
      </div>
    </motion.div>
  )
}

// ============================================================
// Timeline Step (inspired by Aceternity Timeline)
// ============================================================
export function TimelineStep({
  step,
  title,
  description,
  icon,
  isLast = false,
  delay = 0,
}: {
  step: number
  title: string
  description: string
  icon: ReactNode
  isLast?: boolean
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="flex gap-4"
    >
      {/* Timeline line + dot */}
      <div className="flex flex-col items-center">
        <motion.div
          whileHover={{ scale: 1.2, rotate: 10 }}
          className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/30 shrink-0"
        >
          {icon}
        </motion.div>
        {!isLast && (
          <div className="w-px h-full bg-gradient-to-b from-purple-500/50 to-transparent min-h-[40px]" />
        )}
      </div>
      {/* Content */}
      <div className="pb-8">
        <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-purple-400">
          Step {step}
        </span>
        <h4 className="text-white font-bold text-lg mt-1">{title}</h4>
        <p className="text-gray-400 text-sm mt-1">{description}</p>
      </div>
    </motion.div>
  )
}

// ============================================================
// Reminder Card with moving border effect
// ============================================================
export function ReminderItem({
  taskName,
  deadline,
  status,
  message,
  error,
  sentAt,
  index = 0,
}: {
  taskName: string
  deadline: string
  status: string
  message?: string | null
  error?: string | null
  sentAt?: string | null
  index?: number
}) {
  const statusConfig: Record<string, { color: string; bg: string; label: string }> = {
    sent: { color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/30', label: '✓ Sent' },
    pending: { color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/30', label: '◷ Pending' },
    failed: { color: 'text-rose-400', bg: 'bg-rose-500/10 border-rose-500/30', label: '✕ Failed' },
  }

  const config = statusConfig[status] || statusConfig.pending

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ x: 4 }}
      className="group relative rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] backdrop-blur-sm p-5 transition-all duration-300"
    >
      {/* Left accent */}
      <div className={`absolute left-0 top-4 bottom-4 w-[3px] rounded-full ${status === 'sent' ? 'bg-emerald-500' : status === 'failed' ? 'bg-rose-500' : 'bg-amber-500'}`} />

      <div className="flex items-start justify-between ml-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-semibold text-base group-hover:text-purple-300 transition-colors truncate">
            {taskName}
          </h3>
          <p className="text-gray-500 text-xs mt-1.5 font-mono">
            {new Date(deadline).toLocaleString('en-US', {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        </div>
        <span className={`shrink-0 text-xs font-semibold px-3 py-1.5 rounded-full border ${config.bg} ${config.color}`}>
          {config.label}
        </span>
      </div>

      {message && (
        <div className="ml-3 mt-3 p-3 rounded-xl bg-purple-500/[0.06] border border-purple-500/10">
          <p className="text-gray-300 text-sm leading-relaxed">{message}</p>
        </div>
      )}

      {error && (
        <div className="ml-3 mt-3 p-3 rounded-xl bg-rose-500/[0.06] border border-rose-500/10">
          <p className="text-rose-300 text-xs">⚠ {error}</p>
        </div>
      )}

      {sentAt && (
        <p className="ml-3 text-gray-600 text-[11px] mt-2 font-mono">
          Sent {new Date(sentAt).toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
        </p>
      )}
    </motion.div>
  )
}

// ============================================================
// Aurora Background (inspired by Aceternity)
// ============================================================
export function AuroraBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {/* Base */}
      <div className="absolute inset-0 bg-[#0a0a1a]" />
      {/* Orbs */}
      <motion.div
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -80, 40, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[10%] left-[15%] w-[500px] h-[500px] rounded-full bg-purple-600/20 blur-[120px]"
      />
      <motion.div
        animate={{
          x: [0, -80, 60, 0],
          y: [0, 60, -40, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] rounded-full bg-blue-600/15 blur-[120px]"
      />
      <motion.div
        animate={{
          x: [0, 50, -30, 0],
          y: [0, -50, 30, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[40%] left-[50%] w-[400px] h-[400px] rounded-full bg-pink-600/10 blur-[120px]"
      />
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />
      {/* Noise texture */}
      <div className="absolute inset-0 opacity-[0.015] mix-blend-overlay" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      }} />
    </div>
  )
}
