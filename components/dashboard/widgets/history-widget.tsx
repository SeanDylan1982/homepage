"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, ExternalLink, Trash2 } from "lucide-react"
import { getSimulatedBrowserData, getFaviconUrl, formatRelativeTime, type BrowserSite } from "@/lib/browser-data"

export default function HistoryWidget() {
  const [history, setHistory] = useState<BrowserSite[]>([])

  useEffect(() => {
    // Load simulated data (in real app, this would come from database)
    const { recentHistory } = getSimulatedBrowserData()
    setHistory(recentHistory.slice(0, 8)) // Show recent 8
  }, [])

  const handleVisitSite = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer")
  }

  const handleRemoveFromHistory = (url: string) => {
    setHistory((prev) => prev.filter((site) => site.url !== url))
  }

  return (
    <Card className="h-full bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-700 flex items-center gap-2">
          <Clock className="w-4 h-4 text-blue-500" />
          Recent History
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {history.map((site, index) => (
            <div
              key={`${site.url}-${index}`}
              className="flex items-center gap-2 p-2 rounded-lg bg-gray-50/50 hover:bg-gray-100/50 transition-colors group"
            >
              <img
                src={getFaviconUrl(site.url) || "/placeholder.svg"}
                alt=""
                className="w-4 h-4 rounded"
                onError={(e) => {
                  e.currentTarget.src = "/generic-website-icon.png"
                }}
              />
              <div className="flex-1 min-w-0">
                <p
                  className="text-sm truncate cursor-pointer hover:text-blue-600"
                  onClick={() => handleVisitSite(site.url)}
                  title={site.title}
                >
                  {site.title}
                </p>
                <p className="text-xs text-gray-500">{site.lastVisited && formatRelativeTime(site.lastVisited)}</p>
              </div>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => handleVisitSite(site.url)}>
                  <ExternalLink className="w-3 h-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                  onClick={() => handleRemoveFromHistory(site.url)}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </div>
          ))}
          {history.length === 0 && (
            <div className="text-center py-4 text-gray-500">
              <Clock className="w-8 h-8 mx-auto mb-2 text-gray-300" />
              <p className="text-sm">No recent history</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
