-- Create tables for social media integration
CREATE TABLE IF NOT EXISTS user_social_accounts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  platform TEXT NOT NULL, -- 'twitter', 'linkedin', 'facebook', 'instagram', 'youtube'
  account_name TEXT NOT NULL,
  account_handle TEXT,
  avatar_url TEXT,
  access_token TEXT, -- encrypted in production
  refresh_token TEXT, -- encrypted in production
  is_active BOOLEAN DEFAULT true,
  last_sync TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, platform, account_handle)
);

CREATE TABLE IF NOT EXISTS social_notifications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  platform TEXT NOT NULL,
  notification_type TEXT NOT NULL, -- 'mention', 'message', 'like', 'comment', 'follow'
  title TEXT NOT NULL,
  content TEXT,
  sender_name TEXT,
  sender_handle TEXT,
  post_url TEXT,
  is_read BOOLEAN DEFAULT false,
  notification_time TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS social_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  platform TEXT NOT NULL,
  content TEXT NOT NULL,
  media_urls TEXT[], -- array of media URLs
  scheduled_for TIMESTAMP WITH TIME ZONE,
  posted_at TIMESTAMP WITH TIME ZONE,
  external_post_id TEXT,
  status TEXT DEFAULT 'draft', -- 'draft', 'scheduled', 'posted', 'failed'
  engagement_stats JSONB DEFAULT '{}', -- likes, shares, comments, etc.
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_user_social_accounts_user_id ON user_social_accounts(user_id);
CREATE INDEX IF NOT EXISTS idx_social_notifications_user_id_read ON social_notifications(user_id, is_read);
CREATE INDEX IF NOT EXISTS idx_social_posts_user_id_status ON social_posts(user_id, status);
