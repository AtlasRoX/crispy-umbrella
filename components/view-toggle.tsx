"use client"

import { LayoutList, LayoutGrid } from "lucide-react"
import { useState, useEffect } from "react"

interface ViewToggleProps {
    view: "list" | "card"
    onViewChange: (view: "list" | "card") => void
}

export function ViewToggle({ view, onViewChange }: ViewToggleProps) {
    return (
        <div className="flex items-center gap-2 p-1 rounded-xl bg-muted/50 border border-border/60">
            <button
                onClick={() => onViewChange("list")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${view === "list"
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/80"
                    }`}
                aria-label="List view"
            >
                <LayoutList className="w-4 h-4" />
                <span className="hidden sm:inline">List</span>
            </button>
            <button
                onClick={() => onViewChange("card")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${view === "card"
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/80"
                    }`}
                aria-label="Card view"
            >
                <LayoutGrid className="w-4 h-4" />
                <span className="hidden sm:inline">Cards</span>
            </button>
        </div>
    )
}
