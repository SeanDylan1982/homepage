"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Cloud, Sun, CloudRain, Wind, Droplets, Thermometer, MapPin, RefreshCw } from "lucide-react"
import {
  getCurrentLocation,
  getWeatherData,
  getWeatherForecast,
  formatTemperature,
  type WeatherData,
  type WeatherForecast,
  type LocationData,
} from "@/lib/weather-api"

export default function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [forecast, setForecast] = useState<WeatherForecast[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [location, setLocation] = useState<LocationData | null>(null)

  const loadWeatherData = async () => {
    try {
      setLoading(true)
      setError(null)

      // Get user location
      const userLocation = await getCurrentLocation()
      setLocation(userLocation)

      // Fetch weather data
      const [weatherData, forecastData] = await Promise.all([
        getWeatherData(userLocation),
        getWeatherForecast(userLocation),
      ])

      setWeather(weatherData)
      setForecast(forecastData)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load weather data")
      // Fallback to default location
      const defaultLocation = { latitude: 37.7749, longitude: -122.4194, city: "San Francisco", country: "US" }
      try {
        const weatherData = await getWeatherData(defaultLocation)
        setWeather(weatherData)
        setLocation(defaultLocation)
      } catch {
        setError("Unable to load weather data")
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadWeatherData()
  }, [])

  const getWeatherIcon = (description: string) => {
    const desc = description.toLowerCase()
    if (desc.includes("sun") || desc.includes("clear")) return <Sun className="w-8 h-8 text-yellow-500" />
    if (desc.includes("rain") || desc.includes("drizzle")) return <CloudRain className="w-8 h-8 text-blue-500" />
    if (desc.includes("cloud")) return <Cloud className="w-8 h-8 text-gray-500" />
    return <Cloud className="w-8 h-8 text-gray-500" />
  }

  if (loading) {
    return (
      <Card className="h-full bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-700 flex items-center gap-2">
            <Cloud className="w-4 h-4 text-blue-500" />
            Weather
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex items-center justify-center h-32">
            <RefreshCw className="w-6 h-6 animate-spin text-blue-500" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (error || !weather) {
    return (
      <Card className="h-full bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-700 flex items-center gap-2">
            <Cloud className="w-4 h-4 text-blue-500" />
            Weather
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={loadWeatherData} className="h-6 w-6 p-0">
            <RefreshCw className="w-4 h-4" />
          </Button>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="text-center py-4 text-gray-500">
            <Cloud className="w-8 h-8 mx-auto mb-2 text-gray-300" />
            <p className="text-sm">{error || "Unable to load weather"}</p>
            <Button variant="ghost" size="sm" onClick={loadWeatherData} className="mt-2">
              Try Again
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="h-full bg-gradient-to-br from-blue-50 to-sky-100 border-blue-200/50 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-700 flex items-center gap-2">
          <Cloud className="w-4 h-4 text-blue-500" />
          Weather
        </CardTitle>
        <Button variant="ghost" size="sm" onClick={loadWeatherData} className="h-6 w-6 p-0">
          <RefreshCw className="w-4 h-4" />
        </Button>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-4">
          {/* Current Weather */}
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">{getWeatherIcon(weather.description)}</div>
            <div className="space-y-1">
              <p className="text-3xl font-bold text-gray-800">{formatTemperature(weather.temperature)}</p>
              <p className="text-sm text-gray-600">{weather.description}</p>
              <div className="flex items-center justify-center gap-1 text-xs text-gray-500">
                <MapPin className="w-3 h-3" />
                <span>{weather.city}</span>
              </div>
            </div>
          </div>

          {/* Weather Details */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-1 p-2 bg-white/50 rounded-lg">
              <Thermometer className="w-3 h-3 text-red-500" />
              <span>Feels {formatTemperature(weather.feelsLike)}</span>
            </div>
            <div className="flex items-center gap-1 p-2 bg-white/50 rounded-lg">
              <Droplets className="w-3 h-3 text-blue-500" />
              <span>{weather.humidity}% humidity</span>
            </div>
            <div className="flex items-center gap-1 p-2 bg-white/50 rounded-lg col-span-2">
              <Wind className="w-3 h-3 text-gray-500" />
              <span>Wind {weather.windSpeed} mph</span>
            </div>
          </div>

          {/* 5-Day Forecast */}
          {forecast.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-medium text-gray-600">5-Day Forecast</p>
              <div className="space-y-1">
                {forecast.slice(0, 3).map((day, index) => (
                  <div key={day.date} className="flex items-center justify-between text-xs p-1">
                    <span className="text-gray-600">
                      {index === 0 ? "Tomorrow" : new Date(day.date).toLocaleDateString("en-US", { weekday: "short" })}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">{day.description}</span>
                      <span className="font-medium">
                        {formatTemperature(day.temperature.max)}/{formatTemperature(day.temperature.min)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
