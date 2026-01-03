-- Schedule Calendar Database Schema
-- This schema supports the handwritten calendar application

-- Users table (can integrate with Supabase Auth)
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Calendars table (one per user)
CREATE TABLE IF NOT EXISTS calendars (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Days table (stores canvas data for each day)
CREATE TABLE IF NOT EXISTS days (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  calendar_id UUID NOT NULL REFERENCES calendars(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  canvas_data JSONB, -- Stores Fabric.js canvas JSON
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(calendar_id, date)
);

-- Tasks table (extracted from handwriting)
CREATE TABLE IF NOT EXISTS tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  calendar_id UUID NOT NULL REFERENCES calendars(id) ON DELETE CASCADE,
  day_id UUID REFERENCES days(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Comments/Notes table
CREATE TABLE IF NOT EXISTS comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  calendar_id UUID NOT NULL REFERENCES calendars(id) ON DELETE CASCADE,
  day_id UUID REFERENCES days(id) ON DELETE CASCADE,
  task_id UUID REFERENCES tasks(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  is_pinned BOOLEAN DEFAULT FALSE,
  date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Time slots table (for weekly view)
CREATE TABLE IF NOT EXISTS time_slots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  day_id UUID NOT NULL REFERENCES days(id) ON DELETE CASCADE,
  time TIME NOT NULL, -- e.g., '09:00:00'
  canvas_data JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(day_id, time)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_days_calendar_date ON days(calendar_id, date);
CREATE INDEX IF NOT EXISTS idx_tasks_calendar_date ON tasks(calendar_id, date);
CREATE INDEX IF NOT EXISTS idx_comments_calendar_date ON comments(calendar_id, date);
CREATE INDEX IF NOT EXISTS idx_time_slots_day_time ON time_slots(day_id, time);

-- RLS Policies (if using Supabase)
-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE calendars ENABLE ROW LEVEL SECURITY;
ALTER TABLE days ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE time_slots ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only access their own data
-- Note: Adjust auth.uid() based on your authentication system
CREATE POLICY "Users can view own calendars"
  ON calendars FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own calendars"
  ON calendars FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own calendars"
  ON calendars FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view own days"
  ON days FOR SELECT
  USING (calendar_id IN (SELECT id FROM calendars WHERE user_id = auth.uid()));

CREATE POLICY "Users can insert own days"
  ON days FOR INSERT
  WITH CHECK (calendar_id IN (SELECT id FROM calendars WHERE user_id = auth.uid()));

CREATE POLICY "Users can update own days"
  ON days FOR UPDATE
  USING (calendar_id IN (SELECT id FROM calendars WHERE user_id = auth.uid()));

-- Similar policies for tasks, comments, and time_slots
CREATE POLICY "Users can manage own tasks"
  ON tasks FOR ALL
  USING (calendar_id IN (SELECT id FROM calendars WHERE user_id = auth.uid()));

CREATE POLICY "Users can manage own comments"
  ON comments FOR ALL
  USING (calendar_id IN (SELECT id FROM calendars WHERE user_id = auth.uid()));

CREATE POLICY "Users can manage own time_slots"
  ON time_slots FOR ALL
  USING (day_id IN (SELECT id FROM days WHERE calendar_id IN (SELECT id FROM calendars WHERE user_id = auth.uid())));

