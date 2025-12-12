"use client"

import { useEffect, useState } from "react"
import { DayAccordion } from "@/components/day-accordion"
import { DayCard } from "@/components/day-card"
import { DayModal } from "@/components/day-modal"
import { ViewToggle } from "@/components/view-toggle"
import { getDaysData } from "@/lib/storage"
import type { DayData } from "@/lib/types"

export function DaysList() {
  const [days, setDays] = useState<DayData[]>([])
  const [view, setView] = useState<"list" | "card">("card")
  const [selectedDay, setSelectedDay] = useState<DayData | null>(null)

  useEffect(() => {
    setDays(getDaysData())
    // Load view preference from localStorage
    const savedView = localStorage.getItem("curriculum-view") as "list" | "card" | null
    if (savedView) {
      setView(savedView)
    }
  }, [])

  const handleDayUpdate = (updatedDay: DayData) => {
    console.log('handleDayUpdate called for Day', updatedDay.dayNumber, 'completed:', updatedDay.completed)
    const updatedDays = days.map((d) => (d.dayNumber === updatedDay.dayNumber ? updatedDay : d))
    setDays(updatedDays)
    localStorage.setItem("aura-days", JSON.stringify(updatedDays))
    console.log('Updated days array and localStorage')

    // Update selected day if it's currently open in modal
    if (selectedDay && selectedDay.dayNumber === updatedDay.dayNumber) {
      setSelectedDay(updatedDay)
      console.log('Updated selectedDay in modal')
    }
  }

  const handleViewChange = (newView: "list" | "card") => {
    setView(newView)
    localStorage.setItem("curriculum-view", newView)
  }

  const handleToggleComplete = (day: DayData) => {
    const updatedDay = { ...day, completed: !day.completed }
    console.log('Toggling completion for Day', day.dayNumber, 'from', day.completed, 'to', updatedDay.completed)
    handleDayUpdate(updatedDay)
  }

  const handleOpenDay = (day: DayData) => {
    // Always get the latest version from state
    const latestDay = days.find(d => d.dayNumber === day.dayNumber) || day
    setSelectedDay(latestDay)
  }

  return (
    <div className="space-y-6">
      {/* Header with title and view toggle */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <h2 className="text-2xl font-bold text-foreground">Your Curriculum</h2>
        <ViewToggle view={view} onViewChange={handleViewChange} />
      </div>

      {/* List View */}
      {view === "list" && (
        <div className="space-y-4">
          {days.map((day) => (
            <DayAccordion key={day.dayNumber} day={day} onUpdate={handleDayUpdate} />
          ))}
        </div>
      )}

      {/* Card View */}
      {view === "card" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {days.map((day) => (
            <DayCard
              key={day.dayNumber}
              day={day}
              onToggleComplete={handleToggleComplete}
              onOpenDay={handleOpenDay}
            />
          ))}
        </div>
      )}

      {/* Day Detail Modal */}
      {selectedDay && (
        <DayModal
          day={days.find(d => d.dayNumber === selectedDay.dayNumber) || selectedDay}
          isOpen={true}
          onClose={() => setSelectedDay(null)}
          onUpdate={handleDayUpdate}
        />
      )}
    </div>
  )
}
