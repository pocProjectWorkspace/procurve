
-- Required fields rules (global or per-requisition)
CREATE TABLE public.required_fields_rules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  scope_type text NOT NULL DEFAULT 'global' CHECK (scope_type IN ('global', 'requisition')),
  requisition_id uuid REFERENCES public.jobs(id) ON DELETE CASCADE,
  field_key text NOT NULL,
  required boolean NOT NULL DEFAULT true,
  ask_channel text NOT NULL DEFAULT 'portal' CHECK (ask_channel IN ('portal', 'whatsapp', 'email')),
  template_id uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.required_fields_rules ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Internal users can view rules"
  ON public.required_fields_rules FOR SELECT
  USING (
    has_role(auth.uid(), 'recruiter') OR
    has_role(auth.uid(), 'admin') OR
    has_role(auth.uid(), 'hr_head') OR
    has_role(auth.uid(), 'hr_team')
  );

CREATE POLICY "Admins can manage rules"
  ON public.required_fields_rules FOR ALL
  USING (has_role(auth.uid(), 'admin'));

-- Candidate missing fields tracker
CREATE TABLE public.candidate_missing_fields (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid NOT NULL REFERENCES public.applications(id) ON DELETE CASCADE,
  field_key text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'requested', 'received', 'verified', 'not_applicable')),
  value_text text,
  evidence_source text CHECK (evidence_source IN ('cv', 'whatsapp', 'portal', 'manual')),
  last_requested_at timestamptz,
  resolved_at timestamptz,
  assigned_to uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.candidate_missing_fields ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Internal users can view missing fields"
  ON public.candidate_missing_fields FOR SELECT
  USING (
    has_role(auth.uid(), 'recruiter') OR
    has_role(auth.uid(), 'admin') OR
    has_role(auth.uid(), 'hr_head') OR
    has_role(auth.uid(), 'hr_team')
  );

CREATE POLICY "Recruiters can manage missing fields"
  ON public.candidate_missing_fields FOR ALL
  USING (
    has_role(auth.uid(), 'recruiter') OR
    has_role(auth.uid(), 'admin')
  );

CREATE POLICY "Candidates can view own missing fields"
  ON public.candidate_missing_fields FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM applications a
      JOIN candidates c ON c.id = a.candidate_id
      WHERE a.id = candidate_missing_fields.application_id
      AND c.user_id = auth.uid()
    )
  );

-- Triggers for updated_at
CREATE TRIGGER update_required_fields_rules_updated_at
  BEFORE UPDATE ON public.required_fields_rules
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_candidate_missing_fields_updated_at
  BEFORE UPDATE ON public.candidate_missing_fields
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
