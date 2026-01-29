import { Shield, FileCheck, BookOpen, Zap } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Standardized Terminology",
    description: "Aligned with official government language guidelines",
  },
  {
    icon: FileCheck,
    title: "Context-Aware",
    description: "Accurate translations based on document type",
  },
  {
    icon: BookOpen,
    title: "Pure Hindi",
    description: "Appropriate language style for official communication",
  },
  {
    icon: Zap,
    title: "Instant Translation",
    description: "AI-powered fast and reliable translations",
  },
]

export function Features() {
  return (
    <section className="py-8 border-t border-border bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex items-start gap-3 p-4 rounded-lg bg-card border border-border/50 hover:border-primary/30 transition-colors"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-sm">
                  {feature.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
