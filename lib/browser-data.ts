"use client"

// Browser data utilities with proper permission handling
export interface BrowserSite {
  title: string
  url: string
  favicon?: string
  visitCount?: number
  lastVisited?: Date
  timeSpent?: number
}

export interface TimeAnalytics {
  domain: string
  category: string
  timeSpent: number
  visitCount: number
  percentage: number
}

export interface UserLocation {
  city?: string
  country?: string
  timezone?: string
  locale?: string
}

// Check if browser APIs are available
export const isBrowserAPIAvailable = () => {
  return typeof window !== "undefined" && "navigator" in window
}

// Get favicon URL for a domain
export const getFaviconUrl = (url: string): string => {
  try {
    const domain = new URL(url).hostname
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=32`
  } catch {
    return "/generic-website-icon.png"
  }
}

// Attempt to get real browser bookmarks
export const attemptBookmarkAccess = async (): Promise<BrowserSite[]> => {
  if (!isBrowserAPIAvailable()) return []

  try {
    // Check if the Bookmarks API is available (Chrome extension context)
    if ("chrome" in window && (window as any).chrome?.bookmarks) {
      const bookmarks = await new Promise<any[]>((resolve) => {
        ;(window as any).chrome.bookmarks.getTree((bookmarkTree: any[]) => {
          resolve(bookmarkTree)
        })
      })

      // Parse bookmark tree and extract URLs
      const extractBookmarks = (nodes: any[]): BrowserSite[] => {
        const sites: BrowserSite[] = []
        for (const node of nodes) {
          if (node.url) {
            sites.push({
              title: node.title || "Untitled",
              url: node.url,
              favicon: getFaviconUrl(node.url),
              lastVisited: node.dateAdded ? new Date(node.dateAdded) : new Date(),
            })
          }
          if (node.children) {
            sites.push(...extractBookmarks(node.children))
          }
        }
        return sites
      }

      return extractBookmarks(bookmarks).slice(0, 20) // Limit to 20 bookmarks
    }

    // Fallback: Check localStorage for user-saved bookmarks
    const savedBookmarks = localStorage.getItem("user_bookmarks")
    if (savedBookmarks) {
      return JSON.parse(savedBookmarks)
    }
  } catch (error) {
    console.log("[v0] Bookmark access failed, using simulated data:", error)
  }

  return []
}

// Attempt to get real browser history
export const attemptHistoryAccess = async (): Promise<BrowserSite[]> => {
  if (!isBrowserAPIAvailable()) return []

  try {
    // Check if the History API is available (Chrome extension context)
    if ("chrome" in window && (window as any).chrome?.history) {
      const historyItems = await new Promise<any[]>((resolve) => {
        ;(window as any).chrome.history.search(
          {
            text: "",
            maxResults: 50,
            startTime: Date.now() - 7 * 24 * 60 * 60 * 1000, // Last 7 days
          },
          (results: any[]) => {
            resolve(results)
          },
        )
      })

      return historyItems
        .map((item) => ({
          title: item.title || "Untitled",
          url: item.url,
          favicon: getFaviconUrl(item.url),
          visitCount: item.visitCount,
          lastVisited: new Date(item.lastVisitTime),
        }))
        .slice(0, 20)
    }

    // Fallback: Check localStorage for user browsing data
    const savedHistory = localStorage.getItem("user_history")
    if (savedHistory) {
      return JSON.parse(savedHistory)
    }
  } catch (error) {
    console.log("[v0] History access failed, using simulated data:", error)
  }

  return []
}

// Detect user location
export const getUserLocation = async (): Promise<UserLocation> => {
  const location: UserLocation = {}

  try {
    // Get timezone and locale from browser
    if (isBrowserAPIAvailable()) {
      location.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone
      location.locale = navigator.language || "en-US"
    }

    // Attempt to get geolocation (requires user permission)
    if (navigator.geolocation) {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          timeout: 5000,
          enableHighAccuracy: false,
        })
      })

      // Use reverse geocoding to get city/country (simplified)
      const { latitude, longitude } = position.coords
      console.log("[v0] User location detected:", { latitude, longitude })

      // In a real app, you'd use a geocoding service here
      // For now, we'll store coordinates and use timezone for location
      location.city = location.timezone?.split("/")[1]?.replace("_", " ")
      location.country = location.timezone?.split("/")[0]
    }
  } catch (error) {
    console.log("[v0] Location access denied or failed:", error)
    // Fallback to timezone-based location
    if (location.timezone) {
      location.city = location.timezone.split("/")[1]?.replace("_", " ")
      location.country = location.timezone.split("/")[0]
    }
  }

  return location
}

export const getBrowserData = async (): Promise<{
  favorites: BrowserSite[]
  recentHistory: BrowserSite[]
  topSites: BrowserSite[]
  timeAnalytics: TimeAnalytics[]
  userLocation: UserLocation
}> => {
  // Attempt to get real browser data
  const [realBookmarks, realHistory, userLocation] = await Promise.all([
    attemptBookmarkAccess(),
    attemptHistoryAccess(),
    getUserLocation(),
  ])

  // Use real data if available, otherwise fall back to simulated data
  const simulatedData = getSimulatedBrowserData()

  const favorites = realBookmarks.length > 0 ? realBookmarks : simulatedData.favorites
  const recentHistory = realHistory.length > 0 ? realHistory : simulatedData.recentHistory

  // Generate top sites from favorites and history
  const allSites = [...favorites, ...recentHistory]
  const siteMap = new Map<string, BrowserSite>()

  allSites.forEach((site) => {
    const existing = siteMap.get(site.url)
    if (existing) {
      existing.visitCount = (existing.visitCount || 0) + (site.visitCount || 1)
      if (site.lastVisited && (!existing.lastVisited || site.lastVisited > existing.lastVisited)) {
        existing.lastVisited = site.lastVisited
      }
    } else {
      siteMap.set(site.url, { ...site })
    }
  })

  const topSites = Array.from(siteMap.values())
    .sort((a, b) => (b.visitCount || 0) - (a.visitCount || 0))
    .slice(0, 6)

  return {
    favorites,
    recentHistory,
    topSites: topSites.length > 0 ? topSites : simulatedData.topSites,
    timeAnalytics: simulatedData.timeAnalytics, // Keep simulated for now
    userLocation,
  }
}

// Simulate browser data (fallback when real data isn't available)
export const getSimulatedBrowserData = (): {
  favorites: BrowserSite[]
  recentHistory: BrowserSite[]
  topSites: BrowserSite[]
  timeAnalytics: TimeAnalytics[]
} => {
  const favorites: BrowserSite[] = [
    {
      title: "Gmail",
      url: "https://mail.google.com",
      visitCount: 45,
      lastVisited: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      timeSpent: 7200, // 2 hours
    },
    {
      title: "GitHub",
      url: "https://github.com",
      visitCount: 32,
      lastVisited: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      timeSpent: 5400, // 1.5 hours
    },
    {
      title: "Stack Overflow",
      url: "https://stackoverflow.com",
      visitCount: 28,
      lastVisited: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
      timeSpent: 3600, // 1 hour
    },
    {
      title: "YouTube",
      url: "https://youtube.com",
      visitCount: 24,
      lastVisited: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
      timeSpent: 9000, // 2.5 hours
    },
    {
      title: "Vercel Dashboard",
      url: "https://vercel.com/dashboard",
      visitCount: 18,
      lastVisited: new Date(Date.now() - 1000 * 60 * 60 * 8), // 8 hours ago
      timeSpent: 2700, // 45 minutes
    },
  ]

  const recentHistory: BrowserSite[] = [
    {
      title: "React Documentation - Hooks",
      url: "https://react.dev/reference/react/hooks",
      lastVisited: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
      timeSpent: 900, // 15 minutes
    },
    {
      title: "MDN Web Docs - CSS Grid",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout",
      lastVisited: new Date(Date.now() - 1000 * 60 * 45), // 45 minutes ago
      timeSpent: 1200, // 20 minutes
    },
    {
      title: "Tailwind CSS Documentation",
      url: "https://tailwindcss.com/docs",
      lastVisited: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
      timeSpent: 600, // 10 minutes
    },
    {
      title: "Next.js App Router",
      url: "https://nextjs.org/docs/app",
      lastVisited: new Date(Date.now() - 1000 * 60 * 90), // 1.5 hours ago
      timeSpent: 1800, // 30 minutes
    },
  ]

  const topSites: BrowserSite[] = favorites.slice(0, 6)

  const timeAnalytics: TimeAnalytics[] = [
    { domain: "github.com", category: "Development", timeSpent: 14400, visitCount: 32, percentage: 35 },
    { domain: "stackoverflow.com", category: "Development", timeSpent: 7200, visitCount: 28, percentage: 18 },
    { domain: "youtube.com", category: "Entertainment", timeSpent: 9000, visitCount: 24, percentage: 22 },
    { domain: "mail.google.com", category: "Communication", timeSpent: 5400, visitCount: 45, percentage: 13 },
    { domain: "twitter.com", category: "Social", timeSpent: 3600, visitCount: 15, percentage: 9 },
    { domain: "reddit.com", category: "Social", timeSpent: 1800, visitCount: 8, percentage: 3 },
  ]

  return { favorites, recentHistory, topSites, timeAnalytics }
}

// Format time duration
export const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)

  if (hours > 0) {
    return `${hours}h ${minutes}m`
  }
  return `${minutes}m`
}

// Format relative time
export const formatRelativeTime = (date: Date): string => {
  const now = new Date()
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

  if (diffInSeconds < 60) return "Just now"
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`
  return `${Math.floor(diffInSeconds / 86400)}d ago`
}

// Save user data to localStorage
export const saveUserBrowsingData = (type: "bookmarks" | "history", data: BrowserSite[]) => {
  if (!isBrowserAPIAvailable()) return

  try {
    const key = type === "bookmarks" ? "user_bookmarks" : "user_history"
    localStorage.setItem(key, JSON.stringify(data))
    console.log(`[v0] Saved ${data.length} ${type} to localStorage`)
  } catch (error) {
    console.log(`[v0] Failed to save ${type}:`, error)
  }
}

// Manually add bookmark
export const addBookmark = (site: BrowserSite) => {
  if (!isBrowserAPIAvailable()) return

  try {
    const existing = localStorage.getItem("user_bookmarks")
    const bookmarks: BrowserSite[] = existing ? JSON.parse(existing) : []

    // Check if bookmark already exists
    const existingIndex = bookmarks.findIndex((b) => b.url === site.url)
    if (existingIndex >= 0) {
      bookmarks[existingIndex] = { ...bookmarks[existingIndex], ...site }
    } else {
      bookmarks.unshift(site)
    }

    // Keep only latest 50 bookmarks
    const trimmedBookmarks = bookmarks.slice(0, 50)
    localStorage.setItem("user_bookmarks", JSON.stringify(trimmedBookmarks))

    console.log("[v0] Bookmark added:", site.title)
  } catch (error) {
    console.log("[v0] Failed to add bookmark:", error)
  }
}
