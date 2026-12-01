-- 雲林離島式基礎產業園區新興區東二區 (新興段286-9) 太陽光電招租案 DD 決策與行動追蹤平台
-- Supabase PostgreSQL Schema + RLS (Row Level Security) 完整建置腳本
-- 安全原則：純前端 GitHub Pages 僅使用公開 Publishable/Anon Key，後端強制啟用 RLS 限制僅 authenticated 團隊成員存取

CREATE TABLE IF NOT EXISTS public.yl_pv_dd_gates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  title text NOT NULL,
  dimension text NOT NULL CHECK (dimension IN ('併網與路權', '環評與法務', '財務紀律', '技術與備標')),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'passed', 'blocked')),
  owner text NOT NULL DEFAULT '專案負責人',
  threshold_rule text NOT NULL,
  evidence_summary text NOT NULL DEFAULT '',
  updated_by uuid REFERENCES auth.users(id),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.yl_pv_dd_actions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  category text NOT NULL CHECK (category IN ('法律', '財務', '技術', '環評', '併網', '商務')),
  priority text NOT NULL DEFAULT 'P1' CHECK (priority IN ('P0', 'P1', 'P2')),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  owner text NOT NULL DEFAULT '專案團隊',
  due_date date NOT NULL,
  status text NOT NULL DEFAULT 'todo' CHECK (status IN ('todo', 'doing', 'done', 'blocked')),
  notes text NOT NULL DEFAULT '',
  created_by uuid REFERENCES auth.users(id),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.yl_pv_dd_meetings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  title text NOT NULL,
  meeting_date date NOT NULL,
  presenter text NOT NULL DEFAULT '投資評估小組',
  duration_min integer NOT NULL DEFAULT 10,
  status text NOT NULL DEFAULT 'scheduled' CHECK (status IN ('published', 'scheduled', 'draft')),
  summary text NOT NULL DEFAULT '',
  briefing_url text NOT NULL DEFAULT '',
  slide_count integer NOT NULL DEFAULT 14,
  tags text[] NOT NULL DEFAULT '{}',
  created_by uuid REFERENCES auth.users(id),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.yl_pv_dd_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  meeting_code text NOT NULL DEFAULT 'M01',
  category text NOT NULL DEFAULT '綜合筆記' CHECK (category IN ('法律', '財務', '技術', '環評', '併網', '商務', '綜合筆記')),
  author_name text NOT NULL DEFAULT '團隊成員',
  title text NOT NULL,
  content text NOT NULL,
  created_by uuid REFERENCES auth.users(id),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 效能索引
CREATE INDEX IF NOT EXISTS idx_yl_pv_dd_actions_status ON public.yl_pv_dd_actions(status);
CREATE INDEX IF NOT EXISTS idx_yl_pv_dd_actions_due_date ON public.yl_pv_dd_actions(due_date);
CREATE INDEX IF NOT EXISTS idx_yl_pv_dd_actions_category ON public.yl_pv_dd_actions(category);
CREATE INDEX IF NOT EXISTS idx_yl_pv_dd_meetings_date ON public.yl_pv_dd_meetings(meeting_date DESC);
CREATE INDEX IF NOT EXISTS idx_yl_pv_dd_notes_meeting_code ON public.yl_pv_dd_notes(meeting_code);
CREATE INDEX IF NOT EXISTS idx_yl_pv_dd_notes_created_at ON public.yl_pv_dd_notes(created_at DESC);

-- 強制啟用 RLS
ALTER TABLE public.yl_pv_dd_gates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.yl_pv_dd_actions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.yl_pv_dd_meetings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.yl_pv_dd_notes ENABLE ROW LEVEL SECURITY;

-- RLS Policies（僅允許通過 Auth 驗證之團隊成員讀寫）
CREATE POLICY yl_pv_dd_gates_select ON public.yl_pv_dd_gates FOR SELECT TO authenticated USING (true);
CREATE POLICY yl_pv_dd_gates_insert ON public.yl_pv_dd_gates FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) IS NOT NULL);
CREATE POLICY yl_pv_dd_gates_update ON public.yl_pv_dd_gates FOR UPDATE TO authenticated USING ((select auth.uid()) IS NOT NULL) WITH CHECK ((select auth.uid()) IS NOT NULL);

CREATE POLICY yl_pv_dd_actions_select ON public.yl_pv_dd_actions FOR SELECT TO authenticated USING (true);
CREATE POLICY yl_pv_dd_actions_insert ON public.yl_pv_dd_actions FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) IS NOT NULL);
CREATE POLICY yl_pv_dd_actions_update ON public.yl_pv_dd_actions FOR UPDATE TO authenticated USING ((select auth.uid()) IS NOT NULL) WITH CHECK ((select auth.uid()) IS NOT NULL);
CREATE POLICY yl_pv_dd_actions_delete ON public.yl_pv_dd_actions FOR DELETE TO authenticated USING ((select auth.uid()) IS NOT NULL);

CREATE POLICY yl_pv_dd_meetings_select ON public.yl_pv_dd_meetings FOR SELECT TO authenticated USING (true);
CREATE POLICY yl_pv_dd_meetings_insert ON public.yl_pv_dd_meetings FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) IS NOT NULL);
CREATE POLICY yl_pv_dd_meetings_update ON public.yl_pv_dd_meetings FOR UPDATE TO authenticated USING ((select auth.uid()) IS NOT NULL) WITH CHECK ((select auth.uid()) IS NOT NULL);

CREATE POLICY yl_pv_dd_notes_select ON public.yl_pv_dd_notes FOR SELECT TO authenticated USING (true);
CREATE POLICY yl_pv_dd_notes_insert ON public.yl_pv_dd_notes FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) IS NOT NULL);
CREATE POLICY yl_pv_dd_notes_update ON public.yl_pv_dd_notes FOR UPDATE TO authenticated USING (created_by IS NULL OR created_by = (select auth.uid())) WITH CHECK ((select auth.uid()) IS NOT NULL);
CREATE POLICY yl_pv_dd_notes_delete ON public.yl_pv_dd_notes FOR DELETE TO authenticated USING (created_by IS NULL OR created_by = (select auth.uid()));
