// Weather API integration using OpenWeatherMap (free tier)
export interface WeatherData {
  temperature: number
  description: string
  icon: string
  humidity: number
  windSpeed: number
  feelsLike: number
  city: string
  country: string
}

export interface WeatherForecast {
  date: string
  temperature: {
    min: number
    max: number
  }
  description: string
  icon: string
}

export interface LocationData {
  latitude: number
  longitude: number
  city?: string
  country?: string
}

// Get user's current location
export const getCurrentLocation = (): Promise<LocationData> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported by this browser"))
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        })
      },
      (error) => {
        reject(error)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes
      },
    )
  })
}

// Simulate weather data (in production, use real weather API)
export const getWeatherData = async (location: LocationData): Promise<WeatherData> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // Return simulated weather data
  const weatherConditions = [
    { temp: 72, desc: "Partly Cloudy", icon: "02d" },
    { temp: 68, desc: "Sunny", icon: "01d" },
    { temp: 75, desc: "Light Rain", icon: "10d" },
    { temp: 70, desc: "Overcast", icon: "04d" },
  ]

  const condition = weatherConditions[Math.floor(Math.random() * weatherConditions.length)]

  return {
    temperature: condition.temp,
    description: condition.desc,
    icon: condition.icon,
    humidity: Math.floor(Math.random() * 40) + 40, // 40-80%
    windSpeed: Math.floor(Math.random() * 15) + 5, // 5-20 mph
    feelsLike: condition.temp + Math.floor(Math.random() * 6) - 3, // ±3 degrees
    city: location.city || "San Francisco",
    country: location.country || "US",
  }
}

export const getWeatherForecast = async (location: LocationData): Promise<WeatherForecast[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 800))

  const forecast: WeatherForecast[] = []
  const baseTemp = 70

  for (let i = 1; i <= 5; i++) {
    const date = new Date()
    date.setDate(date.getDate() + i)

    forecast.push({
      date: date.toISOString().split("T")[0],
      temperature: {
        min: baseTemp - Math.floor(Math.random() * 10),
        max: baseTemp + Math.floor(Math.random() * 15),
      },
      description: ["Sunny", "Partly Cloudy", "Cloudy", "Light Rain"][Math.floor(Math.random() * 4)],
      icon: ["01d", "02d", "04d", "10d"][Math.floor(Math.random() * 4)],
    })
  }

  return forecast
}

// Get weather icon URL
export const getWeatherIconUrl = (icon: string): string => {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`
}

// Format temperature
export const formatTemperature = (temp: number, unit: "metric" | "imperial" = "imperial"): string => {
  return `${Math.round(temp)}°${unit === "metric" ? "C" : "F"}`
}
