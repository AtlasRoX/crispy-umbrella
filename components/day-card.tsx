"use client"

import type { DayData } from "@/lib/types"
import { CheckCircle2, Circle, Award, Calendar, Clock } from "lucide-react"

interface DayCardProps {
    day: DayData
    onToggleComplete: (day: DayData) => void
    onOpenDay: (day: DayData) => void
}

export function DayCard({ day, onToggleComplete, onOpenDay }: DayCardProps) {
    return (
        <div
            className="group relative bg-card rounded-2xl border border-border overflow-hidden shadow-premium hover:shadow-premium-hover transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            onClick={() => onOpenDay(day)}
        >
            {/* Progress indicator bar at top */}
            <div className={`h-1.5 ${day.completed ? "bg-primary" : "bg-muted"} transition-colors`}></div>

            <div className="p-6">
                {/* Header with checkbox and badge */}
                <div className="flex items-start justify-between mb-4">
                    <div
                        onClick={(e) => {
                            e.stopPropagation()
                            onToggleComplete(day)
                        }}
                        className="flex-shrink-0 transition-transform hover:scale-110 cursor-pointer"
                    >
                        {day.completed ? (
                            <CheckCircle2 className="w-8 h-8 text-primary drop-shadow-sm" />
                        ) : (
                            <Circle className="w-8 h-8 text-muted-foreground hover:text-primary transition-colors" />
                        )}
                    </div>
                    {day.badge && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-accent/20 to-amber-500/20 border border-accent/30 text-accent text-xs font-bold uppercase tracking-wide shadow-sm">
                            <Award className="w-3.5 h-3.5" />
                            {day.badge}
                        </span>
                    )}
                </div>

                {/* Day number and title */}
                <div className="mb-4">
                    <span className="text-sm font-semibold text-primary uppercase tracking-wider">Day {day.dayNumber}</span>
                    <h3 className="text-xl font-bold text-foreground mt-1 group-hover:text-primary transition-colors line-clamp-2">
                        {day.title}
                    </h3>
                </div>

                {/* Topics preview */}
                <div className="mb-4">
                    <p className="text-sm text-muted-foreground line-clamp-3">
                        {day.topics.slice(0, 3).join(" • ")}
                        {day.topics.length > 3 && "..."}
                    </p>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{day.schedule.length} sessions</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{day.video.timestamps.length} segments</span>
                    </div>
                </div>

                {/* Main project badge */}
                <div className="mt-4 pt-4 border-t border-border/50">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-accent-purple"></div>
                        <span className="text-xs font-semibold text-muted-foreground">{day.mainProject.title}</span>
                    </div>
                </div>
            </div>

            {/* Hover effect overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent-purple/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
        </div>
    )
}
