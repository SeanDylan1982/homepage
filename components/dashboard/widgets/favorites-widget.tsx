"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Star, Plus, ExternalLink, Trash2, RefreshCw } from "lucide-react"
import { getBrowserData, getFaviconUrl, addBookmark, type BrowserSite } from "@/lib/browser-data"

export default function FavoritesWidget() {
  const [favorites, setFavorites] = useState<BrowserSite[]>([])
  const [loading, setLoading] = useState(true)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newSite, setNewSite] = useState({ title: "", url: "" })

  const loadFavorites = async () => {
    try {
      setLoading(true)
      const browserData = await getBrowserData()
      setFavorites(browserData.favorites.slice(0, 6)) // Show top 6
      console.log("[v0] Loaded favorites:", browserData.favorites.length)
    } catch (error) {
      console.log("[v0] Failed to load favorites:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadFavorites()
  }, [])

  const handleAddSite = () => {
    if (newSite.title && newSite.url) {
      const site: BrowserSite = {
        title: newSite.title,
        url: newSite.url.startsWith("http") ? newSite.url : `https://${newSite.url}`,
        visitCount: 1,
        lastVisited: new Date(),
        timeSpent: 0,
      }

      addBookmark(site)
      setFavorites((prev) => [site, ...prev.slice(0, 5)])
      setNewSite({ title: "", url: "" })
      setIsAddDialogOpen(false)
    }
  }

  const handleRemoveSite = (url: string) => {
    setFavorites((prev) => prev.filter((site) => site.url !== url))

    try {
      const existing = localStorage.getItem("user_bookmarks")
      if (existing) {
        const bookmarks: BrowserSite[] = JSON.parse(existing)
        const filtered = bookmarks.filter((b) => b.url !== url)
        localStorage.setItem("user_bookmarks", JSON.stringify(filtered))
      }
    } catch (error) {
      console.log("[v0] Failed to remove bookmark from storage:", error)
    }
  }

  const handleVisitSite = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer")
  }

  if (loading) {
    return (
      <Card className="h-full bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-700 flex items-center gap-2">
            <Star className="w-4 h-4 text-yellow-500" />
            Favorites
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex items-center justify-center h-32">
            <RefreshCw className="w-6 h-6 animate-spin text-yellow-500" />
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="h-full bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-700 flex items-center gap-2">
          <Star className="w-4 h-4 text-yellow-500" />
          Favorites
        </CardTitle>
        <div className="flex gap-1">
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                <Plus className="w-4 h-4" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Favorite Site</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Title</label>
                  <Input
                    value={newSite.title}
                    onChange={(e) => setNewSite((prev) => ({ ...prev, title: e.target.value }))}
                    placeholder="Site name"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">URL</label>
                  <Input
                    value={newSite.url}
                    onChange={(e) => setNewSite((prev) => ({ ...prev, url: e.target.value }))}
                    placeholder="https://example.com"
                  />
                </div>
                <Button onClick={handleAddSite} className="w-full">
                  Add to Favorites
                </Button>
              </div>
            </DialogContent>
          </Dialog>
          <Button variant="ghost" size="sm" onClick={loadFavorites} className="h-6 w-6 p-0">
            <RefreshCw className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-2 max-h-40 overflow-y-auto">
          {favorites.map((site, index) => (
            <div
              key={`${site.url}-${index}`}
              className="flex items-center gap-2 p-2 rounded-lg bg-blue-50/50 hover:bg-blue-100/50 transition-colors group"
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
                <span
                  className="text-sm truncate cursor-pointer hover:text-blue-600 block"
                  onClick={() => handleVisitSite(site.url)}
                  title={site.title}
                >
                  {site.title}
                </span>
                {site.visitCount && <span className="text-xs text-gray-500">{site.visitCount} visits</span>}
              </div>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => handleVisitSite(site.url)}>
                  <ExternalLink className="w-3 h-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                  onClick={() => handleRemoveSite(site.url)}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </div>
          ))}
          {favorites.length === 0 && (
            <div className="text-center py-4 text-gray-500">
              <Star className="w-8 h-8 mx-auto mb-2 text-gray-300" />
              <p className="text-sm">No favorites yet</p>
              <p className="text-xs">Click + to add your first favorite</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
