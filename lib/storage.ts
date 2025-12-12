import type { DayData } from "./types"
import curriculumData from "@/data/curriculum.json"

export function getDaysData(): DayData[] {
  if (typeof window === "undefined") return []

  const stored = localStorage.getItem("aura-days")
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch (e) {
      console.error("Failed to parse stored days:", e)
    }
  }

  // Load curriculum data from JSON file
  return curriculumData.days as DayData[]
}

export function saveDayData(day: DayData) {
  const days = getDaysData()
  const updatedDays = days.map((d) => (d.dayNumber === day.dayNumber ? day : d))
  localStorage.setItem("aura-days", JSON.stringify(updatedDays))
}
