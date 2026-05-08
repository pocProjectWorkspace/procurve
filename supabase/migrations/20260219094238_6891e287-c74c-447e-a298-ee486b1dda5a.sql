
-- Audit logs table
CREATE TABLE public.audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type text NOT NULL, -- requisition|candidate|application|interview|offer|document|system
  entity_id uuid,
  action_type text NOT NULL, -- create|update|approve|reject|move_stage|upload|download|view|override
  performed_by_user_id uuid,
  performed_by_role text,
  department_id text,
  old_value_json jsonb,
  new_value_json jsonb,
  severity text NOT NULL DEFAULT 'low', -- low|medium|high
  metadata_json jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Admin sees everything
CREATE POLICY "Admins can manage audit_logs"
  ON public.audit_logs FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role));

-- HR Team sees only hr-related logs
CREATE POLICY "HR team can view hr-scoped audit_logs"
  ON public.audit_logs FOR SELECT
  USING (
    has_role(auth.uid(), 'hr_team'::app_role)
    AND entity_type IN ('candidate','application','interview','offer','document')
  );

-- HR Head sees all logs (executive view)
CREATE POLICY "HR Head can view audit_logs"
  ON public.audit_logs FOR SELECT
  USING (has_role(auth.uid(), 'hr_head'::app_role));

-- Internal users can insert audit logs
CREATE POLICY "Internal users can insert audit_logs"
  ON public.audit_logs FOR INSERT
  WITH CHECK (
    has_role(auth.uid(), 'admin'::app_role)
    OR has_role(auth.uid(), 'hr_team'::app_role)
    OR has_role(auth.uid(), 'hr_head'::app_role)
    OR has_role(auth.uid(), 'recruiter'::app_role)
    OR has_role(auth.uid(), 'panel'::app_role)
    OR has_role(auth.uid(), 'requirement_owner'::app_role)
  );

CREATE INDEX idx_audit_logs_entity ON public.audit_logs(entity_type, entity_id);
CREATE INDEX idx_audit_logs_user ON public.audit_logs(performed_by_user_id);
CREATE INDEX idx_audit_logs_created ON public.audit_logs(created_at DESC);

-- Audit alerts table
CREATE TABLE public.audit_alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  rule_key text NOT NULL,
  severity text NOT NULL DEFAULT 'medium', -- low|medium|high
  entity_type text NOT NULL,
  entity_id uuid,
  reason_text text NOT NULL,
  status text NOT NULL DEFAULT 'open', -- open|closed
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.audit_alerts ENABLE ROW LEVEL SECURITY;

-- Admin full access
CREATE POLICY "Admins can manage audit_alerts"
  ON public.audit_alerts FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role));

-- HR Head can view alerts (executive)
CREATE POLICY "HR Head can view audit_alerts"
  ON public.audit_alerts FOR SELECT
  USING (has_role(auth.uid(), 'hr_head'::app_role));

CREATE INDEX idx_audit_alerts_status ON public.audit_alerts(status, severity);
