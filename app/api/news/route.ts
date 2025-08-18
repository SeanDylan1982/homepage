import { NextResponse } from "next/server"

export async function GET() {
  try {
    // For now, return structured news data that could come from a real API
    const newsData = {
      articles: [
        {
          title: "Major Technology Breakthrough Announced",
          description: "Scientists reveal new quantum computing advancement that could revolutionize data processing",
          url: "https://example.com/tech-breakthrough",
          publishedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
          source: "Tech Today",
          urlToImage: null,
        },
        {
          title: "Global Economic Summit Concludes",
          description: "World leaders reach consensus on new trade agreements and economic policies",
          url: "https://example.com/economic-summit",
          publishedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
          source: "Economic Times",
          urlToImage: null,
        },
        {
          title: "Environmental Initiative Gains Momentum",
          description: "New renewable energy project receives international backing and support",
          url: "https://example.com/environmental-news",
          publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
          source: "Green News",
          urlToImage: null,
        },
      ],
    }

    return NextResponse.json(newsData)
  } catch (error) {
    console.error("[v0] News API error:", error)
    return NextResponse.json({ error: "Failed to fetch news" }, { status: 500 })
  }
}
