
-- Messaging providers table
CREATE TABLE public.messaging_providers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  provider_type text NOT NULL DEFAULT 'cloud_api', -- cloud_api | twilio
  is_primary boolean NOT NULL DEFAULT false,
  is_active boolean NOT NULL DEFAULT false,
  config jsonb NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.messaging_providers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can manage messaging_providers" ON public.messaging_providers FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));

-- WhatsApp templates table
CREATE TABLE public.whatsapp_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  language text NOT NULL DEFAULT 'en',
  category text NOT NULL DEFAULT 'utility', -- utility | marketing | authentication
  body_text text NOT NULL,
  header_text text,
  footer_text text,
  variables jsonb DEFAULT '[]',
  status text NOT NULL DEFAULT 'draft', -- draft | pending | approved | rejected
  provider_template_id text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.whatsapp_templates ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can manage whatsapp_templates" ON public.whatsapp_templates FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Internal users can view whatsapp_templates" ON public.whatsapp_templates FOR SELECT USING (
  has_role(auth.uid(), 'recruiter'::app_role)
  OR has_role(auth.uid(), 'hr_team'::app_role)
  OR has_role(auth.uid(), 'hr_head'::app_role)
);

-- WhatsApp messages table
CREATE TABLE public.whatsapp_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_id uuid REFERENCES public.messaging_providers(id),
  candidate_id uuid,
  direction text NOT NULL DEFAULT 'outbound', -- outbound | inbound
  phone_e164 text NOT NULL,
  template_id uuid REFERENCES public.whatsapp_templates(id),
  message_body text,
  status text NOT NULL DEFAULT 'queued', -- queued | sent | delivered | read | failed
  external_message_id text,
  error_message text,
  metadata jsonb DEFAULT '{}',
  sent_at timestamptz,
  delivered_at timestamptz,
  read_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.whatsapp_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can manage whatsapp_messages" ON public.whatsapp_messages FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Internal users can view whatsapp_messages" ON public.whatsapp_messages FOR SELECT USING (
  has_role(auth.uid(), 'recruiter'::app_role)
  OR has_role(auth.uid(), 'hr_team'::app_role)
  OR has_role(auth.uid(), 'hr_head'::app_role)
);
CREATE POLICY "Recruiters can send messages" ON public.whatsapp_messages FOR INSERT WITH CHECK (
  has_role(auth.uid(), 'recruiter'::app_role)
  OR has_role(auth.uid(), 'hr_team'::app_role)
  OR has_role(auth.uid(), 'admin'::app_role)
);

-- Candidate opt-in tracking
CREATE TABLE public.candidate_messaging_consent (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  candidate_id uuid NOT NULL,
  phone_e164 text NOT NULL,
  opted_in boolean NOT NULL DEFAULT false,
  opted_in_at timestamptz,
  opted_out_at timestamptz,
  consent_source text DEFAULT 'portal', -- portal | whatsapp | manual
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(candidate_id, phone_e164)
);
ALTER TABLE public.candidate_messaging_consent ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can manage consent" ON public.candidate_messaging_consent FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Internal users can view consent" ON public.candidate_messaging_consent FOR SELECT USING (
  has_role(auth.uid(), 'recruiter'::app_role)
  OR has_role(auth.uid(), 'hr_team'::app_role)
);
CREATE POLICY "Internal users can update consent" ON public.candidate_messaging_consent FOR UPDATE USING (
  has_role(auth.uid(), 'recruiter'::app_role)
  OR has_role(auth.uid(), 'hr_team'::app_role)
);
CREATE POLICY "Internal users can insert consent" ON public.candidate_messaging_consent FOR INSERT WITH CHECK (
  has_role(auth.uid(), 'recruiter'::app_role)
  OR has_role(auth.uid(), 'hr_team'::app_role)
  OR has_role(auth.uid(), 'admin'::app_role)
);

-- Rate limiting tracking table
CREATE TABLE public.messaging_rate_limits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  phone_e164 text NOT NULL,
  window_start timestamptz NOT NULL DEFAULT now(),
  message_count integer NOT NULL DEFAULT 1,
  UNIQUE(phone_e164, window_start)
);
ALTER TABLE public.messaging_rate_limits ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service role only for rate limits" ON public.messaging_rate_limits FOR ALL USING (false);

-- Updated_at triggers
CREATE TRIGGER update_messaging_providers_updated_at BEFORE UPDATE ON public.messaging_providers FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_whatsapp_templates_updated_at BEFORE UPDATE ON public.whatsapp_templates FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_whatsapp_messages_updated_at BEFORE UPDATE ON public.whatsapp_messages FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_candidate_messaging_consent_updated_at BEFORE UPDATE ON public.candidate_messaging_consent FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
