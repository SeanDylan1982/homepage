"use client"

import type React from "react"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search } from "lucide-react"

const searchProviders = [
  { value: "google", label: "Google", url: "https://www.google.com/search?q=" },
  { value: "bing", label: "Bing", url: "https://www.bing.com/search?q=" },
  { value: "duckduckgo", label: "DuckDuckGo", url: "https://duckduckgo.com/?q=" },
  { value: "yahoo", label: "Yahoo", url: "https://search.yahoo.com/search?p=" },
]

export default function SearchBar() {
  const [query, setQuery] = useState("")
  const [provider, setProvider] = useState("google")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      const selectedProvider = searchProviders.find((p) => p.value === provider)
      if (selectedProvider) {
        window.open(selectedProvider.url + encodeURIComponent(query.trim()), "_blank")
      }
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form
        onSubmit={handleSearch}
        className="flex gap-2 items-center bg-white/80 backdrop-blur-sm rounded-xl p-2 shadow-lg border border-white/20"
      >
        <Search className="w-5 h-5 text-gray-500 ml-2" />
        <Input
          type="text"
          placeholder="Search the web..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 border-0 bg-transparent focus-visible:ring-0 text-lg placeholder:text-gray-500"
        />
        <Select value={provider} onValueChange={setProvider}>
          <SelectTrigger className="w-32 border-0 bg-transparent">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {searchProviders.map((p) => (
              <SelectItem key={p.value} value={p.value}>
                {p.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button type="submit" size="sm" className="bg-blue-600 hover:bg-blue-700">
          Search
        </Button>
      </form>
    </div>
  )
}
