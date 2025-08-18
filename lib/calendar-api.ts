// Calendar integration utilities
export interface CalendarEvent {
  id: string
  title: string
  description?: string
  startTime: Date
  endTime: Date
  location?: string
  isAllDay: boolean
  source: "manual" | "google" | "outlook"
  reminderMinutes?: number
}

// Get today's events
export const getTodaysEvents = async (): Promise<CalendarEvent[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())

  // Simulated events for today
  const events: CalendarEvent[] = [
    {
      id: "1",
      title: "Team Standup",
      description: "Daily team sync meeting",
      startTime: new Date(today.getTime() + 10 * 60 * 60 * 1000), // 10 AM
      endTime: new Date(today.getTime() + 10.5 * 60 * 60 * 1000), // 10:30 AM
      location: "Conference Room A",
      isAllDay: false,
      source: "google",
      reminderMinutes: 15,
    },
    {
      id: "2",
      title: "Project Review",
      description: "Quarterly project review with stakeholders",
      startTime: new Date(today.getTime() + 14 * 60 * 60 * 1000), // 2 PM
      endTime: new Date(today.getTime() + 15 * 60 * 60 * 1000), // 3 PM
      location: "Zoom Meeting",
      isAllDay: false,
      source: "outlook",
      reminderMinutes: 30,
    },
    {
      id: "3",
      title: "Lunch with Client",
      startTime: new Date(today.getTime() + 12 * 60 * 60 * 1000), // 12 PM
      endTime: new Date(today.getTime() + 13 * 60 * 60 * 1000), // 1 PM
      location: "Downtown Restaurant",
      isAllDay: false,
      source: "manual",
    },
  ]

  // Filter events that haven't passed yet
  return events.filter((event) => event.endTime > now)
}

// Get upcoming events (next 7 days)
export const getUpcomingEvents = async (): Promise<CalendarEvent[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 600))

  const now = new Date()
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000)

  const events: CalendarEvent[] = [
    {
      id: "4",
      title: "Doctor Appointment",
      startTime: new Date(tomorrow.getTime() + 9 * 60 * 60 * 1000), // 9 AM tomorrow
      endTime: new Date(tomorrow.getTime() + 10 * 60 * 60 * 1000), // 10 AM tomorrow
      location: "Medical Center",
      isAllDay: false,
      source: "manual",
      reminderMinutes: 60,
    },
    {
      id: "5",
      title: "Weekend Trip",
      startTime: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
      endTime: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
      isAllDay: true,
      source: "google",
    },
  ]

  return events
}

// Format time for display
export const formatEventTime = (date: Date): string => {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
}

// Format date for display
export const formatEventDate = (date: Date): string => {
  const today = new Date()
  const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000)

  if (date.toDateString() === today.toDateString()) {
    return "Today"
  } else if (date.toDateString() === tomorrow.toDateString()) {
    return "Tomorrow"
  } else {
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    })
  }
}

// Get time until event
export const getTimeUntilEvent = (eventTime: Date): string => {
  const now = new Date()
  const diffMs = eventTime.getTime() - now.getTime()

  if (diffMs < 0) return "Started"

  const diffMinutes = Math.floor(diffMs / (1000 * 60))
  const diffHours = Math.floor(diffMinutes / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffDays > 0) return `in ${diffDays}d`
  if (diffHours > 0) return `in ${diffHours}h`
  if (diffMinutes > 0) return `in ${diffMinutes}m`
  return "Starting soon"
}
