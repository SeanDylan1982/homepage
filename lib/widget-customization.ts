"use client"

import type React from "react"

export interface WidgetLayout {
  id: string
  widgetId: string
  position: number
  size: "small" | "medium" | "large"
  isVisible: boolean
  gridColumn?: number
  gridRow?: number
}

export interface DraggedWidget {
  id: string
  title: string
  type: string
  size: "small" | "medium" | "large"
  content: React.ReactNode
  position: number
}

// Default widget configurations
export const DEFAULT_WIDGET_LAYOUTS: WidgetLayout[] = [
  { id: "favorites", widgetId: "favorites", position: 0, size: "small", isVisible: true },
  { id: "recent-history", widgetId: "recent-history", position: 1, size: "small", isVisible: true },
  { id: "weather", widgetId: "weather", position: 2, size: "small", isVisible: true },
  { id: "calendar", widgetId: "calendar", position: 3, size: "medium", isVisible: true },
  { id: "top-sites", widgetId: "top-sites", position: 4, size: "medium", isVisible: true },
  { id: "time-analytics", widgetId: "time-analytics", position: 5, size: "medium", isVisible: true },
  { id: "social", widgetId: "social", position: 6, size: "medium", isVisible: true },
  { id: "news", widgetId: "news", position: 7, size: "small", isVisible: true },
]

// Available widget sizes
export const WIDGET_SIZES = {
  small: { name: "Small", gridClass: "col-span-1 row-span-1", description: "1x1 grid" },
  medium: { name: "Medium", gridClass: "col-span-2 row-span-1", description: "2x1 grid" },
  large: { name: "Large", gridClass: "col-span-2 row-span-2", description: "2x2 grid" },
} as const

// Get widget layout from localStorage (fallback before database)
export const getStoredWidgetLayout = (): WidgetLayout[] => {
  if (typeof window === "undefined") return DEFAULT_WIDGET_LAYOUTS

  try {
    const stored = localStorage.getItem("widget-layout")
    if (stored) {
      return JSON.parse(stored)
    }
  } catch (error) {
    console.error("Failed to parse stored widget layout:", error)
  }

  return DEFAULT_WIDGET_LAYOUTS
}

// Save widget layout to localStorage
export const saveWidgetLayout = (layout: WidgetLayout[]): void => {
  if (typeof window === "undefined") return

  try {
    localStorage.setItem("widget-layout", JSON.stringify(layout))
  } catch (error) {
    console.error("Failed to save widget layout:", error)
  }
}

// Reorder widgets after drag and drop
export const reorderWidgets = (widgets: DraggedWidget[], startIndex: number, endIndex: number): DraggedWidget[] => {
  const result = Array.from(widgets)
  const [removed] = result.splice(startIndex, 1)
  result.splice(endIndex, 0, removed)

  // Update positions
  return result.map((widget, index) => ({
    ...widget,
    position: index,
  }))
}

// Update widget size
export const updateWidgetSize = (
  layout: WidgetLayout[],
  widgetId: string,
  newSize: "small" | "medium" | "large",
): WidgetLayout[] => {
  return layout.map((item) => (item.widgetId === widgetId ? { ...item, size: newSize } : item))
}

// Toggle widget visibility
export const toggleWidgetVisibility = (layout: WidgetLayout[], widgetId: string): WidgetLayout[] => {
  return layout.map((item) => (item.widgetId === widgetId ? { ...item, isVisible: !item.isVisible } : item))
}

// Reset to default layout
export const resetToDefaultLayout = (): WidgetLayout[] => {
  const defaultLayout = [...DEFAULT_WIDGET_LAYOUTS]
  saveWidgetLayout(defaultLayout)
  return defaultLayout
}

// Simulate saving to database (in production, this would be a real API call)
export const saveLayoutToDatabase = async (layout: WidgetLayout[]): Promise<void> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  // Save to localStorage as fallback
  saveWidgetLayout(layout)

  console.log("Layout saved to database:", layout)
}

// Get grid classes for widget size
export const getGridClasses = (size: "small" | "medium" | "large"): string => {
  return WIDGET_SIZES[size].gridClass
}
