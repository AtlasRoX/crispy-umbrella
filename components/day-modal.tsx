"use client"

import { X } from "lucide-react"
import { DayAccordion } from "./day-accordion"
import type { DayData } from "@/lib/types"
import { useEffect } from "react"

interface DayModalProps {
    day: DayData
    isOpen: boolean
    onClose: () => void
    onUpdate: (day: DayData) => void
}

export function DayModal({ day, isOpen, onClose, onUpdate }: DayModalProps) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = "unset"
        }
        return () => {
            document.body.style.overflow = "unset"
        }
    }, [isOpen])

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 animate-in fade-in duration-200">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose}></div>

            {/* Modal */}
            <div className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-card rounded-2xl shadow-premium border border-border mt-8 animate-in slide-in-from-top-4 duration-300">
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="sticky top-4 right-4 float-right z-10 p-2 rounded-xl bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground transition-colors shadow-sm"
                    aria-label="Close"
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Day content */}
                <div className="p-8 pt-4">
                    <DayAccordion day={day} onUpdate={onUpdate} />
                </div>
            </div>
        </div>
    )
}
