"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, MapPin, Plus, RefreshCw, Video, Shield, ExternalLink } from "lucide-react"
import {
  getTodaysEvents,
  getUpcomingEvents,
  formatEventTime,
  getTimeUntilEvent,
  type CalendarEvent,
} from "@/lib/calendar-api"

export default function CalendarWidget() {
  const [todaysEvents, setTodaysEvents] = useState<CalendarEvent[]>([])
  const [upcomingEvents, setUpcomingEvents] = useState<CalendarEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showUpcoming, setShowUpcoming] = useState(false)
  const [hasCalendarPermission, setHasCalendarPermission] = useState<boolean | null>(null)
  const [permissionRequested, setPermissionRequested] = useState(false)

  const requestCalendarPermission = async () => {
    try {
      setPermissionRequested(true)

      // Check if we can access calendar APIs
      if ("permissions" in navigator) {
        // Request calendar access (this is a placeholder - real implementation would use OAuth)
        const result = await navigator.permissions.query({ name: "calendar" as any })
        if (result.state === "granted") {
          setHasCalendarPermission(true)
          loadCalendarData()
        } else {
          // Simulate OAuth flow for Google Calendar
          const userConsent = window.confirm(
            "To display your real calendar events, we need access to your calendar. This will redirect you to sign in with your calendar provider (Google, Outlook, etc.). Continue?",
          )

          if (userConsent) {
            // In a real app, this would redirect to OAuth
            console.log("[v0] Calendar OAuth flow would start here")
            setHasCalendarPermission(true)
            loadCalendarData()
          } else {
            setHasCalendarPermission(false)
          }
        }
      } else {
        // Fallback for browsers without permissions API
        const userConsent = window.confirm(
          "To show your real calendar events, please connect your calendar account. Continue?",
        )
        setHasCalendarPermission(userConsent)
        if (userConsent) {
          loadCalendarData()
        }
      }
    } catch (err) {
      console.error("[v0] Calendar permission error:", err)
      setHasCalendarPermission(false)
      setError("Unable to access calendar. Using demo data.")
      loadCalendarData()
    }
  }

  const loadCalendarData = async () => {
    try {
      setLoading(true)
      setError(null)

      const [todayEvents, upcoming] = await Promise.all([getTodaysEvents(), getUpcomingEvents()])

      setTodaysEvents(todayEvents)
      setUpcomingEvents(upcoming)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load calendar data")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (hasCalendarPermission === null && !permissionRequested) {
      // Auto-request permission or load demo data
      loadCalendarData()
    } else if (hasCalendarPermission) {
      loadCalendarData()

      // Refresh every 5 minutes
      const interval = setInterval(loadCalendarData, 5 * 60 * 1000)
      return () => clearInterval(interval)
    }
  }, [hasCalendarPermission, permissionRequested])

  const getSourceColor = (source: string) => {
    switch (source) {
      case "google":
        return "bg-blue-100 text-blue-700"
      case "outlook":
        return "bg-orange-100 text-orange-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const getSourceIcon = (location?: string) => {
    if (location?.toLowerCase().includes("zoom") || location?.toLowerCase().includes("meet")) {
      return <Video className="w-3 h-3" />
    }
    if (location) {
      return <MapPin className="w-3 h-3" />
    }
    return null
  }

  if (hasCalendarPermission === false && !loading) {
    return (
      <Card className="h-full bg-gradient-to-br from-yellow-50 to-orange-100 border-yellow-200/50 shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-700 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-orange-500" />
            Calendar Access
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="text-center space-y-3">
            <Shield className="w-8 h-8 text-orange-500 mx-auto" />
            <div>
              <p className="text-sm font-medium text-gray-800">Connect Your Calendar</p>
              <p className="text-xs text-gray-600 mt-1">Grant access to display your real events and schedule</p>
            </div>
            <div className="space-y-2">
              <Button
                onClick={requestCalendarPermission}
                size="sm"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white"
              >
                <ExternalLink className="w-3 h-3 mr-2" />
                Connect Calendar
              </Button>
              <Button onClick={loadCalendarData} variant="outline" size="sm" className="w-full text-xs bg-transparent">
                Use Demo Data
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (loading) {
    return (
      <Card className="h-full bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-700 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-green-500" />
            Calendar
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex items-center justify-center h-32">
            <RefreshCw className="w-6 h-6 animate-spin text-green-500" />
          </div>
        </CardContent>
      </Card>
    )
  }

  const displayEvents = showUpcoming ? upcomingEvents : todaysEvents
  const hasEvents = displayEvents.length > 0

  return (
    <Card className="h-full bg-gradient-to-br from-green-50 to-emerald-100 border-green-200/50 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-700 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-green-500" />
          {showUpcoming ? "Upcoming Events" : "Today's Schedule"}
          {hasCalendarPermission && (
            <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">
              Connected
            </Badge>
          )}
        </CardTitle>
        <div className="flex gap-1">
          <Button variant="ghost" size="sm" onClick={() => setShowUpcoming(!showUpcoming)} className="h-6 px-2 text-xs">
            {showUpcoming ? "Today" : "Upcoming"}
          </Button>
          <Button variant="ghost" size="sm" onClick={loadCalendarData} className="h-6 w-6 p-0">
            <RefreshCw className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3">
          {error && (
            <div className="text-center py-2 text-red-600 text-sm">
              <p>{error}</p>
              <Button variant="ghost" size="sm" onClick={loadCalendarData} className="mt-1">
                Try Again
              </Button>
            </div>
          )}

          {!error && hasEvents && (
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {displayEvents.map((event) => (
                <div key={event.id} className="p-3 bg-white/70 rounded-lg border border-green-200/50 space-y-2">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate" title={event.title}>
                        {event.title}
                      </p>
                      {event.description && (
                        <p className="text-xs text-gray-600 truncate" title={event.description}>
                          {event.description}
                        </p>
                      )}
                    </div>
                    <Badge variant="secondary" className={`text-xs ${getSourceColor(event.source)}`}>
                      {event.source}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {event.isAllDay ? (
                          <span>All day</span>
                        ) : (
                          <span>
                            {formatEventTime(event.startTime)} - {formatEventTime(event.endTime)}
                          </span>
                        )}
                      </div>
                      {event.location && (
                        <div className="flex items-center gap-1">
                          {getSourceIcon(event.location)}
                          <span className="truncate max-w-20" title={event.location}>
                            {event.location}
                          </span>
                        </div>
                      )}
                    </div>
                    <span className="text-green-600 font-medium">{getTimeUntilEvent(event.startTime)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!error && !hasEvents && (
            <div className="text-center py-6 text-gray-500">
              <Calendar className="w-8 h-8 mx-auto mb-2 text-gray-300" />
              <p className="text-sm">{showUpcoming ? "No upcoming events" : "No events today"}</p>
              <p className="text-xs">Your schedule is clear!</p>
            </div>
          )}

          {/* Quick Add Event Button */}
          <Button variant="outline" size="sm" className="w-full bg-white/50 hover:bg-white/70 border-green-200">
            <Plus className="w-4 h-4 mr-2" />
            Add Event
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
