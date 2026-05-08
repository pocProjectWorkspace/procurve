
-- Create otp_requests table for WhatsApp OTP verification
CREATE TABLE public.otp_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  phone_e164 text NOT NULL,
  otp_hash text NOT NULL,
  expires_at timestamptz NOT NULL DEFAULT (now() + interval '5 minutes'),
  attempts integer NOT NULL DEFAULT 0,
  resend_count integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'sent',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.otp_requests ENABLE ROW LEVEL SECURITY;

-- Only edge functions (service role) can manage OTP requests
-- No client-side access needed
CREATE POLICY "Service role only" ON public.otp_requests
FOR ALL USING (false);

-- Add phone_e164 column to candidates if not exists
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='candidates' AND column_name='phone_e164') THEN
    ALTER TABLE public.candidates ADD COLUMN phone_e164 text UNIQUE;
  END IF;
END $$;

-- Create index for OTP lookups
CREATE INDEX idx_otp_requests_phone ON public.otp_requests (phone_e164, status);
CREATE INDEX idx_otp_requests_expires ON public.otp_requests (expires_at);
