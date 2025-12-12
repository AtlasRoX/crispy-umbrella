import { DaysList } from "@/components/days-list"
import { Header } from "@/components/header"
import { ProgressOverview } from "@/components/progress-overview"

export default function Home() {
  return (
    <main className="min-h-screen bg-background gradient-mesh relative">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.02] via-transparent to-accent-purple/[0.02] pointer-events-none"></div>
      <div className="relative z-10">
        <Header />
        <div className="container mx-auto px-4 py-12 max-w-7xl">
          <ProgressOverview />
          <DaysList />
        </div>
      </div>
    </main>
  )
}
