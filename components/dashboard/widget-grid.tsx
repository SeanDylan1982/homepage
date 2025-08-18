"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import DraggableWidget from "./draggable-widget"
import WidgetCustomizationPanel from "./widget-customization-panel"
import {
  getStoredWidgetLayout,
  saveLayoutToDatabase,
  resetToDefaultLayout,
  type WidgetLayout,
  type DraggedWidget,
} from "@/lib/widget-customization"

interface Widget {
  id: string
  title: string
  type: string
  size: "small" | "medium" | "large"
  content: React.ReactNode
}

interface WidgetGridProps {
  widgets: Widget[]
  onAddWidget?: () => void
}

export default function WidgetGrid({ widgets, onAddWidget }: WidgetGridProps) {
  const [layout, setLayout] = useState<WidgetLayout[]>([])
  const [draggedWidget, setDraggedWidget] = useState<string | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)

  // Initialize layout from storage
  useEffect(() => {
    const storedLayout = getStoredWidgetLayout()
    setLayout(storedLayout)
  }, [])

  // Create ordered widgets based on layout
  const orderedWidgets: DraggedWidget[] = layout
    .filter((layoutItem) => layoutItem.isVisible)
    .sort((a, b) => a.position - b.position)
    .map((layoutItem) => {
      const widget = widgets.find((w) => w.id === layoutItem.widgetId)
      return widget
        ? {
            ...widget,
            size: layoutItem.size,
            position: layoutItem.position,
          }
        : null
    })
    .filter(Boolean) as DraggedWidget[]

  const handleDragStart = (e: React.DragEvent, widgetId: string) => {
    setDraggedWidget(widgetId)
    e.dataTransfer.effectAllowed = "move"
    e.dataTransfer.setData("text/html", widgetId)
  }

  const handleDragEnd = () => {
    setDraggedWidget(null)
    setDragOverIndex(null)
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
    setDragOverIndex(index)
  }

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault()

    if (!draggedWidget) return

    const draggedIndex = orderedWidgets.findIndex((w) => w.id === draggedWidget)
    if (draggedIndex === -1 || draggedIndex === dropIndex) return

    // Reorder widgets
    const newOrderedWidgets = [...orderedWidgets]
    const [draggedItem] = newOrderedWidgets.splice(draggedIndex, 1)
    newOrderedWidgets.splice(dropIndex, 0, draggedItem)

    // Update layout with new positions
    const newLayout = layout.map((layoutItem) => {
      const newIndex = newOrderedWidgets.findIndex((w) => w.id === layoutItem.widgetId)
      return newIndex !== -1 ? { ...layoutItem, position: newIndex } : layoutItem
    })

    setLayout(newLayout)
    saveLayoutToDatabase(newLayout)
    setDragOverIndex(null)
  }

  const handleSizeChange = (widgetId: string, newSize: "small" | "medium" | "large") => {
    const newLayout = layout.map((item) => (item.widgetId === widgetId ? { ...item, size: newSize } : item))
    setLayout(newLayout)
    saveLayoutToDatabase(newLayout)
  }

  const handleVisibilityToggle = (widgetId: string) => {
    const newLayout = layout.map((item) =>
      item.widgetId === widgetId ? { ...item, isVisible: !item.isVisible } : item,
    )
    setLayout(newLayout)
    saveLayoutToDatabase(newLayout)
  }

  const handleLayoutChange = (newLayout: WidgetLayout[]) => {
    setLayout(newLayout)
    saveLayoutToDatabase(newLayout)
  }

  const handleResetLayout = () => {
    const defaultLayout = resetToDefaultLayout()
    setLayout(defaultLayout)
  }

  const visibleWidgetCount = layout.filter((item) => item.isVisible).length
  const totalWidgetCount = widgets.length
  const showAddButton = visibleWidgetCount < totalWidgetCount

  return (
    <div className="space-y-6">
      {/* Customization Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold text-gray-800">Your Dashboard</h2>
          <WidgetCustomizationPanel
            layout={layout}
            onLayoutChange={handleLayoutChange}
            onResetLayout={handleResetLayout}
          />
        </div>
        {showAddButton && (
          <Button variant="outline" size="sm" onClick={onAddWidget} className="bg-white/80 backdrop-blur-sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Widget
          </Button>
        )}
      </div>

      {/* Widget Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 auto-rows-[200px] p-4">
        {orderedWidgets.map((widget, index) => (
          <div
            key={widget.id}
            onDragOver={(e) => handleDragOver(e, index)}
            onDrop={(e) => handleDrop(e, index)}
            className={`relative ${
              dragOverIndex === index && draggedWidget !== widget.id
                ? "ring-2 ring-blue-400 ring-opacity-50 bg-blue-50/20 rounded-lg"
                : ""
            }`}
          >
            <DraggableWidget
              id={widget.id}
              title={widget.title}
              size={widget.size}
              isVisible={true}
              isDragging={draggedWidget === widget.id}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              onSizeChange={handleSizeChange}
              onVisibilityToggle={handleVisibilityToggle}
            >
              {widget.content}
            </DraggableWidget>
          </div>
        ))}

        {showAddButton && (
          <div
            className="col-span-1 row-span-1 border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors cursor-pointer group rounded-lg bg-white/40 backdrop-blur-sm m-2"
            onClick={onAddWidget}
          >
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <Plus className="w-8 h-8 text-gray-400 group-hover:text-blue-500 mx-auto mb-2" />
                <p className="text-sm text-gray-500 group-hover:text-blue-600">Add Widget</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Drag Instructions */}
      {draggedWidget && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg z-50">
          <p className="text-sm font-medium">Drag to reorder • Drop to place</p>
        </div>
      )}
    </div>
  )
}
