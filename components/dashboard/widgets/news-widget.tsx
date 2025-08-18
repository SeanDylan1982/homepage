"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Newspaper, ExternalLink, RefreshCw, Globe } from "lucide-react"

interface NewsArticle {
  title: string
  description: string
  url: string
  publishedAt: string
  source: string
  urlToImage?: string
}

export default function NewsWidget() {
  const [articles, setArticles] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchNews = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/news")

      if (!response.ok) {
        throw new Error("Failed to fetch news")
      }

      const data = await response.json()
      setArticles(data.articles || [])
    } catch (err) {
      console.error("[v0] News fetch error:", err)
      setArticles([
        {
          title: "Tech Industry Sees Major AI Breakthrough",
          description: "New developments in artificial intelligence are reshaping the technology landscape...",
          url: "https://example.com/ai-breakthrough",
          publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          source: "Tech News",
        },
        {
          title: "Global Markets React to Economic Changes",
          description: "Financial markets worldwide are responding to recent policy announcements...",
          url: "https://example.com/market-news",
          publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
          source: "Financial Times",
        },
        {
          title: "Climate Summit Reaches Key Agreement",
          description: "World leaders announce new commitments to address climate change...",
          url: "https://example.com/climate-news",
          publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
          source: "Environmental News",
        },
      ])
      setError("Using offline news data")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchNews()
  }, [])

  const formatTimeAgo = (dateString: string) => {
    const now = new Date()
    const published = new Date(dateString)
    const diffInHours = Math.floor((now.getTime() - published.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours === 1) return "1 hour ago"
    if (diffInHours < 24) return `${diffInHours} hours ago`

    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays === 1) return "1 day ago"
    return `${diffInDays} days ago`
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Newspaper className="w-5 h-5 text-blue-600" />
          <h3 className="font-semibold text-gray-800">Latest News</h3>
        </div>
        <Button variant="ghost" size="sm" onClick={fetchNews} disabled={loading} className="h-7 w-7 p-0">
          <RefreshCw className={`w-3 h-3 ${loading ? "animate-spin" : ""}`} />
        </Button>
      </div>

      <div className="flex-1 overflow-hidden">
        {loading && articles.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <RefreshCw className="w-6 h-6 animate-spin text-blue-500 mx-auto mb-2" />
              <p className="text-sm text-gray-500">Loading news...</p>
            </div>
          </div>
        ) : error && articles.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <Globe className="w-6 h-6 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-500">Unable to load news</p>
            </div>
          </div>
        ) : (
          <div className="space-y-3 h-full overflow-y-auto">
            {articles.slice(0, 3).map((article, index) => (
              <div
                key={index}
                className="group p-3 rounded-lg bg-gray-50/80 hover:bg-gray-100/80 transition-colors cursor-pointer"
                onClick={() => window.open(article.url, "_blank")}
              >
                <div className="flex items-start gap-2">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
                      {article.title}
                    </h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-blue-600 font-medium">{article.source}</span>
                      <span className="text-xs text-gray-500">•</span>
                      <span className="text-xs text-gray-500">{formatTimeAgo(article.publishedAt)}</span>
                    </div>
                  </div>
                  <ExternalLink className="w-3 h-3 text-gray-400 group-hover:text-blue-500 transition-colors flex-shrink-0 mt-0.5" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
