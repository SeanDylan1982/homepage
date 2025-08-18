// Social media integration utilities
export interface SocialAccount {
  id: string
  platform: "twitter" | "linkedin" | "facebook" | "instagram" | "youtube" | "tiktok"
  accountName: string
  accountHandle: string
  avatarUrl?: string
  isActive: boolean
  followerCount?: number
  lastSync: Date
}

export interface SocialNotification {
  id: string
  platform: string
  type: "mention" | "message" | "like" | "comment" | "follow" | "share"
  title: string
  content?: string
  senderName: string
  senderHandle?: string
  postUrl?: string
  isRead: boolean
  time: Date
}

export interface SocialPost {
  id: string
  platform: string
  content: string
  mediaUrls?: string[]
  scheduledFor?: Date
  postedAt?: Date
  status: "draft" | "scheduled" | "posted" | "failed"
  engagementStats?: {
    likes?: number
    shares?: number
    comments?: number
    views?: number
  }
}

export interface QuickPostData {
  content: string
  platforms: string[]
  mediaFiles?: File[]
  scheduleFor?: Date
}

// Platform configurations
export const SOCIAL_PLATFORMS = {
  twitter: {
    name: "Twitter",
    color: "bg-blue-500",
    textColor: "text-blue-600",
    bgColor: "bg-blue-50",
    maxLength: 280,
    icon: "𝕏",
  },
  linkedin: {
    name: "LinkedIn",
    color: "bg-blue-700",
    textColor: "text-blue-700",
    bgColor: "bg-blue-50",
    maxLength: 3000,
    icon: "in",
  },
  facebook: {
    name: "Facebook",
    color: "bg-blue-600",
    textColor: "text-blue-600",
    bgColor: "bg-blue-50",
    maxLength: 63206,
    icon: "f",
  },
  instagram: {
    name: "Instagram",
    color: "bg-pink-500",
    textColor: "text-pink-600",
    bgColor: "bg-pink-50",
    maxLength: 2200,
    icon: "📷",
  },
  youtube: {
    name: "YouTube",
    color: "bg-red-600",
    textColor: "text-red-600",
    bgColor: "bg-red-50",
    maxLength: 5000,
    icon: "▶️",
  },
  tiktok: {
    name: "TikTok",
    color: "bg-black",
    textColor: "text-gray-800",
    bgColor: "bg-gray-50",
    maxLength: 300,
    icon: "🎵",
  },
} as const

// Get simulated social accounts
export const getSocialAccounts = async (): Promise<SocialAccount[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  return [
    {
      id: "1",
      platform: "twitter",
      accountName: "John Developer",
      accountHandle: "@johndev",
      avatarUrl: "/diverse-user-avatars.png",
      isActive: true,
      followerCount: 1250,
      lastSync: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
    },
    {
      id: "2",
      platform: "linkedin",
      accountName: "John Developer",
      accountHandle: "john-developer",
      avatarUrl: "/diverse-user-avatars.png",
      isActive: true,
      followerCount: 890,
      lastSync: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    },
    {
      id: "3",
      platform: "instagram",
      accountName: "johndev_codes",
      accountHandle: "@johndev_codes",
      avatarUrl: "/diverse-user-avatars.png",
      isActive: false,
      followerCount: 2100,
      lastSync: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    },
  ]
}

// Get simulated notifications
export const getSocialNotifications = async (): Promise<SocialNotification[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 400))

  return [
    {
      id: "1",
      platform: "twitter",
      type: "mention",
      title: "New mention",
      content: "Great article on React hooks! Thanks for sharing @johndev",
      senderName: "Sarah Chen",
      senderHandle: "@sarahchen",
      postUrl: "https://twitter.com/sarahchen/status/123",
      isRead: false,
      time: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    },
    {
      id: "2",
      platform: "linkedin",
      type: "message",
      title: "New message",
      content: "Hi John, I saw your post about Next.js. Would love to connect!",
      senderName: "Mike Johnson",
      senderHandle: "mike-johnson-dev",
      isRead: false,
      time: new Date(Date.now() - 1000 * 60 * 45), // 45 minutes ago
    },
    {
      id: "3",
      platform: "twitter",
      type: "like",
      title: "Post liked",
      content: "Your post about TypeScript best practices was liked by 15 people",
      senderName: "Twitter",
      isRead: true,
      time: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
    },
    {
      id: "4",
      platform: "linkedin",
      type: "comment",
      title: "New comment",
      content: "Excellent insights on software architecture!",
      senderName: "Alex Rodriguez",
      senderHandle: "alex-rodriguez-tech",
      postUrl: "https://linkedin.com/posts/john-developer/123",
      isRead: true,
      time: new Date(Date.now() - 1000 * 60 * 90), // 1.5 hours ago
    },
  ]
}

// Get recent posts
export const getRecentPosts = async (): Promise<SocialPost[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300))

  return [
    {
      id: "1",
      platform: "twitter",
      content: "Just shipped a new feature using Next.js 15! The performance improvements are incredible. 🚀",
      postedAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      status: "posted",
      engagementStats: {
        likes: 24,
        shares: 8,
        comments: 5,
      },
    },
    {
      id: "2",
      platform: "linkedin",
      content: "Excited to share my latest article on building scalable web applications with modern React patterns.",
      postedAt: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
      status: "posted",
      engagementStats: {
        likes: 67,
        shares: 12,
        comments: 18,
      },
    },
  ]
}

// Post to social media
export const postToSocialMedia = async (postData: QuickPostData): Promise<{ success: boolean; errors?: string[] }> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 2000))

  // Simulate some validation
  const errors: string[] = []

  if (!postData.content.trim()) {
    errors.push("Content cannot be empty")
  }

  if (postData.platforms.length === 0) {
    errors.push("Please select at least one platform")
  }

  // Check character limits
  postData.platforms.forEach((platform) => {
    const config = SOCIAL_PLATFORMS[platform as keyof typeof SOCIAL_PLATFORMS]
    if (config && postData.content.length > config.maxLength) {
      errors.push(`Content exceeds ${config.name} character limit (${config.maxLength})`)
    }
  })

  if (errors.length > 0) {
    return { success: false, errors }
  }

  // Simulate successful posting
  return { success: true }
}

// Format relative time
export const formatRelativeTime = (date: Date): string => {
  const now = new Date()
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

  if (diffInSeconds < 60) return "Just now"
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`
  return `${Math.floor(diffInSeconds / 86400)}d ago`
}

// Get notification icon
export const getNotificationIcon = (type: string): string => {
  switch (type) {
    case "mention":
      return "💬"
    case "message":
      return "📩"
    case "like":
      return "❤️"
    case "comment":
      return "💭"
    case "follow":
      return "👤"
    case "share":
      return "🔄"
    default:
      return "🔔"
  }
}
