import { Clock, Star, Calendar, Cloud, Newspaper, MessageCircle, BarChart3 } from "lucide-react"

export const PlaceholderWidgets = {
  favorites: (
    <div className="space-y-2">
      <div className="flex items-center gap-2 p-2 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors">
        <Star className="w-4 h-4 text-yellow-500" />
        <span className="text-sm">Gmail</span>
      </div>
      <div className="flex items-center gap-2 p-2 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors">
        <Star className="w-4 h-4 text-yellow-500" />
        <span className="text-sm">GitHub</span>
      </div>
      <div className="flex items-center gap-2 p-2 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors">
        <Star className="w-4 h-4 text-yellow-500" />
        <span className="text-sm">YouTube</span>
      </div>
    </div>
  ),

  recentHistory: (
    <div className="space-y-2">
      <div className="flex items-center gap-2 p-2 rounded-lg bg-gray-50">
        <Clock className="w-4 h-4 text-gray-500" />
        <span className="text-sm truncate">Stack Overflow - React Hooks</span>
      </div>
      <div className="flex items-center gap-2 p-2 rounded-lg bg-gray-50">
        <Clock className="w-4 h-4 text-gray-500" />
        <span className="text-sm truncate">MDN Web Docs</span>
      </div>
      <div className="flex items-center gap-2 p-2 rounded-lg bg-gray-50">
        <Clock className="w-4 h-4 text-gray-500" />
        <span className="text-sm truncate">Vercel Dashboard</span>
      </div>
    </div>
  ),

  calendar: (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Calendar className="w-5 h-5 text-blue-600" />
        <span className="font-medium text-sm">Today's Schedule</span>
      </div>
      <div className="space-y-2">
        <div className="p-2 bg-blue-50 rounded-lg">
          <p className="text-xs text-blue-600 font-medium">10:00 AM</p>
          <p className="text-sm">Team Meeting</p>
        </div>
        <div className="p-2 bg-green-50 rounded-lg">
          <p className="text-xs text-green-600 font-medium">2:00 PM</p>
          <p className="text-sm">Project Review</p>
        </div>
      </div>
    </div>
  ),

  weather: (
    <div className="text-center space-y-2">
      <Cloud className="w-8 h-8 text-blue-500 mx-auto" />
      <div>
        <p className="text-2xl font-bold">72°F</p>
        <p className="text-sm text-gray-600">Partly Cloudy</p>
        <p className="text-xs text-gray-500">San Francisco, CA</p>
      </div>
    </div>
  ),

  news: (
    <div className="space-y-2">
      <div className="flex items-start gap-2">
        <Newspaper className="w-4 h-4 text-gray-500 mt-1" />
        <div>
          <p className="text-sm font-medium line-clamp-2">Tech Industry Updates</p>
          <p className="text-xs text-gray-500">2 hours ago</p>
        </div>
      </div>
      <div className="flex items-start gap-2">
        <Newspaper className="w-4 h-4 text-gray-500 mt-1" />
        <div>
          <p className="text-sm font-medium line-clamp-2">Market Analysis</p>
          <p className="text-xs text-gray-500">4 hours ago</p>
        </div>
      </div>
    </div>
  ),

  social: (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <MessageCircle className="w-5 h-5 text-blue-600" />
        <span className="text-xs bg-red-500 text-white px-2 py-1 rounded-full">3</span>
      </div>
      <div className="space-y-2">
        <div className="p-2 bg-blue-50 rounded-lg">
          <p className="text-xs text-blue-600">Twitter</p>
          <p className="text-sm">2 new mentions</p>
        </div>
        <div className="p-2 bg-purple-50 rounded-lg">
          <p className="text-xs text-purple-600">LinkedIn</p>
          <p className="text-sm">1 message</p>
        </div>
      </div>
    </div>
  ),

  analytics: (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <BarChart3 className="w-5 h-5 text-green-600" />
        <span className="font-medium text-sm">Time Spent Today</span>
      </div>
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-xs">Work</span>
          <span className="text-xs font-medium">4.2h</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-blue-600 h-2 rounded-full" style={{ width: "70%" }}></div>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs">Social</span>
          <span className="text-xs font-medium">1.8h</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-green-600 h-2 rounded-full" style={{ width: "30%" }}></div>
        </div>
      </div>
    </div>
  ),
}
