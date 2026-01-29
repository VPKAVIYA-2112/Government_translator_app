export function Footer() {
  return (
    <footer className="border-t border-border bg-sidebar text-sidebar-foreground">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-sm font-medium">
              Official Language Translation Service
            </p>
            <p className="text-xs text-sidebar-foreground/70 mt-1">
              English to Hindi translation tool for government organizations
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-sidebar-foreground/70">
            <span>Version 1.0</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">© {new Date().getFullYear()}</span>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-4 pt-4 border-t border-sidebar-border">
          <p className="text-xs text-sidebar-foreground/60 text-center">
            <strong>Disclaimer:</strong> This translation is AI-generated. Human review is recommended for critical documents.
          </p>
        </div>
      </div>
    </footer>
  )
}
