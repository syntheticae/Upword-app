ALTER TABLE public.user_study_vault
  ADD COLUMN IF NOT EXISTS mastery_units jsonb CHECK (jsonb_typeof(mastery_units) = 'object' AND pg_column_size(mastery_units) <= 262144),
  ADD COLUMN IF NOT EXISTS vocab_size jsonb CHECK (jsonb_typeof(vocab_size) = 'object' AND pg_column_size(vocab_size) <= 65536);

CREATE TABLE IF NOT EXISTS public.apple_account_grants (
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  client_id text NOT NULL,
  refresh_token text NOT NULL,
  grant_version uuid NOT NULL,
  PRIMARY KEY (user_id, client_id)
);
ALTER TABLE public.apple_account_grants ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.apple_account_grants FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.apple_account_grants TO service_role;

CREATE OR REPLACE FUNCTION public.protect_profile_entitlement_columns()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF auth.role() = 'authenticated' THEN
    IF TG_OP = 'INSERT' THEN
      NEW.tier := 'Starter';
      NEW.is_premium := false;
      NEW.premium_expiry_date := NULL;
    ELSE
      NEW.tier := OLD.tier;
      NEW.is_premium := OLD.is_premium;
      NEW.premium_expiry_date := OLD.premium_expiry_date;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_protect_profile_entitlements ON public.profiles;
CREATE TRIGGER trg_protect_profile_entitlements
  BEFORE INSERT OR UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.protect_profile_entitlement_columns();

-- Access tokens can outlive account deletion. An avatar write also requires an existing profile.
ALTER POLICY avatars_own_insert ON storage.objects WITH CHECK (
  bucket_id = 'avatars'
  AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
  AND EXISTS (SELECT 1 FROM public.profiles WHERE id = (SELECT auth.uid()))
);
ALTER POLICY avatars_own_update ON storage.objects WITH CHECK (
  bucket_id = 'avatars'
  AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
  AND EXISTS (SELECT 1 FROM public.profiles WHERE id = (SELECT auth.uid()))
);

-- Account deletion removes avatar objects through the Storage API before calling this RPC.
CREATE OR REPLACE FUNCTION public.delete_user_account()
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_uid uuid := auth.uid();
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Not authenticated' USING ERRCODE = '42501';
  END IF;
  IF EXISTS (
    SELECT 1 FROM storage.objects
    WHERE bucket_id = 'avatars' AND (storage.foldername(name))[1] = v_uid::text
  ) THEN
    RAISE EXCEPTION 'Remove account avatars using the Storage API first';
  END IF;
  IF EXISTS (SELECT 1 FROM public.apple_account_grants WHERE user_id = v_uid) THEN
    RAISE EXCEPTION 'Revoke Apple authorization before deleting the account';
  END IF;
  DELETE FROM public.user_attempts WHERE user_id = v_uid;
  DELETE FROM public.user_study_vault WHERE user_id = v_uid;
  DELETE FROM public.profiles WHERE id = v_uid;
  DELETE FROM auth.users WHERE id = v_uid;
END;
$$;

REVOKE ALL ON FUNCTION public.delete_user_account() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.delete_user_account() TO authenticated;
