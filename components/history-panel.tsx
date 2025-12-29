"use client"

import { CheckCircle2, XCircle } from "lucide-react"

interface ApiCheck {
  url: string
  isValid: boolean
  structure?: unknown
  timestamp: number
}

interface HistoryPanelProps {
  checks: ApiCheck[]
}

export default function HistoryPanel({ checks }: HistoryPanelProps) {
  return (
    <div className="h-full flex flex-col">
      <div className="border-b border-border p-4">
        <h2 className="text-sm font-semibold">History</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {checks.length === 0 ? (
          <p className="text-xs text-muted-foreground text-center py-8">No checks yet</p>
        ) : (
          checks.map((check) => (
            <div
              key={check.timestamp}
              className="flex items-start gap-2 p-2 rounded text-xs hover:bg-muted transition-colors"
            >
              {check.isValid ? (
                <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
              )}
              <div className="min-w-0 flex-1">
                <p className="font-mono text-muted-foreground truncate">{check.url}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
