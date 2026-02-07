'use client'

import Link from 'next/link'
import {
  Bell, Calendar, CheckCircle, XCircle, Clock,
  Zap, Send, RotateCcw, ArrowRight, Cpu, MessageSquare, Shield
} from 'lucide-react'
import { motion } from 'framer-motion'
import {
  AuroraBackground,
  FadeIn,
  BentoCard,
  SparkleText,
  AnimatedCounter,
  TimelineStep,
  ReminderItem,
} from './ui-components'
import TodoSection from './todo-section'
import DeadlineNotifier from './deadline-notifier'
import type { Reminder, ReminderStats, Todo } from '@/utils/types'

export default function Dashboard({
  reminders,
  stats,
  todos,
}: {
  reminders: Reminder[]
  stats: ReminderStats
  todos: Todo[]
}) {
  return (
    <>
      <AuroraBackground />
      <DeadlineNotifier todos={todos} />

      <main className="relative min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-12 md:px-8">

          {/* ═══════════ HERO ═══════════ */}
          <FadeIn className="mb-16">
            <div className="flex flex-col items-center text-center">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-xs font-semibold tracking-wider uppercase mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                AI Agent • Active
              </motion.div>

              {/* Title */}
              <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-[1.1] mb-4">
                Automatic
                <br />
                <SparkleText text="Reminder Agent" className="text-5xl md:text-7xl font-black" />
              </h1>

              <p className="text-gray-400 text-lg md:text-xl max-w-xl mt-4 leading-relaxed">
                AI-powered WhatsApp notifications that never let you miss a deadline.
                Powered by Gemini 2.0 Flash.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
                <Link
                  href="/api/test"
                  className="group inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-2xl hover:shadow-xl hover:shadow-purple-500/25 transition-all hover:scale-[1.03] active:scale-[0.98]"
                >
                  <Zap className="w-4 h-4" />
                  Health Check
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/api/reminders"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl border border-white/10 text-gray-300 font-medium hover:bg-white/[0.05] hover:border-white/20 transition-all"
                >
                  <Bell className="w-4 h-4" />
                  View API
                </Link>
              </div>
            </div>
          </FadeIn>

          {/* ═══════════ STATS ═══════════ */}
          <FadeIn delay={0.2} className="mb-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <AnimatedCounter value={stats.total} label="Total" icon={<Bell className="w-5 h-5" />} color="bg-gradient-to-r from-blue-500 to-cyan-500" />
              <AnimatedCounter value={stats.sent} label="Sent" icon={<CheckCircle className="w-5 h-5" />} color="bg-gradient-to-r from-emerald-500 to-teal-500" />
              <AnimatedCounter value={stats.pending} label="Pending" icon={<Clock className="w-5 h-5" />} color="bg-gradient-to-r from-amber-500 to-orange-500" />
              <AnimatedCounter value={stats.failed} label="Failed" icon={<XCircle className="w-5 h-5" />} color="bg-gradient-to-r from-rose-500 to-red-500" />
            </div>
          </FadeIn>

          {/* ═══════════ BENTO GRID ═══════════ */}
          <FadeIn delay={0.3} className="mb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              {/* How It Works - Wide */}
              <BentoCard className="md:col-span-2" glowColor="rgba(139, 92, 246, 0.12)">
                <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-purple-400 mb-5">
                  How It Works
                </h3>
                <div className="space-y-0">
                  <TimelineStep step={1} title="Calendar Scan" description="Cron checks Google Calendar every 30 mins for upcoming events" icon={<Calendar className="w-5 h-5" />} delay={0.1} />
                  <TimelineStep step={2} title="AI Formatting" description="Gemini 2.0 Flash crafts personalized reminder messages" icon={<Cpu className="w-5 h-5" />} delay={0.2} />
                  <TimelineStep step={3} title="WhatsApp Delivery" description="Twilio sends direct WhatsApp messages to your phone" icon={<MessageSquare className="w-5 h-5" />} delay={0.3} />
                  <TimelineStep step={4} title="Smart Retry" description="Auto-retries 3x with 3-minute delays if delivery fails" icon={<RotateCcw className="w-5 h-5" />} delay={0.4} isLast />
                </div>
              </BentoCard>

              {/* Tech Stack */}
              <BentoCard glowColor="rgba(59, 130, 246, 0.12)">
                <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-blue-400 mb-5">
                  Tech Stack
                </h3>
                <div className="space-y-4">
                  {[
                    { name: 'N8N', desc: 'Workflow Orchestration', color: 'from-orange-500 to-red-500' },
                    { name: 'Gemini 2.0', desc: 'AI Message Generation', color: 'from-blue-500 to-cyan-500' },
                    { name: 'Twilio', desc: 'WhatsApp Messaging', color: 'from-emerald-500 to-teal-500' },
                    { name: 'Firestore', desc: 'Real-time Database', color: 'from-amber-500 to-orange-500' },
                    { name: 'Next.js 15', desc: 'Dashboard & API', color: 'from-purple-500 to-pink-500' },
                  ].map((tech, i) => (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.08 }}
                      className="flex items-center gap-3 group/tech"
                    >
                      <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${tech.color} flex items-center justify-center text-white text-xs font-black shrink-0 group-hover/tech:scale-110 transition-transform`}>
                        {tech.name[0]}
                      </div>
                      <div className="min-w-0">
                        <p className="text-white text-sm font-semibold truncate">{tech.name}</p>
                        <p className="text-gray-500 text-[11px]">{tech.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </BentoCard>

              {/* Architecture - Full width */}
              <BentoCard className="md:col-span-3" glowColor="rgba(236, 72, 153, 0.1)">
                <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-pink-400 mb-5">
                  Architecture Flow
                </h3>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  {[
                    { label: 'Cron Trigger', icon: <Clock className="w-4 h-4" /> },
                    { label: 'Google Calendar', icon: <Calendar className="w-4 h-4" /> },
                    { label: 'Filter Events', icon: <Shield className="w-4 h-4" /> },
                    { label: 'Gemini AI', icon: <Cpu className="w-4 h-4" /> },
                    { label: 'WhatsApp', icon: <Send className="w-4 h-4" /> },
                    { label: 'Firestore Log', icon: <CheckCircle className="w-4 h-4" /> },
                  ].map((node, i) => (
                    <div key={node.label} className="flex items-center gap-3">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        whileHover={{ scale: 1.08, y: -2 }}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] hover:border-purple-500/30 transition-all cursor-default"
                      >
                        <span className="text-purple-400">{node.icon}</span>
                        <span className="text-white text-sm font-medium whitespace-nowrap">{node.label}</span>
                      </motion.div>
                      {i < 5 && (
                        <ArrowRight className="w-4 h-4 text-gray-600 shrink-0 hidden md:block" />
                      )}
                    </div>
                  ))}
                </div>
              </BentoCard>
            </div>
          </FadeIn>

          {/* ═══════════ TO-DO TASKS ═══════════ */}
          <FadeIn delay={0.35} className="mb-12">
            <TodoSection initial={todos} />
          </FadeIn>

          {/* ═══════════ REMINDERS ═══════════ */}
          <FadeIn delay={0.4} className="mb-12">
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg shadow-purple-500/20">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Recent Reminders</h2>
                    <p className="text-gray-500 text-sm">{stats.total} total reminders tracked</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {reminders.length > 0 ? (
                  reminders.map((reminder, index) => (
                    <ReminderItem
                      key={reminder.id}
                      taskName={reminder.taskName}
                      deadline={reminder.deadline}
                      status={reminder.status}
                      message={reminder.message}
                      error={reminder.error}
                      sentAt={reminder.sentAt}
                      index={index}
                    />
                  ))
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    <Bell className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p className="text-sm">No reminders yet. Configure your N8N workflow to start.</p>
                  </div>
                )}
              </div>
            </div>
          </FadeIn>

          {/* ═══════════ FOOTER ═══════════ */}
          <FadeIn delay={0.5}>
            <div className="text-center pb-8">
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] text-gray-500 text-sm">
                Built with
                <span className="text-purple-400 font-semibold">N8N</span>
                <span className="text-gray-600">•</span>
                <span className="text-blue-400 font-semibold">Gemini AI</span>
                <span className="text-gray-600">•</span>
                <span className="text-emerald-400 font-semibold">Twilio</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </main>
    </>
  )
}
