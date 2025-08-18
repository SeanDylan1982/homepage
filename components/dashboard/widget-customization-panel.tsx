"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Settings, RotateCcw } from "lucide-react"
import { WIDGET_SIZES, type WidgetLayout } from "@/lib/widget-customization"

interface WidgetCustomizationPanelProps {
  layout: WidgetLayout[]
  onLayoutChange: (layout: WidgetLayout[]) => void
  onResetLayout: () => void
}

export default function WidgetCustomizationPanel({
  layout,
  onLayoutChange,
  onResetLayout,
}: WidgetCustomizationPanelProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleSizeChange = (widgetId: string, newSize: "small" | "medium" | "large") => {
    const updatedLayout = layout.map((item) => (item.widgetId === widgetId ? { ...item, size: newSize } : item))
    onLayoutChange(updatedLayout)
  }

  const handleVisibilityToggle = (widgetId: string) => {
    const updatedLayout = layout.map((item) =>
      item.widgetId === widgetId ? { ...item, isVisible: !item.isVisible } : item,
    )
    onLayoutChange(updatedLayout)
  }

  const visibleWidgets = layout.filter((item) => item.isVisible).length
  const totalWidgets = layout.length

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="bg-white/80 backdrop-blur-sm">
          <Settings className="w-4 h-4 mr-2" />
          Customize Layout
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            Widget Customization
            <Badge variant="secondary" className="text-xs">
              {visibleWidgets}/{totalWidgets} visible
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
            <div>
              <p className="text-sm font-medium">Reset Layout</p>
              <p className="text-xs text-gray-600">Restore default widget arrangement</p>
            </div>
            <Button variant="outline" size="sm" onClick={onResetLayout}>
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-medium">Widget Settings</h3>
            {layout
              .sort((a, b) => a.position - b.position)
              .map((widget) => (
                <div key={widget.widgetId} className="p-3 border rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium capitalize">{widget.widgetId.replace("-", " ")}</span>
                      <Badge variant={widget.isVisible ? "default" : "secondary"} className="text-xs">
                        {widget.isVisible ? "Visible" : "Hidden"}
                      </Badge>
                    </div>
                    <Switch
                      checked={widget.isVisible}
                      onCheckedChange={() => handleVisibilityToggle(widget.widgetId)}
                    />
                  </div>

                  {widget.isVisible && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-medium text-gray-600">Size</label>
                        <Select
                          value={widget.size}
                          onValueChange={(value: "small" | "medium" | "large") =>
                            handleSizeChange(widget.widgetId, value)
                          }
                        >
                          <SelectTrigger className="w-24 h-7 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(WIDGET_SIZES).map(([key, config]) => (
                              <SelectItem key={key} value={key} className="text-xs">
                                {config.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <p className="text-xs text-gray-500">{WIDGET_SIZES[widget.size].description}</p>
                    </div>
                  )}
                </div>
              ))}
          </div>

          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-600">
              💡 Tip: Drag widgets by their grip handle to reorder them on your dashboard.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
