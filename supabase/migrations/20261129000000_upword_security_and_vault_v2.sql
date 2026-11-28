-- Upword Security Hardening, Onboarding Flag, Vault v2 (SRS + Mastered Vocab) & Avatar Cleanup on Account Deletion
-- Project: qzgztpmidwbkvukmsdsf

-- 1. Explicit onboarding completion flag so SQL default english_goal never skips OnboardingScreen
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS onboarded boolean NOT NULL DEFAULT false;

UPDATE public.profiles
SET onboarded = true
WHERE onboarded = false
  AND updated_at > created_at + interval '5 seconds';

-- 2. Block client-side privilege escalation on subscription/entitlement columns
CREATE OR REPLACE FUNCTION public.protect_profile_entitlement_columns()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF auth.role() = 'authenticated' THEN
    NEW.tier := OLD.tier;
    NEW.is_premium := OLD.is_premium;
    NEW.premium_expiry_date := OLD.premium_expiry_date;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_protect_profile_entitlements ON public.profiles;
CREATE TRIGGER trg_protect_profile_entitlements
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.protect_profile_entitlement_columns();

-- 3. Expand user_study_vault to sync Oxford 3000 SRS deck & mastered academic vocabulary
ALTER TABLE public.user_study_vault
  ADD COLUMN IF NOT EXISTS srs_deck jsonb NOT NULL DEFAULT '{}'::jsonb
    CHECK (jsonb_typeof(srs_deck) = 'object' AND pg_column_size(srs_deck) <= 524288);

ALTER TABLE public.user_study_vault
  ADD COLUMN IF NOT EXISTS mastered_vocab jsonb NOT NULL DEFAULT '{}'::jsonb
    CHECK (jsonb_typeof(mastered_vocab) = 'object' AND pg_column_size(mastered_vocab) <= 262144);

-- 4. Upgrade self-service account deletion RPC to remove public avatar objects before deleting auth.users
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

  DELETE FROM storage.objects
  WHERE bucket_id = 'avatars'
    AND (storage.foldername(name))[1] = v_uid::text;

  DELETE FROM public.user_attempts WHERE user_id = v_uid;
  DELETE FROM public.user_study_vault WHERE user_id = v_uid;
  DELETE FROM public.profiles WHERE id = v_uid;
  DELETE FROM auth.users WHERE id = v_uid;
END;
$$;

REVOKE ALL ON FUNCTION public.delete_user_account() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.delete_user_account() TO authenticated;
