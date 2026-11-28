-- Upword Initial Production Schema, RLS, Avatars Storage & Self-Service Account Deletion RPC
-- Project: qzgztpmidwbkvukmsdsf (ap-southeast-1)

-- 1. Profiles table
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL DEFAULT 'Learner',
  email text,
  avatar_url text,
  english_goal text NOT NULL DEFAULT 'IELTS Academic',
  cefr_level text NOT NULL DEFAULT 'B1',
  target_band text NOT NULL DEFAULT '7.0',
  target_accuracy integer NOT NULL DEFAULT 80,
  preferred_dialect text NOT NULL DEFAULT 'en-US',
  daily_goal_minutes integer NOT NULL DEFAULT 30,
  tier text NOT NULL DEFAULT 'Starter',
  is_premium boolean NOT NULL DEFAULT false,
  premium_expiry_date timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.profiles FROM PUBLIC, anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO authenticated;

DROP POLICY IF EXISTS profiles_own_select ON public.profiles;
CREATE POLICY profiles_own_select ON public.profiles
  FOR SELECT TO authenticated
  USING ((SELECT auth.uid()) = id);

DROP POLICY IF EXISTS profiles_own_insert ON public.profiles;
CREATE POLICY profiles_own_insert ON public.profiles
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT auth.uid()) = id);

DROP POLICY IF EXISTS profiles_own_update ON public.profiles;
CREATE POLICY profiles_own_update ON public.profiles
  FOR UPDATE TO authenticated
  USING ((SELECT auth.uid()) = id)
  WITH CHECK ((SELECT auth.uid()) = id);

DROP POLICY IF EXISTS profiles_own_delete ON public.profiles;
CREATE POLICY profiles_own_delete ON public.profiles
  FOR DELETE TO authenticated
  USING ((SELECT auth.uid()) = id);

-- Trigger for new auth users
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (id, name, email, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NULLIF(TRIM(NEW.raw_user_meta_data ->> 'name'), ''), NULLIF(TRIM(NEW.raw_user_meta_data ->> 'full_name'), ''), 'Learner'),
    NEW.email,
    NEW.raw_user_meta_data ->> 'avatar_url'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 2. User attempts table
CREATE TABLE IF NOT EXISTS public.user_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  attempt_type text NOT NULL DEFAULT 'exercise' CHECK (attempt_type IN ('exercise', 'assessment', 'diagnostic', 'sprint')),
  subject_category text NOT NULL,
  score numeric NOT NULL DEFAULT 0,
  total_questions integer NOT NULL DEFAULT 0,
  correct_answers integer NOT NULL DEFAULT 0,
  time_taken_seconds integer NOT NULL DEFAULT 0,
  band_or_cefr text,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_user_attempts_user_created
  ON public.user_attempts (user_id, created_at DESC);

ALTER TABLE public.user_attempts ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.user_attempts FROM PUBLIC, anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_attempts TO authenticated;

DROP POLICY IF EXISTS user_attempts_own_all ON public.user_attempts;
CREATE POLICY user_attempts_own_all ON public.user_attempts
  FOR ALL TO authenticated
  USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id);

-- 3. Universal cloud sync vault (progress, mistake bank SRS, writing submissions, exam plan)
CREATE TABLE IF NOT EXISTS public.user_study_vault (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  progress_snapshot jsonb NOT NULL DEFAULT '{}'::jsonb
    CHECK (jsonb_typeof(progress_snapshot) = 'object' AND pg_column_size(progress_snapshot) <= 524288),
  mistake_vault jsonb NOT NULL DEFAULT '[]'::jsonb
    CHECK (jsonb_typeof(mistake_vault) = 'array' AND pg_column_size(mistake_vault) <= 524288),
  writing_submissions jsonb NOT NULL DEFAULT '[]'::jsonb
    CHECK (jsonb_typeof(writing_submissions) = 'array' AND pg_column_size(writing_submissions) <= 524288),
  exam_plan jsonb NOT NULL DEFAULT '{}'::jsonb
    CHECK (jsonb_typeof(exam_plan) = 'object' AND pg_column_size(exam_plan) <= 131072),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.user_study_vault ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.user_study_vault FROM PUBLIC, anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_study_vault TO authenticated;

DROP POLICY IF EXISTS user_study_vault_own_all ON public.user_study_vault;
CREATE POLICY user_study_vault_own_all ON public.user_study_vault
  FOR ALL TO authenticated
  USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id);

-- 4. App Store Guideline 5.1.1(v) self-service account deletion RPC
CREATE OR REPLACE FUNCTION public.delete_user_account()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_uid uuid := auth.uid();
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Not authenticated' USING ERRCODE = '42501';
  END IF;

  DELETE FROM public.user_attempts WHERE user_id = v_uid;
  DELETE FROM public.user_study_vault WHERE user_id = v_uid;
  DELETE FROM public.profiles WHERE id = v_uid;
  DELETE FROM auth.users WHERE id = v_uid;
END;
$$;

REVOKE ALL ON FUNCTION public.delete_user_account() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.delete_user_account() TO authenticated;

-- 5. Avatars public bucket & user-scoped storage RLS
INSERT INTO storage.buckets (id, name, public)
VALUES ('avatars', 'avatars', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS avatars_public_select ON storage.objects;
CREATE POLICY avatars_public_select ON storage.objects
  FOR SELECT TO public
  USING (bucket_id = 'avatars');

DROP POLICY IF EXISTS avatars_own_insert ON storage.objects;
CREATE POLICY avatars_own_insert ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'avatars'
    AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
  );

DROP POLICY IF EXISTS avatars_own_update ON storage.objects;
CREATE POLICY avatars_own_update ON storage.objects
  FOR UPDATE TO authenticated
  USING (
    bucket_id = 'avatars'
    AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
  )
  WITH CHECK (
    bucket_id = 'avatars'
    AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
  );

DROP POLICY IF EXISTS avatars_own_delete ON storage.objects;
CREATE POLICY avatars_own_delete ON storage.objects
  FOR DELETE TO authenticated
  USING (
    bucket_id = 'avatars'
    AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
  );
