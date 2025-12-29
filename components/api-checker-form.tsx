"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface ApiCheckerFormProps {
  onCheck: (url: string) => Promise<void>
  loading: boolean
}

export default function ApiCheckerForm({ onCheck, loading }: ApiCheckerFormProps) {
  const [url, setUrl] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!url.trim()) {
      setError("Please enter a URL")
      return
    }

    try {
      new URL(url)
      await onCheck(url)
    } catch {
      setError("Invalid URL format")
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 mb-8">
      <div className="flex gap-2">
        <Input
          type="url"
          placeholder="https://api.example.com/users"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="flex-1"
          disabled={loading}
        />
        <Button type="submit" disabled={loading}>
          {loading ? "Checking..." : "Check"}
        </Button>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}
    </form>
  )
}
