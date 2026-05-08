
-- HR Cases table
CREATE TABLE public.hr_cases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  candidate_id uuid NOT NULL,
  requisition_id uuid REFERENCES public.jobs(id),
  stage text NOT NULL DEFAULT 'hr_round_pending',
  assigned_hr uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.hr_cases ENABLE ROW LEVEL SECURITY;

CREATE POLICY "HR team can view cases" ON public.hr_cases FOR SELECT
  USING (has_role(auth.uid(), 'hr_team') OR has_role(auth.uid(), 'hr_head') OR has_role(auth.uid(), 'admin'));
CREATE POLICY "HR team can insert cases" ON public.hr_cases FOR INSERT
  WITH CHECK (has_role(auth.uid(), 'hr_team') OR has_role(auth.uid(), 'admin'));
CREATE POLICY "HR team can update cases" ON public.hr_cases FOR UPDATE
  USING (has_role(auth.uid(), 'hr_team') OR has_role(auth.uid(), 'admin'));

-- HR Round Feedback
CREATE TABLE public.hr_round_feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id uuid NOT NULL REFERENCES public.hr_cases(id) ON DELETE CASCADE,
  notes text,
  ratings_json jsonb NOT NULL DEFAULT '{}'::jsonb,
  recommendation text NOT NULL DEFAULT 'hold',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.hr_round_feedback ENABLE ROW LEVEL SECURITY;

CREATE POLICY "HR team can manage feedback" ON public.hr_round_feedback FOR ALL
  USING (has_role(auth.uid(), 'hr_team') OR has_role(auth.uid(), 'admin'));

-- Offer Recommendations
CREATE TABLE public.offer_recommendations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id uuid NOT NULL REFERENCES public.hr_cases(id) ON DELETE CASCADE,
  band_min numeric,
  band_max numeric,
  suggested_salary numeric,
  reasoning_text text,
  status text NOT NULL DEFAULT 'draft',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.offer_recommendations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "HR team can manage recommendations" ON public.offer_recommendations FOR ALL
  USING (has_role(auth.uid(), 'hr_team') OR has_role(auth.uid(), 'hr_head') OR has_role(auth.uid(), 'admin'));

-- Offers
CREATE TABLE public.offers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id uuid NOT NULL REFERENCES public.hr_cases(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'draft',
  salary numeric,
  joining_date date,
  benefits_json jsonb DEFAULT '[]'::jsonb,
  offer_letter_url text,
  contract_type text DEFAULT 'permanent',
  probation_period text DEFAULT '3 months',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.offers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "HR team can manage offers" ON public.offers FOR ALL
  USING (has_role(auth.uid(), 'hr_team') OR has_role(auth.uid(), 'hr_head') OR has_role(auth.uid(), 'admin'));

-- Document Requests
CREATE TABLE public.document_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id uuid NOT NULL REFERENCES public.hr_cases(id) ON DELETE CASCADE,
  doc_type text NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.document_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "HR team can manage doc requests" ON public.document_requests FOR ALL
  USING (has_role(auth.uid(), 'hr_team') OR has_role(auth.uid(), 'admin'));
CREATE POLICY "Candidates can view own doc requests" ON public.document_requests FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM hr_cases hc JOIN candidates c ON c.id = hc.candidate_id
    WHERE hc.id = document_requests.case_id AND c.user_id = auth.uid()
  ));

-- Candidate Documents
CREATE TABLE public.candidate_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  candidate_id uuid NOT NULL,
  doc_type text NOT NULL,
  file_url text,
  verified_status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.candidate_documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "HR team can manage candidate docs" ON public.candidate_documents FOR ALL
  USING (has_role(auth.uid(), 'hr_team') OR has_role(auth.uid(), 'admin'));
CREATE POLICY "Candidates can manage own docs" ON public.candidate_documents FOR ALL
  USING (EXISTS (SELECT 1 FROM candidates c WHERE c.id = candidate_documents.candidate_id AND c.user_id = auth.uid()));

-- Triggers for updated_at
CREATE TRIGGER update_hr_cases_updated_at BEFORE UPDATE ON public.hr_cases
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_hr_round_feedback_updated_at BEFORE UPDATE ON public.hr_round_feedback
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_offer_recommendations_updated_at BEFORE UPDATE ON public.offer_recommendations
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_offers_updated_at BEFORE UPDATE ON public.offers
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_document_requests_updated_at BEFORE UPDATE ON public.document_requests
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_candidate_documents_updated_at BEFORE UPDATE ON public.candidate_documents
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
