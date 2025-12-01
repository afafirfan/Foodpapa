-- ============================================
-- USER ACTIVITY TRACKING TABLE
-- Run this in Supabase SQL Editor
-- ============================================

-- 1. CREATE USER_INTERACTIONS TABLE
CREATE TABLE IF NOT EXISTS public.user_interactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT NOT NULL,
  user_mode TEXT NOT NULL,
  screen_name TEXT NOT NULL,
  action_type TEXT NOT NULL,
  element_id TEXT,
  element_label TEXT,
  coordinates_x FLOAT,
  coordinates_y FLOAT,
  screen_width FLOAT,
  screen_height FLOAT,
  session_id TEXT NOT NULL,
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. CREATE INDEXES
CREATE INDEX IF NOT EXISTS idx_user_interactions_user_id ON public.user_interactions(user_id);
CREATE INDEX IF NOT EXISTS idx_user_interactions_screen ON public.user_interactions(screen_name);
CREATE INDEX IF NOT EXISTS idx_user_interactions_mode ON public.user_interactions(user_mode);
CREATE INDEX IF NOT EXISTS idx_user_interactions_session ON public.user_interactions(session_id);
CREATE INDEX IF NOT EXISTS idx_user_interactions_created_at ON public.user_interactions(created_at DESC);

-- 3. ENABLE ROW LEVEL SECURITY
ALTER TABLE public.user_interactions ENABLE ROW LEVEL SECURITY;

-- 4. CREATE POLICY
CREATE POLICY "Allow all operations on user_interactions" 
ON public.user_interactions
FOR ALL
USING (true)
WITH CHECK (true);

-- Done! Tracking table is ready.
