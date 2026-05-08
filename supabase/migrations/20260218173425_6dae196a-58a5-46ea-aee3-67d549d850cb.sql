
-- ============================================================
-- HireOps AI: Candidate Portal Database Schema
-- ============================================================

-- 1) JOBS table (replaces/supplements job_postings for candidate portal)
CREATE TABLE IF NOT EXISTS public.jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  department TEXT,
  description TEXT,
  requirements TEXT,
  responsibilities TEXT,
  location TEXT,
  employment_type TEXT DEFAULT 'full_time',
  salary_range TEXT,
  skills JSONB DEFAULT '[]'::jsonb,
  status TEXT NOT NULL DEFAULT 'open',
  created_by UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;

-- Jobs are publicly readable (candidates can browse)
CREATE POLICY "Anyone authenticated can view open jobs"
  ON public.jobs FOR SELECT
  TO authenticated
  USING (status = 'open' OR has_role(auth.uid(), 'recruiter') OR has_role(auth.uid(), 'admin') OR has_role(auth.uid(), 'hr_head') OR has_role(auth.uid(), 'hr_team') OR has_role(auth.uid(), 'requirement_owner'));

-- Internal users can manage jobs
CREATE POLICY "Internal users can insert jobs"
  ON public.jobs FOR INSERT
  TO authenticated
  WITH CHECK (has_role(auth.uid(), 'recruiter') OR has_role(auth.uid(), 'admin') OR has_role(auth.uid(), 'requirement_owner'));

CREATE POLICY "Internal users can update jobs"
  ON public.jobs FOR UPDATE
  TO authenticated
  USING (has_role(auth.uid(), 'recruiter') OR has_role(auth.uid(), 'admin') OR has_role(auth.uid(), 'requirement_owner'));

CREATE POLICY "Admins can delete jobs"
  ON public.jobs FOR DELETE
  TO authenticated
  USING (has_role(auth.uid(), 'admin'));

-- 2) Extend candidates table: add fields for candidate portal
ALTER TABLE public.candidates
  ADD COLUMN IF NOT EXISTS location TEXT,
  ADD COLUMN IF NOT EXISTS experience_summary TEXT,
  ADD COLUMN IF NOT EXISTS skills_data JSONB DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS education TEXT,
  ADD COLUMN IF NOT EXISTS notice_period TEXT,
  ADD COLUMN IF NOT EXISTS salary_expectation TEXT,
  ADD COLUMN IF NOT EXISTS documents JSONB DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS is_verified BOOLEAN DEFAULT false;

-- 3) APPLICATIONS table
CREATE TABLE IF NOT EXISTS public.applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  candidate_id UUID NOT NULL REFERENCES public.candidates(id) ON DELETE CASCADE,
  job_id UUID NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  current_stage TEXT NOT NULL DEFAULT 'applied',
  stage_history JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(candidate_id, job_id)
);

ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;

-- Candidate can only see own applications
CREATE POLICY "Candidates view own applications"
  ON public.applications FOR SELECT
  TO authenticated
  USING (
    EXISTS (SELECT 1 FROM public.candidates c WHERE c.id = applications.candidate_id AND c.user_id = auth.uid())
    OR has_role(auth.uid(), 'recruiter')
    OR has_role(auth.uid(), 'admin')
    OR has_role(auth.uid(), 'hr_head')
    OR has_role(auth.uid(), 'hr_team')
  );

CREATE POLICY "Candidates can create applications"
  ON public.applications FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (SELECT 1 FROM public.candidates c WHERE c.id = applications.candidate_id AND c.user_id = auth.uid())
  );

CREATE POLICY "Internal users can update applications"
  ON public.applications FOR UPDATE
  TO authenticated
  USING (
    has_role(auth.uid(), 'recruiter') OR has_role(auth.uid(), 'admin') OR has_role(auth.uid(), 'hr_team')
  );

-- 4) INTERVIEWS table
CREATE TABLE IF NOT EXISTS public.interviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id UUID NOT NULL REFERENCES public.applications(id) ON DELETE CASCADE,
  round_number INT NOT NULL DEFAULT 1,
  interview_type TEXT NOT NULL DEFAULT 'video',
  scheduled_start TIMESTAMPTZ,
  scheduled_end TIMESTAMPTZ,
  meeting_link TEXT,
  panel_visible_details JSONB DEFAULT '{}'::jsonb,
  candidate_instructions TEXT,
  status TEXT NOT NULL DEFAULT 'scheduled',
  panel_members JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.interviews ENABLE ROW LEVEL SECURITY;

-- Candidates see interviews for their own applications only
CREATE POLICY "Candidates view own interviews"
  ON public.interviews FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.applications a
      JOIN public.candidates c ON c.id = a.candidate_id
      WHERE a.id = interviews.application_id AND c.user_id = auth.uid()
    )
    OR has_role(auth.uid(), 'recruiter')
    OR has_role(auth.uid(), 'admin')
    OR has_role(auth.uid(), 'panel')
    OR has_role(auth.uid(), 'hr_team')
  );

CREATE POLICY "Internal users can manage interviews"
  ON public.interviews FOR INSERT
  TO authenticated
  WITH CHECK (has_role(auth.uid(), 'recruiter') OR has_role(auth.uid(), 'admin'));

CREATE POLICY "Internal users can update interviews"
  ON public.interviews FOR UPDATE
  TO authenticated
  USING (has_role(auth.uid(), 'recruiter') OR has_role(auth.uid(), 'admin') OR has_role(auth.uid(), 'panel'));

-- 5) INTERVIEW SUMMARIES table
CREATE TABLE IF NOT EXISTS public.interview_summaries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  interview_id UUID NOT NULL REFERENCES public.interviews(id) ON DELETE CASCADE,
  candidate_shareable_summary TEXT,
  internal_notes TEXT,
  next_round_prep TEXT,
  is_shareable_to_candidate BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.interview_summaries ENABLE ROW LEVEL SECURITY;

-- Candidates can ONLY see shareable fields, and only for their own interviews
CREATE POLICY "Candidates view shareable summaries only"
  ON public.interview_summaries FOR SELECT
  TO authenticated
  USING (
    (
      is_shareable_to_candidate = true
      AND EXISTS (
        SELECT 1 FROM public.interviews i
        JOIN public.applications a ON a.id = i.application_id
        JOIN public.candidates c ON c.id = a.candidate_id
        WHERE i.id = interview_summaries.interview_id AND c.user_id = auth.uid()
      )
    )
    OR has_role(auth.uid(), 'recruiter')
    OR has_role(auth.uid(), 'admin')
    OR has_role(auth.uid(), 'panel')
    OR has_role(auth.uid(), 'hr_team')
    OR has_role(auth.uid(), 'hr_head')
  );

CREATE POLICY "Internal users can manage summaries"
  ON public.interview_summaries FOR INSERT
  TO authenticated
  WITH CHECK (has_role(auth.uid(), 'recruiter') OR has_role(auth.uid(), 'admin') OR has_role(auth.uid(), 'panel'));

CREATE POLICY "Internal users can update summaries"
  ON public.interview_summaries FOR UPDATE
  TO authenticated
  USING (has_role(auth.uid(), 'recruiter') OR has_role(auth.uid(), 'admin') OR has_role(auth.uid(), 'panel'));

-- 6) NOTIFICATIONS table
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient_type TEXT NOT NULL DEFAULT 'candidate',
  candidate_id UUID REFERENCES public.candidates(id) ON DELETE CASCADE,
  user_id UUID,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  action_link TEXT,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Candidates see only their own notifications
CREATE POLICY "Candidates view own notifications"
  ON public.notifications FOR SELECT
  TO authenticated
  USING (
    (recipient_type = 'candidate' AND EXISTS (
      SELECT 1 FROM public.candidates c WHERE c.id = notifications.candidate_id AND c.user_id = auth.uid()
    ))
    OR (recipient_type = 'internal' AND notifications.user_id = auth.uid())
    OR has_role(auth.uid(), 'admin')
  );

CREATE POLICY "Candidates can update own notification read status"
  ON public.notifications FOR UPDATE
  TO authenticated
  USING (
    (recipient_type = 'candidate' AND EXISTS (
      SELECT 1 FROM public.candidates c WHERE c.id = notifications.candidate_id AND c.user_id = auth.uid()
    ))
    OR (recipient_type = 'internal' AND notifications.user_id = auth.uid())
  );

CREATE POLICY "Internal users can create notifications"
  ON public.notifications FOR INSERT
  TO authenticated
  WITH CHECK (
    has_role(auth.uid(), 'recruiter')
    OR has_role(auth.uid(), 'admin')
    OR has_role(auth.uid(), 'hr_team')
    OR has_role(auth.uid(), 'candidate')
  );

-- Triggers for updated_at
CREATE TRIGGER update_jobs_updated_at BEFORE UPDATE ON public.jobs
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_applications_updated_at BEFORE UPDATE ON public.applications
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_interviews_updated_at BEFORE UPDATE ON public.interviews
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Helper function: get candidate_id for current auth user
CREATE OR REPLACE FUNCTION public.get_candidate_id_for_user(_user_id UUID)
RETURNS UUID
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT id FROM public.candidates WHERE user_id = _user_id LIMIT 1
$$;
