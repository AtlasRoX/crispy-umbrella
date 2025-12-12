import { Code2 } from "lucide-react"

export function Header() {
  return (
    <header className="border-b border-border/60 bg-card/90 backdrop-blur-2xl sticky top-0 z-50 shadow-premium">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative group">
              {/* Outer glow ring - animated pulse */}
              <div className="absolute inset-0 gradient-primary rounded-2xl blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500 animate-pulse"></div>

              {/* Middle rotating ring */}
              <div className="absolute -inset-2 gradient-primary rounded-2xl blur-xl opacity-20 animate-spin-slow"></div>

              {/* Inner icon container */}
              <div className="relative w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center shadow-glow-primary animate-float">
                <Code2 className="w-7 h-7 text-white drop-shadow-lg group-hover:scale-110 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-accent-purple to-accent-teal bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                Aura
              </h1>
              <p className="text-sm text-muted-foreground font-semibold tracking-wide">14-Day Full Stack Bootcamp</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground hidden sm:inline font-semibold tracking-wide">
              Your learning journey
            </span>
            <div className="relative">
              <div className="absolute inset-0 w-2 h-2 rounded-full bg-primary blur-sm animate-pulse"></div>
              <div className="relative w-2 h-2 rounded-full bg-primary shadow-glow-primary"></div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
