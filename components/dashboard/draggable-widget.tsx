"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Grip, MoreVertical, Maximize2, Minimize2, EyeOff } from "lucide-react"
import { getGridClasses, WIDGET_SIZES } from "@/lib/widget-customization"

interface DraggableWidgetProps {
  id: string
  title: string
  size: "small" | "medium" | "large"
  isVisible: boolean
  isDragging: boolean
  children: React.ReactNode
  onDragStart: (e: React.DragEvent, id: string) => void
  onDragEnd: () => void
  onSizeChange: (id: string, size: "small" | "medium" | "large") => void
  onVisibilityToggle: (id: string) => void
}

export default function DraggableWidget({
  id,
  title,
  size,
  isVisible,
  isDragging,
  children,
  onDragStart,
  onDragEnd,
  onSizeChange,
  onVisibilityToggle,
}: DraggableWidgetProps) {
  const [isHovered, setIsHovered] = useState(false)

  if (!isVisible) {
    return null
  }

  const handleSizeChange = (newSize: "small" | "medium" | "large") => {
    onSizeChange(id, newSize)
  }

  return (
    <div
      className={`${getGridClasses(size)} transition-all duration-200 ${
        isDragging ? "opacity-50 scale-95 rotate-2" : "opacity-100 scale-100 rotate-0"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Card
        className={`h-full bg-white/90 backdrop-blur-sm border-white/30 shadow-lg hover:shadow-xl transition-all duration-200 group relative ${
          isDragging ? "ring-2 ring-blue-400 ring-opacity-50" : ""
        }`}
        draggable
        onDragStart={(e) => onDragStart(e, id)}
        onDragEnd={onDragEnd}
      >
        {/* Drag Handle and Controls */}
        <div
          className={`absolute top-3 right-3 flex items-center gap-1 transition-opacity duration-200 z-20 ${
            isHovered || isDragging ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Size Controls */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-7 w-7 p-0 bg-white/95 hover:bg-white shadow-sm">
                <MoreVertical className="w-3 h-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40 z-50">
              <DropdownMenuItem onClick={() => onVisibilityToggle(id)} className="text-xs">
                <EyeOff className="w-3 h-3 mr-2" />
                Hide Widget
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleSizeChange("small")}
                className={`text-xs ${size === "small" ? "bg-blue-50" : ""}`}
              >
                <Minimize2 className="w-3 h-3 mr-2" />
                Small (1x1)
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleSizeChange("medium")}
                className={`text-xs ${size === "medium" ? "bg-blue-50" : ""}`}
              >
                <Maximize2 className="w-3 h-3 mr-2" />
                Medium (2x1)
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleSizeChange("large")}
                className={`text-xs ${size === "large" ? "bg-blue-50" : ""}`}
              >
                <Maximize2 className="w-3 h-3 mr-2" />
                Large (2x2)
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Drag Handle */}
          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 p-0 cursor-grab active:cursor-grabbing bg-white/95 hover:bg-white shadow-sm"
          >
            <Grip className="w-3 h-3" />
          </Button>
        </div>

        {/* Size Indicator */}
        {(isHovered || isDragging) && (
          <div className="absolute top-3 left-3 z-10">
            <div className="px-2 py-1 bg-blue-600/90 text-white text-xs rounded-md font-medium shadow-sm backdrop-blur-sm">
              {WIDGET_SIZES[size].name}
            </div>
          </div>
        )}

        {/* Widget Content */}
        <div className={`p-4 pt-6 h-full ${isDragging ? "pointer-events-none" : ""}`}>{children}</div>

        {/* Drop Zone Indicator */}
        {isDragging && (
          <div className="absolute inset-0 border-2 border-dashed border-blue-400 bg-blue-50/20 rounded-lg flex items-center justify-center">
            <div className="text-blue-600 text-sm font-medium">Drop here</div>
          </div>
        )}
      </Card>
    </div>
  )
}
