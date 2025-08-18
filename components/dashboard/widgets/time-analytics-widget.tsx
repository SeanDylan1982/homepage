"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, Clock } from "lucide-react"
import { getSimulatedBrowserData, formatDuration, type TimeAnalytics } from "@/lib/browser-data"

export default function TimeAnalyticsWidget() {
  const [analytics, setAnalytics] = useState<TimeAnalytics[]>([])
  const [totalTime, setTotalTime] = useState(0)

  useEffect(() => {
    // Load simulated data (in real app, this would come from database)
    const { timeAnalytics } = getSimulatedBrowserData()
    setAnalytics(analytics.slice(0, 5)) // Show top 5
    setTotalTime(timeAnalytics.reduce((sum, item) => sum + item.timeSpent, 0))
  }, [])

  const getCategoryColor = (category: string) => {
    const colors = {
      Development: "bg-blue-500",
      Entertainment: "bg-red-500",
      Communication: "bg-green-500",
      Social: "bg-purple-500",
      News: "bg-orange-500",
      Shopping: "bg-pink-500",
    }
    return colors[category as keyof typeof colors] || "bg-gray-500"
  }

  return (
    <Card className="h-full bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-700 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-green-500" />
          Time Analytics
        </CardTitle>
        <div className="text-xs text-gray-500 flex items-center gap-1">
          <Clock className="w-3 h-3" />
          Today
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3">
          <div className="text-center mb-4">
            <p className="text-2xl font-bold text-gray-800">{formatDuration(totalTime)}</p>
            <p className="text-xs text-gray-500">Total browsing time</p>
          </div>

          <div className="space-y-2">
            {analytics.map((item, index) => (
              <div key={`${item.domain}-${index}`} className="space-y-1">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${getCategoryColor(item.category)}`} />
                    <span className="text-xs font-medium truncate">{item.domain}</span>
                  </div>
                  <span className="text-xs text-gray-600">{formatDuration(item.timeSpent)}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div
                    className={`h-1.5 rounded-full ${getCategoryColor(item.category)}`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {analytics.length === 0 && (
            <div className="text-center py-4 text-gray-500">
              <BarChart3 className="w-8 h-8 mx-auto mb-2 text-gray-300" />
              <p className="text-sm">No data available</p>
              <p className="text-xs">Start browsing to see analytics</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
