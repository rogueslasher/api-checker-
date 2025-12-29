"use client"

import { CheckCircle2, XCircle } from "lucide-react"

interface ApiCheck {
  url: string
  isValid: boolean
  structure?: unknown
  timestamp: number
}

interface ResultDisplayProps {
  result: ApiCheck
}

export default function ResultDisplay({ result }: ResultDisplayProps) {
  return (
    <div className="space-y-4">
      <div className="border-l-4 p-4" style={{ borderColor: result.isValid ? "#22c55e" : "#ef4444" }}>
        <div className="flex items-center gap-2 mb-2">
          {result.isValid ? (
            <>
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <h2 className="font-semibold text-green-500">Valid</h2>
            </>
          ) : (
            <>
              <XCircle className="w-5 h-5 text-red-500" />
              <h2 className="font-semibold text-red-500">Invalid</h2>
            </>
          )}
        </div>
        <p className="text-sm text-muted-foreground break-all font-mono text-xs">{result.url}</p>
      </div>

      {result.isValid && result.structure && (
        <div className="border border-border rounded-sm p-4 bg-card">
          <h3 className="text-sm font-semibold mb-3">Structure</h3>
          <pre className="text-xs overflow-x-auto bg-background p-3 rounded text-muted-foreground">
            {JSON.stringify(result.structure, null, 2)}
          </pre>
        </div>
      )}

      {!result.isValid && (
        <div className="border border-border rounded-sm p-4 bg-card">
          <p className="text-sm text-muted-foreground">Unable to fetch the API. Check the URL and try again.</p>
        </div>
      )}
    </div>
  )
}
