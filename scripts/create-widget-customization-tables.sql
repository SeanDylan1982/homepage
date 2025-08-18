-- Create table for widget layout preferences
CREATE TABLE IF NOT EXISTS user_widget_layouts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  widget_id TEXT NOT NULL,
  position INTEGER NOT NULL,
  size TEXT NOT NULL DEFAULT 'small', -- 'small', 'medium', 'large'
  is_visible BOOLEAN DEFAULT true,
  grid_column INTEGER DEFAULT 1,
  grid_row INTEGER DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, widget_id)
);

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_user_widget_layouts_user_id ON user_widget_layouts(user_id);
CREATE INDEX IF NOT EXISTS idx_user_widget_layouts_position ON user_widget_layouts(user_id, position);
