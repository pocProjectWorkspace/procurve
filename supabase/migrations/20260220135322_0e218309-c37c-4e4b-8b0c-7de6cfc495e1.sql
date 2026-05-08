
-- ═══════════════════════════════════════════════════════════════
-- ADMIN PORTAL TABLES
-- ═══════════════════════════════════════════════════════════════

-- 1. Admin Tasks
CREATE TABLE public.admin_tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  priority text NOT NULL DEFAULT 'medium',
  status text NOT NULL DEFAULT 'pending',
  due_at timestamptz,
  assigned_to uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.admin_tasks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can manage admin_tasks" ON public.admin_tasks FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));

-- 2. Workflows
CREATE TABLE public.workflows (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  is_enabled boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.workflows ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can manage workflows" ON public.workflows FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Internal users can view workflows" ON public.workflows FOR SELECT USING (
  has_role(auth.uid(), 'recruiter'::app_role) OR has_role(auth.uid(), 'hr_head'::app_role) OR has_role(auth.uid(), 'hr_team'::app_role)
);

-- 3. Workflow Runs
CREATE TABLE public.workflow_runs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workflow_id uuid NOT NULL REFERENCES public.workflows(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'running',
  latency_ms int,
  error text,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.workflow_runs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can manage workflow_runs" ON public.workflow_runs FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));

-- 4. AI Usage Logs
CREATE TABLE public.ai_usage_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  feature text NOT NULL,
  tokens int NOT NULL DEFAULT 0,
  cost_usd numeric NOT NULL DEFAULT 0,
  latency_ms int NOT NULL DEFAULT 0,
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ai_usage_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can manage ai_usage_logs" ON public.ai_usage_logs FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Internal users can insert ai_usage_logs" ON public.ai_usage_logs FOR INSERT WITH CHECK (
  has_role(auth.uid(), 'recruiter'::app_role) OR has_role(auth.uid(), 'hr_head'::app_role) OR has_role(auth.uid(), 'hr_team'::app_role) OR has_role(auth.uid(), 'panel'::app_role) OR has_role(auth.uid(), 'requirement_owner'::app_role)
);

-- 5. Integrations
CREATE TABLE public.integrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  status text NOT NULL DEFAULT 'healthy',
  last_checked_at timestamptz DEFAULT now(),
  details jsonb DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.integrations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can manage integrations" ON public.integrations FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));

-- 6. AI Settings
CREATE TABLE public.ai_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ai_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can manage ai_settings" ON public.ai_settings FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Internal users can view ai_settings" ON public.ai_settings FOR SELECT USING (
  has_role(auth.uid(), 'recruiter'::app_role) OR has_role(auth.uid(), 'hr_head'::app_role) OR has_role(auth.uid(), 'hr_team'::app_role)
);

-- 7. Compliance Settings
CREATE TABLE public.compliance_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  data_retention_days int NOT NULL DEFAULT 365,
  export_requires_approval boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.compliance_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can manage compliance_settings" ON public.compliance_settings FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));

-- 8. Bias Rules
CREATE TABLE public.bias_rules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  threshold numeric NOT NULL DEFAULT 0.5,
  is_enabled boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.bias_rules ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can manage bias_rules" ON public.bias_rules FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));

-- ═══════════════════════════════════════════════════════════════
-- SEED DATA for integrations, workflows, ai_settings, compliance, bias_rules
-- ═══════════════════════════════════════════════════════════════

-- Integrations seed
INSERT INTO public.integrations (name, status, details) VALUES
  ('Email (SMTP)', 'healthy', '{"provider":"sendgrid","region":"us-east-1"}'::jsonb),
  ('SMS Gateway', 'healthy', '{"provider":"twilio"}'::jsonb),
  ('WhatsApp Business', 'degraded', '{"provider":"meta","note":"Rate limited"}'::jsonb),
  ('Calendar Sync', 'healthy', '{"provider":"google_calendar"}'::jsonb),
  ('Cloud Database', 'healthy', '{"provider":"supabase","version":"15"}'::jsonb);

-- Workflows seed
INSERT INTO public.workflows (name, description, is_enabled) VALUES
  ('CV Parsing Pipeline', 'Automatically parse and extract skills from uploaded CVs', true),
  ('AI Scoring Engine', 'Score candidates against job requirements', true),
  ('Interview Scheduling', 'Auto-schedule interviews based on panel availability', true),
  ('Offer Generation', 'Generate offer letters from templates', true),
  ('Onboarding Trigger', 'Trigger onboarding workflow after offer acceptance', false),
  ('SLA Monitor', 'Monitor and alert on hiring SLA breaches', true);

-- AI Settings seed
INSERT INTO public.ai_settings (key, value) VALUES
  ('scoring_model', '{"model":"gemini-2.5-flash","temperature":0.3,"max_tokens":2048}'::jsonb),
  ('jd_generation', '{"model":"gemini-2.5-pro","temperature":0.7,"max_tokens":4096}'::jsonb),
  ('cv_parsing', '{"model":"gemini-2.5-flash","temperature":0.1,"max_tokens":2048}'::jsonb),
  ('interview_bot', '{"model":"gpt-5-mini","temperature":0.5,"max_tokens":8192}'::jsonb),
  ('scoring_weights', '{"skills":0.4,"experience":0.3,"education":0.15,"cultural_fit":0.15}'::jsonb),
  ('branding', '{"primary_color":"#14B8A6","logo_url":"","company_name":"HireOps AI","dark_mode":false}'::jsonb),
  ('global', '{"timezone":"Asia/Dubai","locale":"en","email_notifications":true,"sms_notifications":false}'::jsonb);

-- Compliance Settings seed
INSERT INTO public.compliance_settings (data_retention_days, export_requires_approval) VALUES (365, true);

-- Bias Rules seed
INSERT INTO public.bias_rules (name, description, threshold, is_enabled) VALUES
  ('Gender Bias Detection', 'Flag scoring patterns that show gender-based bias', 0.15, true),
  ('Age Bias Detection', 'Flag age-correlated rejection patterns', 0.2, true),
  ('Name Anonymization', 'Hide candidate names during initial screening', 0.0, true),
  ('University Bias Check', 'Detect over-indexing on specific universities', 0.25, false),
  ('Experience Inflation Guard', 'Flag suspiciously inflated experience claims', 0.3, true);
