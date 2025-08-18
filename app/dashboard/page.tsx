import { createClient, isSupabaseConfigured } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import DashboardHeader from "@/components/dashboard/dashboard-header"
import SearchBar from "@/components/dashboard/search-bar"
import WidgetGrid from "@/components/dashboard/widget-grid"
import FavoritesWidget from "@/components/dashboard/widgets/favorites-widget"
import HistoryWidget from "@/components/dashboard/widgets/history-widget"
import TimeAnalyticsWidget from "@/components/dashboard/widgets/time-analytics-widget"
import TopSitesWidget from "@/components/dashboard/widgets/top-sites-widget"
import CalendarWidget from "@/components/dashboard/widgets/calendar-widget"
import WeatherWidget from "@/components/dashboard/widgets/weather-widget"
import SocialMediaWidget from "@/components/dashboard/widgets/social-media-widget"
import { PlaceholderWidgets } from "@/components/dashboard/placeholder-widgets"

export default async function DashboardPage() {
  if (!isSupabaseConfigured) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-900">
        <h1 className="text-2xl font-bold mb-4 text-white">Connect Supabase to get started</h1>
      </div>
    )
  }

  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const widgets = [
    {
      id: "favorites",
      title: "Favorites",
      type: "favorites",
      size: "small" as const,
      content: <FavoritesWidget />,
    },
    {
      id: "recent-history",
      title: "Recent History",
      type: "history",
      size: "small" as const,
      content: <HistoryWidget />,
    },
    {
      id: "top-sites",
      title: "Most Visited",
      type: "top-sites",
      size: "medium" as const,
      content: <TopSitesWidget />,
    },
    {
      id: "time-analytics",
      title: "Time Analytics",
      type: "analytics",
      size: "medium" as const,
      content: <TimeAnalyticsWidget />,
    },
    {
      id: "calendar",
      title: "Calendar",
      type: "calendar",
      size: "medium" as const,
      content: <CalendarWidget />,
    },
    {
      id: "weather",
      title: "Weather",
      type: "weather",
      size: "small" as const,
      content: <WeatherWidget />,
    },
    {
      id: "social",
      title: "Social Media",
      type: "social",
      size: "medium" as const,
      content: <SocialMediaWidget />,
    },
    {
      id: "news",
      title: "Latest News",
      type: "news",
      size: "small" as const,
      content: PlaceholderWidgets.news,
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <DashboardHeader userEmail={user.email} />

      <main className="container mx-auto px-4 py-8">
        {/* Search Section */}
        <div className="mb-8">
          <SearchBar />
        </div>

        {/* Widget Grid */}
        <WidgetGrid widgets={widgets} onAddWidget={() => console.log("Add widget clicked")} />
      </main>
    </div>
  )
}
