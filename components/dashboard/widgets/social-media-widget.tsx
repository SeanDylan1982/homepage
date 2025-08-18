"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { MessageCircle, Plus, RefreshCw, Send, ExternalLink, Heart, MessageSquare, Share } from "lucide-react"
import {
  getSocialAccounts,
  getSocialNotifications,
  getRecentPosts,
  postToSocialMedia,
  formatRelativeTime,
  getNotificationIcon,
  SOCIAL_PLATFORMS,
  type SocialAccount,
  type SocialNotification,
  type SocialPost,
  type QuickPostData,
} from "@/lib/social-media-api"

export default function SocialMediaWidget() {
  const [accounts, setAccounts] = useState<SocialAccount[]>([])
  const [notifications, setNotifications] = useState<SocialNotification[]>([])
  const [recentPosts, setRecentPosts] = useState<SocialPost[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isPostDialogOpen, setIsPostDialogOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("notifications")

  // Quick post state
  const [postContent, setPostContent] = useState("")
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([])
  const [isPosting, setIsPosting] = useState(false)
  const [postErrors, setPostErrors] = useState<string[]>([])

  const loadSocialData = async () => {
    try {
      setLoading(true)
      setError(null)

      const [accountsData, notificationsData, postsData] = await Promise.all([
        getSocialAccounts(),
        getSocialNotifications(),
        getRecentPosts(),
      ])

      setAccounts(accountsData)
      setNotifications(notificationsData)
      setRecentPosts(postsData)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load social media data")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadSocialData()
  }, [])

  const unreadCount = notifications.filter((n) => !n.isRead).length
  const activeAccounts = accounts.filter((a) => a.isActive)

  const handleQuickPost = async () => {
    if (!postContent.trim() || selectedPlatforms.length === 0) return

    setIsPosting(true)
    setPostErrors([])

    try {
      const postData: QuickPostData = {
        content: postContent,
        platforms: selectedPlatforms,
      }

      const result = await postToSocialMedia(postData)

      if (result.success) {
        setPostContent("")
        setSelectedPlatforms([])
        setIsPostDialogOpen(false)
        // Refresh recent posts
        const postsData = await getRecentPosts()
        setRecentPosts(postsData)
      } else {
        setPostErrors(result.errors || ["Failed to post"])
      }
    } catch (err) {
      setPostErrors([err instanceof Error ? err.message : "Failed to post"])
    } finally {
      setIsPosting(false)
    }
  }

  const handlePlatformToggle = (platform: string) => {
    setSelectedPlatforms((prev) => (prev.includes(platform) ? prev.filter((p) => p !== platform) : [...prev, platform]))
  }

  const markNotificationAsRead = (notificationId: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === notificationId ? { ...n, isRead: true } : n)))
  }

  const handleConnectAccount = (platform: string) => {
    const config = getPlatformConfig(platform)
    // In a real implementation, this would redirect to OAuth flow
    console.log(`[v0] Connecting to ${config.name} OAuth...`)

    // Simulate OAuth redirect URLs for different platforms
    const oauthUrls = {
      twitter: "https://api.twitter.com/oauth/authenticate",
      linkedin: "https://www.linkedin.com/oauth/v2/authorization",
      facebook: "https://www.facebook.com/v18.0/dialog/oauth",
      instagram: "https://api.instagram.com/oauth/authorize",
      youtube: "https://accounts.google.com/oauth2/auth",
      tiktok: "https://www.tiktok.com/auth/authorize/",
    }

    // For demo purposes, show alert. In production, redirect to OAuth URL
    alert(`Would redirect to ${platform} OAuth: ${oauthUrls[platform as keyof typeof oauthUrls] || "OAuth URL"}`)
  }

  const getPlatformConfig = (platform: string) => {
    return (
      SOCIAL_PLATFORMS[platform as keyof typeof SOCIAL_PLATFORMS] || {
        name: platform,
        color: "bg-gray-500",
        textColor: "text-gray-600",
        bgColor: "bg-gray-50",
        maxLength: 1000,
        icon: "📱",
      }
    )
  }

  if (loading) {
    return (
      <Card className="h-full bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-700 flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-purple-500" />
            Social Media
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex items-center justify-center h-32">
            <RefreshCw className="w-6 h-6 animate-spin text-purple-500" />
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="h-full bg-gradient-to-br from-purple-50 to-pink-100 border-purple-200/50 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-700 flex items-center gap-2">
          <MessageCircle className="w-4 h-4 text-purple-500" />
          Social Media
          {unreadCount > 0 && (
            <Badge variant="destructive" className="h-5 px-2 text-xs">
              {unreadCount}
            </Badge>
          )}
        </CardTitle>
        <div className="flex gap-1">
          <Dialog open={isPostDialogOpen} onOpenChange={setIsPostDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                <Plus className="w-4 h-4" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Quick Post</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Textarea
                    placeholder="What's on your mind?"
                    value={postContent}
                    onChange={(e) => setPostContent(e.target.value)}
                    className="min-h-20"
                  />
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-xs text-gray-500">{postContent.length} characters</span>
                    {selectedPlatforms.length > 0 && (
                      <span className="text-xs text-gray-500">
                        Max: {Math.min(...selectedPlatforms.map((p) => getPlatformConfig(p).maxLength))}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium mb-2">Select Platforms:</p>
                  <div className="grid grid-cols-2 gap-2">
                    {activeAccounts.map((account) => {
                      const config = getPlatformConfig(account.platform)
                      return (
                        <div key={account.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={account.platform}
                            checked={selectedPlatforms.includes(account.platform)}
                            onCheckedChange={() => handlePlatformToggle(account.platform)}
                          />
                          <label
                            htmlFor={account.platform}
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center gap-1"
                          >
                            <span>{config.icon}</span>
                            {config.name}
                          </label>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {postErrors.length > 0 && (
                  <div className="space-y-1">
                    {postErrors.map((error, index) => (
                      <p key={index} className="text-sm text-red-600">
                        {error}
                      </p>
                    ))}
                  </div>
                )}

                <Button
                  onClick={handleQuickPost}
                  disabled={isPosting || !postContent.trim() || selectedPlatforms.length === 0}
                  className="w-full"
                >
                  {isPosting ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Posting...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Post to {selectedPlatforms.length} platform{selectedPlatforms.length !== 1 ? "s" : ""}
                    </>
                  )}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
          <Button variant="ghost" size="sm" onClick={loadSocialData} className="h-6 w-6 p-0">
            <RefreshCw className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-3">
            <TabsTrigger value="notifications" className="text-xs">
              Notifications
              {unreadCount > 0 && (
                <Badge variant="destructive" className="ml-1 h-4 px-1 text-xs">
                  {unreadCount}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="accounts" className="text-xs">
              Accounts
            </TabsTrigger>
            <TabsTrigger value="posts" className="text-xs">
              Recent
            </TabsTrigger>
          </TabsList>

          <TabsContent value="notifications" className="mt-0">
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {notifications.slice(0, 5).map((notification) => {
                const config = getPlatformConfig(notification.platform)
                return (
                  <div
                    key={notification.id}
                    className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                      notification.isRead ? "bg-white/50 border-gray-200" : "bg-white/80 border-purple-200 shadow-sm"
                    }`}
                    onClick={() => {
                      markNotificationAsRead(notification.id)
                      if (notification.postUrl) {
                        window.open(notification.postUrl, "_blank")
                      }
                    }}
                  >
                    <div className="flex items-start gap-2">
                      <div className="flex items-center gap-1">
                        <span className="text-xs">{getNotificationIcon(notification.type)}</span>
                        <span className="text-xs">{config.icon}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-medium truncate">{notification.title}</p>
                          <span className="text-xs text-gray-500">{formatRelativeTime(notification.time)}</span>
                        </div>
                        <p className="text-xs text-gray-600 truncate">{notification.senderName}</p>
                        {notification.content && (
                          <p className="text-xs text-gray-500 line-clamp-2 mt-1">{notification.content}</p>
                        )}
                      </div>
                      {notification.postUrl && <ExternalLink className="w-3 h-3 text-gray-400" />}
                    </div>
                  </div>
                )
              })}
              {notifications.length === 0 && (
                <div className="text-center py-4 text-gray-500">
                  <MessageCircle className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">No notifications</p>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="accounts" className="mt-0">
            <div className="space-y-2">
              {accounts.map((account) => {
                const config = getPlatformConfig(account.platform)
                return (
                  <div key={account.id} className={`p-3 rounded-lg ${config.bgColor} border border-gray-200`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm">{config.icon}</span>
                        <div>
                          <p className="text-xs font-medium">{account.accountName}</p>
                          <p className="text-xs text-gray-500">{account.accountHandle}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant={account.isActive ? "default" : "secondary"} className="text-xs">
                          {account.isActive ? "Active" : "Inactive"}
                        </Badge>
                        {account.followerCount && (
                          <p className="text-xs text-gray-500 mt-1">
                            {account.followerCount.toLocaleString()} followers
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}

              {accounts.length === 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-medium text-gray-600 mb-2">Connect your accounts:</p>
                  {Object.entries(SOCIAL_PLATFORMS)
                    .slice(0, 4)
                    .map(([platform, config]) => (
                      <Button
                        key={platform}
                        variant="outline"
                        size="sm"
                        onClick={() => handleConnectAccount(platform)}
                        className={`w-full justify-start ${config.bgColor} hover:${config.bgColor}/80 border-gray-200`}
                      >
                        <span className="mr-2">{config.icon}</span>
                        Connect {config.name}
                      </Button>
                    ))}
                </div>
              )}

              {accounts.length > 0 && (
                <Button variant="outline" size="sm" onClick={() => handleConnectAccount("new")} className="w-full mt-2">
                  <Plus className="w-4 h-4 mr-2" />
                  Connect Another Account
                </Button>
              )}
            </div>
          </TabsContent>

          <TabsContent value="posts" className="mt-0">
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {recentPosts.map((post) => {
                const config = getPlatformConfig(post.platform)
                return (
                  <div key={post.id} className={`p-2 rounded-lg ${config.bgColor} border border-gray-200`}>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs">{config.icon}</span>
                        <span className="text-xs text-gray-500">
                          {post.postedAt && formatRelativeTime(post.postedAt)}
                        </span>
                      </div>
                      <p className="text-xs line-clamp-2">{post.content}</p>
                      {post.engagementStats && (
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                          {post.engagementStats.likes && (
                            <div className="flex items-center gap-1">
                              <Heart className="w-3 h-3" />
                              {post.engagementStats.likes}
                            </div>
                          )}
                          {post.engagementStats.shares && (
                            <div className="flex items-center gap-1">
                              <Share className="w-3 h-3" />
                              {post.engagementStats.shares}
                            </div>
                          )}
                          {post.engagementStats.comments && (
                            <div className="flex items-center gap-1">
                              <MessageSquare className="w-3 h-3" />
                              {post.engagementStats.comments}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
              {recentPosts.length === 0 && (
                <div className="text-center py-4 text-gray-500">
                  <MessageCircle className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">No recent posts</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
