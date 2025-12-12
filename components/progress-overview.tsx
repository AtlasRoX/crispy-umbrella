"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Trophy, Target, Flame } from "lucide-react"
import { getDaysData } from "@/lib/storage"

export function ProgressOverview() {
  const [stats, setStats] = useState({
    completed: 0,
    total: 14,
    streak: 0,
    badges: 0,
  })

  useEffect(() => {
    const days = getDaysData()
    const completed = days.filter((d) => d.completed).length
    const badges = days.filter((d) => d.completed && d.badge).length

    setStats({
      completed,
      total: 14,
      streak: completed,
      badges,
    })
  }, [])

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
      <StatCard
        icon={<Target className="w-6 h-6" />}
        label="Days Completed"
        value={`${stats.completed}/${stats.total}`}
        color="primary"
        gradient="from-primary/10 via-accent-purple/10 to-primary/5"
        glowColor="primary"
      />
      <StatCard
        icon={<Flame className="w-6 h-6" />}
        label="Current Streak"
        value={`${stats.streak} days`}
        color="accent"
        gradient="from-accent/10 via-amber-500/10 to-accent/5"
        glowColor="accent"
      />
      <StatCard
        icon={<Trophy className="w-6 h-6" />}
        label="Badges Earned"
        value={stats.badges}
        color="accent-teal"
        gradient="from-accent-teal/10 via-accent-emerald/10 to-accent-teal/5"
        glowColor="teal"
      />
    </div>
  )
}

function StatCard({
  icon,
  label,
  value,
  color,
  gradient,
  glowColor,
}: {
  icon: React.ReactNode
  label: string
  value: string | number
  color: string
  gradient: string
  glowColor: string
}) {
  return (
    <div className="group relative overflow-hidden">
      <div
        className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-50 group-hover:opacity-100 transition-all duration-500`}
      ></div>
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-transparent via-transparent to-transparent group-hover:from-primary/20 group-hover:via-accent-purple/20 group-hover:to-transparent transition-all duration-500 blur-xl"></div>
      <div className="relative gradient-card rounded-2xl p-8 border border-border/50 group-hover:border-border shadow-premium hover:shadow-premium-hover transition-all duration-300">
        <div className="flex items-center gap-4 mb-5">
          <div
            className={`text-${color} p-3.5 rounded-xl bg-gradient-to-br ${gradient} shadow-sm group-hover:scale-110 transition-transform duration-300`}
          >
            {icon}
          </div>
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{label}</span>
        </div>
        <p className="text-5xl font-bold text-foreground tracking-tight leading-none">{value}</p>
      </div>
    </div>
  )
}
