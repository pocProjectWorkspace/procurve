
-- AI Briefs table (caches generated briefs per interview)
CREATE TABLE public.ai_briefs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  interview_id UUID NOT NULL REFERENCES public.interviews(id) ON DELETE CASCADE,
  content_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.ai_briefs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Internal users can view ai_briefs"
ON public.ai_briefs FOR SELECT
USING (
  has_role(auth.uid(), 'recruiter'::app_role)
  OR has_role(auth.uid(), 'admin'::app_role)
  OR has_role(auth.uid(), 'panel'::app_role)
  OR has_role(auth.uid(), 'hr_team'::app_role)
  OR has_role(auth.uid(), 'hr_head'::app_role)
);

CREATE POLICY "Internal users can create ai_briefs"
ON public.ai_briefs FOR INSERT
WITH CHECK (
  has_role(auth.uid(), 'recruiter'::app_role)
  OR has_role(auth.uid(), 'admin'::app_role)
  OR has_role(auth.uid(), 'panel'::app_role)
);

-- Interview Feedback table
CREATE TABLE public.interview_feedback (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  interview_id UUID NOT NULL REFERENCES public.interviews(id) ON DELETE CASCADE,
  reviewer_id UUID NOT NULL,
  scorecard_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  notes_text TEXT,
  recommendation TEXT NOT NULL DEFAULT 'hold',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.interview_feedback ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Internal users can view feedback"
ON public.interview_feedback FOR SELECT
USING (
  has_role(auth.uid(), 'recruiter'::app_role)
  OR has_role(auth.uid(), 'admin'::app_role)
  OR has_role(auth.uid(), 'panel'::app_role)
  OR has_role(auth.uid(), 'hr_team'::app_role)
  OR has_role(auth.uid(), 'hr_head'::app_role)
);

CREATE POLICY "Reviewers can create feedback"
ON public.interview_feedback FOR INSERT
WITH CHECK (
  auth.uid() = reviewer_id
  AND (
    has_role(auth.uid(), 'recruiter'::app_role)
    OR has_role(auth.uid(), 'admin'::app_role)
    OR has_role(auth.uid(), 'panel'::app_role)
  )
);

CREATE POLICY "Reviewers can update own feedback"
ON public.interview_feedback FOR UPDATE
USING (auth.uid() = reviewer_id);

-- Trigger for updated_at
CREATE TRIGGER update_interview_feedback_updated_at
BEFORE UPDATE ON public.interview_feedback
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();
