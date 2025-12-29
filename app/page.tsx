"use client"

import { useState } from "react"
import ApiCheckerForm from "@/components/api-checker-form"
import ResultDisplay from "@/components/result-display"
import HistoryPanel from "@/components/history-panel"
import ThemeToggle from "@/components/theme-toggle"

interface ApiCheck {
  url: string
  isValid: boolean
  structure?: unknown
  timestamp: number
}

export default function Home() {
  const [checks, setChecks] = useState<ApiCheck[]>([])
  const [currentResult, setCurrentResult] = useState<ApiCheck | null>(null)
  const [loading, setLoading] = useState(false)

  const handleCheckApi = async (url: string) => {
    setLoading(true)
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      })

      const data = await response.json()
      const check: ApiCheck = {
        url,
        isValid: response.ok,
        structure: response.ok ? data : null,
        timestamp: Date.now(),
      }

      setCurrentResult(check)
      setChecks((prev) => [check, ...prev.slice(0, 2)])
    } catch (error) {
      const check: ApiCheck = {
        url,
        isValid: false,
        structure: null,
        timestamp: Date.now(),
      }
      setCurrentResult(check)
      setChecks((prev) => [check, ...prev.slice(0, 2)])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border p-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">API Checker</h1>
        </div>
        <ThemeToggle />
      </header>

      <main className="flex h-[calc(100vh-80px)]">
        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-auto p-8">
            <div className="max-w-2xl">
              <ApiCheckerForm onCheck={handleCheckApi} loading={loading} />
              {currentResult && <ResultDisplay result={currentResult} />}
            </div>
          </div>
        </div>

        {/* History Sidebar */}
        <div className="w-64 border-l border-border bg-card">
          <HistoryPanel checks={checks} />
        </div>
      </main>
    </div>
  )
}
