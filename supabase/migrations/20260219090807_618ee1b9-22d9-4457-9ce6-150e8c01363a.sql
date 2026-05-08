
-- Add mode column to jd_documents if not exists
ALTER TABLE public.jd_documents ADD COLUMN IF NOT EXISTS mode text NOT NULL DEFAULT 'ai';
ALTER TABLE public.jd_documents ADD COLUMN IF NOT EXISTS role_title text;

-- Create jd_versions table
CREATE TABLE IF NOT EXISTS public.jd_versions (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  jd_document_id uuid NOT NULL REFERENCES public.jd_documents(id) ON DELETE CASCADE,
  requisition_id uuid NOT NULL REFERENCES public.requisitions(id) ON DELETE CASCADE,
  version_no integer NOT NULL DEFAULT 1,
  content_json jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.jd_versions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Owner manages own jd versions"
ON public.jd_versions FOR ALL
USING (EXISTS (
  SELECT 1 FROM requisitions r WHERE r.id = jd_versions.requisition_id AND r.owner_id = auth.uid()
));

CREATE POLICY "Internal view jd versions"
ON public.jd_versions FOR SELECT
USING (has_role(auth.uid(), 'hr_head'::app_role) OR has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'recruiter'::app_role));

-- Create jd_assistant_chats table
CREATE TABLE IF NOT EXISTS public.jd_assistant_chats (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  requisition_id uuid NOT NULL REFERENCES public.requisitions(id) ON DELETE CASCADE,
  user_id uuid NOT NULL,
  messages_json jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.jd_assistant_chats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own assistant chats"
ON public.jd_assistant_chats FOR ALL
USING (auth.uid() = user_id);
