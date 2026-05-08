
-- Requisitions table (extends concept of jobs for owner workflow)
CREATE TABLE public.requisitions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL,
  org_name text,
  department text,
  role_title text NOT NULL,
  location text,
  employment_type text DEFAULT 'full_time',
  experience_level text DEFAULT 'mid',
  budget_min numeric,
  budget_max numeric,
  budget_currency text DEFAULT 'AED',
  priority text DEFAULT 'medium',
  target_join_date date,
  status text NOT NULL DEFAULT 'draft',
  job_id uuid REFERENCES public.jobs(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.requisitions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Owners can manage own requisitions" ON public.requisitions
  FOR ALL USING (auth.uid() = owner_id);

CREATE POLICY "HR Head can view requisitions" ON public.requisitions
  FOR SELECT USING (has_role(auth.uid(), 'hr_head') OR has_role(auth.uid(), 'admin') OR has_role(auth.uid(), 'recruiter'));

-- JD Documents
CREATE TABLE public.jd_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  requisition_id uuid NOT NULL REFERENCES public.requisitions(id) ON DELETE CASCADE,
  section_key text NOT NULL,
  section_title text NOT NULL,
  content text,
  sort_order int DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.jd_documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Owner manages own jd docs" ON public.jd_documents
  FOR ALL USING (EXISTS (SELECT 1 FROM public.requisitions r WHERE r.id = jd_documents.requisition_id AND r.owner_id = auth.uid()));

CREATE POLICY "Internal view jd docs" ON public.jd_documents
  FOR SELECT USING (has_role(auth.uid(), 'hr_head') OR has_role(auth.uid(), 'admin') OR has_role(auth.uid(), 'recruiter'));

-- JD Skills
CREATE TABLE public.jd_skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  requisition_id uuid NOT NULL REFERENCES public.requisitions(id) ON DELETE CASCADE,
  skill_name text NOT NULL,
  weight int DEFAULT 5 CHECK (weight >= 1 AND weight <= 10),
  is_must_have boolean DEFAULT false,
  min_years int,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.jd_skills ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Owner manages own skills" ON public.jd_skills
  FOR ALL USING (EXISTS (SELECT 1 FROM public.requisitions r WHERE r.id = jd_skills.requisition_id AND r.owner_id = auth.uid()));

CREATE POLICY "Internal view skills" ON public.jd_skills
  FOR SELECT USING (has_role(auth.uid(), 'hr_head') OR has_role(auth.uid(), 'admin') OR has_role(auth.uid(), 'recruiter'));

-- Psychometric Requirements
CREATE TABLE public.psychometric_requirements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  requisition_id uuid NOT NULL REFERENCES public.requisitions(id) ON DELETE CASCADE,
  question_key text NOT NULL,
  question_label text NOT NULL,
  answer_type text NOT NULL DEFAULT 'select',
  answer_value text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.psychometric_requirements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Owner manages own psychometrics" ON public.psychometric_requirements
  FOR ALL USING (EXISTS (SELECT 1 FROM public.requisitions r WHERE r.id = psychometric_requirements.requisition_id AND r.owner_id = auth.uid()));

CREATE POLICY "Internal view psychometrics" ON public.psychometric_requirements
  FOR SELECT USING (has_role(auth.uid(), 'hr_head') OR has_role(auth.uid(), 'admin') OR has_role(auth.uid(), 'recruiter'));

-- Interview Rounds (owner-defined plan, not actual scheduled interviews)
CREATE TABLE public.interview_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  requisition_id uuid NOT NULL REFERENCES public.requisitions(id) ON DELETE CASCADE,
  round_number int NOT NULL DEFAULT 1,
  round_name text NOT NULL,
  panel_members jsonb DEFAULT '[]',
  competency_focus jsonb DEFAULT '[]',
  duration_minutes int DEFAULT 60,
  mode text DEFAULT 'video',
  scorecard_template text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.interview_plans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Owner manages own plans" ON public.interview_plans
  FOR ALL USING (EXISTS (SELECT 1 FROM public.requisitions r WHERE r.id = interview_plans.requisition_id AND r.owner_id = auth.uid()));

CREATE POLICY "Internal view plans" ON public.interview_plans
  FOR SELECT USING (has_role(auth.uid(), 'hr_head') OR has_role(auth.uid(), 'admin') OR has_role(auth.uid(), 'recruiter') OR has_role(auth.uid(), 'panel'));

-- Approval Requests
CREATE TABLE public.approval_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  requisition_id uuid NOT NULL REFERENCES public.requisitions(id) ON DELETE CASCADE,
  requested_by uuid NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  reviewer_id uuid,
  decision_reason text,
  ai_suggestions jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  decided_at timestamptz
);

ALTER TABLE public.approval_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Owner manages own approvals" ON public.approval_requests
  FOR ALL USING (auth.uid() = requested_by);

CREATE POLICY "HR Head manages approvals" ON public.approval_requests
  FOR ALL USING (has_role(auth.uid(), 'hr_head') OR has_role(auth.uid(), 'admin'));

-- Triggers for updated_at
CREATE TRIGGER update_requisitions_updated_at BEFORE UPDATE ON public.requisitions
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_jd_documents_updated_at BEFORE UPDATE ON public.jd_documents
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
