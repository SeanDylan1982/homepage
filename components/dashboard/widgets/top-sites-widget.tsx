"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, ExternalLink } from "lucide-react"
import { getSimulatedBrowserData, getFaviconUrl, type BrowserSite } from "@/lib/browser-data"

export default function TopSitesWidget() {
  const [topSites, setTopSites] = useState<BrowserSite[]>([])

  useEffect(() => {
    // Load simulated data (in real app, this would come from database)
    const { topSites: simulatedTopSites } = getSimulatedBrowserData()
    setTopSites(simulatedTopSites.slice(0, 6)) // Show top 6
  }, [])

  const handleVisitSite = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer")
  }

  return (
    <Card className="h-full bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-700 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-orange-500" />
          Most Visited
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="grid grid-cols-2 gap-2">
          {topSites.map((site, index) => (
            <div
              key={`${site.url}-${index}`}
              className="flex flex-col items-center p-3 rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 transition-all cursor-pointer group"
              onClick={() => handleVisitSite(site.url)}
            >
              <div className="relative">
                <img
                  src={getFaviconUrl(site.url) || "/placeholder.svg"}
                  alt=""
                  className="w-8 h-8 rounded-lg shadow-sm"
                  onError={(e) => {
                    e.currentTarget.src = "/generic-website-icon.png"
                  }}
                />
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center">
                  {index + 1}
                </div>
              </div>
              <p className="text-xs font-medium text-center mt-2 truncate w-full" title={site.title}>
                {site.title}
              </p>
              <p className="text-xs text-gray-500">{site.visitCount} visits</p>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                <ExternalLink className="w-3 h-3 text-blue-600" />
              </div>
            </div>
          ))}
        </div>
        {topSites.length === 0 && (
          <div className="text-center py-4 text-gray-500">
            <TrendingUp className="w-8 h-8 mx-auto mb-2 text-gray-300" />
            <p className="text-sm">No data available</p>
            <p className="text-xs">Visit sites to see your top destinations</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
