"use client"

import { useState } from "react"
import { StickyNote, Save, Check } from "lucide-react"
import type { DayData } from "@/lib/types"

interface NotesSectionProps {
  day: DayData
  onUpdate: (day: DayData) => void
}

export function NotesSection({ day, onUpdate }: NotesSectionProps) {
  const [notes, setNotes] = useState(day.notes)
  const [summary, setSummary] = useState(day.endOfDaySummaryTemplate)
  const [saved, setSaved] = useState(false)

  const saveNotes = () => {
    onUpdate({
      ...day,
      notes,
      endOfDaySummaryTemplate: summary,
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-5 p-6 rounded-2xl bg-gradient-to-br from-muted/30 to-muted/50 border border-border/50">
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-accent/10 to-amber-500/10">
          <StickyNote className="w-5 h-5 text-accent" />
        </div>
        <h4 className="font-bold text-lg text-foreground tracking-tight">Your Notes</h4>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-bold text-foreground mb-2 uppercase tracking-wide">Personal Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Take notes as you learn..."
            className="w-full min-h-[120px] p-4 rounded-xl border-2 border-border/50 bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all placeholder:text-muted-foreground/60 shadow-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-foreground mb-2 uppercase tracking-wide">
            What did you achieve today?
          </label>
          <textarea
            value={summary.achievements}
            onChange={(e) => setSummary({ ...summary, achievements: e.target.value })}
            placeholder="List your achievements..."
            className="w-full min-h-[80px] p-4 rounded-xl border-2 border-border/50 bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all placeholder:text-muted-foreground/60 shadow-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-foreground mb-2 uppercase tracking-wide">
            What challenges did you face?
          </label>
          <textarea
            value={summary.struggles}
            onChange={(e) => setSummary({ ...summary, struggles: e.target.value })}
            placeholder="Reflect on your struggles..."
            className="w-full min-h-[80px] p-4 rounded-xl border-2 border-border/50 bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all placeholder:text-muted-foreground/60 shadow-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-foreground mb-2 uppercase tracking-wide">
            Tomorrow&apos;s plan?
          </label>
          <textarea
            value={summary.tomorrowPlan}
            onChange={(e) => setSummary({ ...summary, tomorrowPlan: e.target.value })}
            placeholder="Set your goals for tomorrow..."
            className="w-full min-h-[80px] p-4 rounded-xl border-2 border-border/50 bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all placeholder:text-muted-foreground/60 shadow-sm"
          />
        </div>

        <button
          onClick={saveNotes}
          className={`px-6 py-3 rounded-xl transition-all duration-300 flex items-center gap-2 font-bold text-sm shadow-md hover:scale-105 ${
            saved
              ? "bg-gradient-to-r from-accent-emerald to-accent-teal text-white shadow-glow-primary"
              : "bg-gradient-to-r from-primary to-accent-purple text-white hover:shadow-glow-primary"
          }`}
        >
          {saved ? (
            <>
              <Check className="w-4 h-4" />
              Saved!
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              Save Notes
            </>
          )}
        </button>
      </div>
    </div>
  )
}
