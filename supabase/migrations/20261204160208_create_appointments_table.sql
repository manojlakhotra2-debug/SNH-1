/*
# Create appointments table (single-tenant, no auth)

1. New Tables
- `appointments`
  - `id` (uuid, primary key)
  - `full_name` (text, not null) — patient's full name
  - `phone` (text, not null) — contact phone number
  - `doctor` (text, not null) — requested doctor
  - `department` (text, not null) — requested department/service
  - `preferred_date` (date, not null) — preferred appointment date
  - `message` (text, nullable) — optional notes from the patient
  - `status` (text, not null, default 'pending') — appointment status
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `appointments`.
- Grant INSERT to `anon` + `authenticated` so the public booking form can submit.
- Allow anon + authenticated INSERT because this is a public appointment booking form (single-tenant, no sign-in).
- No SELECT/UPDATE/DELETE for anon: submissions are write-only from the browser; staff review them via the dashboard.

*/

CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone text NOT NULL,
  doctor text NOT NULL,
  department text NOT NULL,
  preferred_date date NOT NULL,
  message text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON appointments TO anon, authenticated;

DROP POLICY IF EXISTS "public can submit appointments" ON appointments;
CREATE POLICY "public can submit appointments"
ON appointments FOR INSERT
TO anon, authenticated
WITH CHECK (true);
