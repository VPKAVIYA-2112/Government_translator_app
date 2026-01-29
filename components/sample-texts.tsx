"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText } from "lucide-react"

const SAMPLE_TEXTS = [
  {
    id: "notification",
    label: "Notification",
    text: "All citizens are hereby notified that the registration process for the new welfare scheme will commence from the 1st of next month. Eligible applicants are requested to submit their applications along with necessary documents at the district office.",
  },
  {
    id: "circular",
    label: "Circular",
    text: "This is to inform all departments that the annual budget review meeting has been scheduled for the upcoming quarter. Department heads are required to prepare comprehensive reports on expenditure and allocation utilization.",
  },
  {
    id: "order",
    label: "Order",
    text: "In exercise of powers conferred under Section 5 of the Government Act, the competent authority hereby orders the constitution of a committee to examine and recommend policy measures for digital governance implementation.",
  },
  {
    id: "public-notice",
    label: "Public Notice",
    text: "The public is informed that applications are invited for the post of Junior Assistant. Interested candidates fulfilling the eligibility criteria may apply through the official portal within thirty days from the date of this notice.",
  },
]

interface SampleTextsProps {
  onSelectSample: (text: string) => void
}

export function SampleTexts({ onSelectSample }: SampleTextsProps) {
  return (
    <Card className="border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-semibold flex items-center gap-2">
          <FileText className="h-4 w-4 text-primary" />
          <span>Sample Texts</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-xs text-muted-foreground mb-4">
          Select sample text for testing
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {SAMPLE_TEXTS.map((sample) => (
            <Button
              key={sample.id}
              variant="outline"
              size="sm"
              className="justify-start h-auto py-2 px-3 text-left bg-transparent"
              onClick={() => onSelectSample(sample.text)}
            >
              <span className="text-xs truncate">{sample.label}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export { SAMPLE_TEXTS }
