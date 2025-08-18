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

// Simulate browser data (since real browser data requires extensions)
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
