-- Tracks (e.g., "Generative AI & RAG", "MLOps")
CREATE TABLE IF NOT EXISTS tracks (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id     UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  emoji       TEXT DEFAULT '📚',
  priority    TEXT CHECK (priority IN ('high', 'medium', 'low')) DEFAULT 'medium',
  sort_order  INT DEFAULT 0,
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- Courses
CREATE TABLE IF NOT EXISTS courses (
  id              UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id         UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  track_id        UUID REFERENCES tracks(id) ON DELETE SET NULL,
  title           TEXT NOT NULL,
  provider        TEXT,
  status          TEXT CHECK (status IN ('backlog','in_progress','hands_on','completed'))
                  DEFAULT 'backlog',
  priority        TEXT CHECK (priority IN ('high','medium','low')) DEFAULT 'medium',
  estimated_hours NUMERIC DEFAULT 0,
  logged_hours    NUMERIC DEFAULT 0,
  target_date     DATE,
  github_repo     TEXT,
  deliverable     TEXT,
  notes           JSONB DEFAULT '[]',
  phase           INT CHECK (phase IN (1,2,3)),
  sort_order      INT DEFAULT 0,
  created_at      TIMESTAMPTZ DEFAULT now(),
  updated_at      TIMESTAMPTZ DEFAULT now()
);

-- Syllabus / Sub-tasks (checklist items per course)
CREATE TABLE IF NOT EXISTS modules (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  course_id   UUID REFERENCES courses(id) ON DELETE CASCADE,
  title       TEXT NOT NULL,
  completed   BOOLEAN DEFAULT false,
  sort_order  INT DEFAULT 0,
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- Weekly focus goals
CREATE TABLE IF NOT EXISTS weekly_goals (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id     UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  week_start  DATE NOT NULL,
  goal_text   TEXT NOT NULL,
  completed   BOOLEAN DEFAULT false,
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- Row Level Security: users can only see their own data
ALTER TABLE tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE weekly_goals ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'tracks' AND policyname = 'Users see own tracks') THEN
    CREATE POLICY "Users see own tracks" ON tracks FOR ALL USING (auth.uid() = user_id);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'courses' AND policyname = 'Users see own courses') THEN
    CREATE POLICY "Users see own courses" ON courses FOR ALL USING (auth.uid() = user_id);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'modules' AND policyname = 'Users see own modules') THEN
    CREATE POLICY "Users see own modules" ON modules FOR ALL USING (
      course_id IN (SELECT id FROM courses WHERE user_id = auth.uid())
    );
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'weekly_goals' AND policyname = 'Users see own goals') THEN
    CREATE POLICY "Users see own goals" ON weekly_goals FOR ALL USING (auth.uid() = user_id);
  END IF;
END $$;

-- Grant table privileges to authenticated and service_role roles
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON TABLE public.tracks, public.courses, public.modules, public.weekly_goals TO authenticated, service_role;

