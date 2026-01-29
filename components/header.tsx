import { Languages } from "lucide-react"

export function Header() {
  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-primary-foreground">
              <Languages className="h-5 w-5" />
            </div>
            <div className="text-center sm:text-left">
              <h1 className="text-lg font-bold text-foreground leading-tight">
                Official Language Translator
              </h1>
              <p className="text-xs text-muted-foreground">
                Government Translation Service
              </p>
            </div>
          </div>

          {/* Government Badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/5 border border-primary/20 rounded-full">
            <div className="w-2 h-2 rounded-full bg-accent" />
            <span className="text-xs font-medium text-foreground">
              For Official Use
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}
