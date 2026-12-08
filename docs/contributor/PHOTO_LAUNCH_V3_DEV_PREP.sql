-- Development contributor Supabase project ONLY (wkgyajmdxygnbfwxdgrz).
-- Source agreement: lib/contributions/photo-permissions.ts, v3. V2 remains immutable.
BEGIN;
ALTER TABLE public.ctg_photo_license_acceptances
  ADD COLUMN IF NOT EXISTS official_social_media boolean NOT NULL DEFAULT false;
DO $guard$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'ctg_photo_license_social_scope_guard'
    AND conrelid = 'public.ctg_photo_license_acceptances'::regclass) THEN
    ALTER TABLE public.ctg_photo_license_acceptances
      ADD CONSTRAINT ctg_photo_license_social_scope_guard CHECK (
        (license_version <> 'ctg-photo-license-v2' OR official_social_media = false)
        AND (license_version <> 'ctg-photo-license-v3' OR official_social_media = true)
      );
  END IF;
END
$guard$;
INSERT INTO public.ctg_photo_license_versions (version,full_text,text_sha256)
VALUES ('ctg-photo-license-v3','You retain copyright in each photograph you submit. You are not transferring ownership to Celebrate The Game.

For this photograph, I retain my copyright and grant Celebrate The Game a nonexclusive, worldwide, royalty-free license to privately store, screen, review, reproduce, reasonably crop, resize, and format it, and to display it on Celebrate The Game''s website and official social media accounts for editorial, educational, and related organic promotion of its stories, schools, traditions, and experiences. I permit technical rights reasonably needed for social platforms to display those authorized posts. This does not permit paid advertising, endorsements, merchandise, resale, independent third-party licensing, or unrelated commercial use; those uses require separate permission. Submission does not guarantee publication: Celebrate The Game may decline, remove, or choose not to use any image at its editorial discretion.

I took this photograph, or I have written authority from its copyright owner to grant the permissions selected for this specific photograph.

I understand that permission from the photographer does not replace any needed permission concerning identifiable people, especially children. I will disclose if identifiable children appear.

If you need to report a rights concern or request removal, contact Celebrate The Game. Removal requests will be reviewed promptly; previously distributed copies may not be fully retrievable.',
  encode(extensions.digest('You retain copyright in each photograph you submit. You are not transferring ownership to Celebrate The Game.

For this photograph, I retain my copyright and grant Celebrate The Game a nonexclusive, worldwide, royalty-free license to privately store, screen, review, reproduce, reasonably crop, resize, and format it, and to display it on Celebrate The Game''s website and official social media accounts for editorial, educational, and related organic promotion of its stories, schools, traditions, and experiences. I permit technical rights reasonably needed for social platforms to display those authorized posts. This does not permit paid advertising, endorsements, merchandise, resale, independent third-party licensing, or unrelated commercial use; those uses require separate permission. Submission does not guarantee publication: Celebrate The Game may decline, remove, or choose not to use any image at its editorial discretion.

I took this photograph, or I have written authority from its copyright owner to grant the permissions selected for this specific photograph.

I understand that permission from the photographer does not replace any needed permission concerning identifiable people, especially children. I will disclose if identifiable children appear.

If you need to report a rights concern or request removal, contact Celebrate The Game. Removal requests will be reviewed promptly; previously distributed copies may not be fully retrievable.','sha256'),'hex'))
ON CONFLICT (version) DO NOTHING;

CREATE TABLE IF NOT EXISTS public.ctg_photo_launch_settings (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  mode text NOT NULL DEFAULT 'controlled' CHECK (mode IN ('controlled','open')),
  paused boolean NOT NULL DEFAULT true,
  weekly_limit integer NOT NULL DEFAULT 3 CHECK (weekly_limit = 3),
  max_per_submission integer NOT NULL DEFAULT 3 CHECK (max_per_submission = 3),
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by text NOT NULL DEFAULT 'system' CHECK (length(trim(updated_by)) > 0)
);
ALTER TABLE public.ctg_photo_launch_settings ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.ctg_photo_launch_settings FROM PUBLIC, anon, authenticated;
GRANT SELECT, UPDATE ON TABLE public.ctg_photo_launch_settings TO service_role;
INSERT INTO public.ctg_photo_launch_settings (id) VALUES (1) ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS public.ctg_photo_launch_settings_events (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  changed_at timestamptz NOT NULL DEFAULT now(),
  changed_by text NOT NULL,
  old_mode text NOT NULL,
  new_mode text NOT NULL,
  old_paused boolean NOT NULL,
  new_paused boolean NOT NULL
);
ALTER TABLE public.ctg_photo_launch_settings_events ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.ctg_photo_launch_settings_events FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT ON TABLE public.ctg_photo_launch_settings_events TO service_role;
GRANT USAGE ON SEQUENCE public.ctg_photo_launch_settings_events_id_seq TO service_role;

CREATE OR REPLACE FUNCTION public.ctg_audit_photo_launch_settings()
RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER
SET search_path = pg_catalog, public
AS $body$
BEGIN
  INSERT INTO public.ctg_photo_launch_settings_events
    (changed_by,old_mode,new_mode,old_paused,new_paused)
  VALUES (NEW.updated_by,OLD.mode,NEW.mode,OLD.paused,NEW.paused);
  RETURN NEW;
END;
$body$;
REVOKE ALL ON FUNCTION public.ctg_audit_photo_launch_settings() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS ctg_audit_photo_launch_settings_trigger ON public.ctg_photo_launch_settings;
CREATE TRIGGER ctg_audit_photo_launch_settings_trigger
AFTER UPDATE ON public.ctg_photo_launch_settings
FOR EACH ROW EXECUTE FUNCTION public.ctg_audit_photo_launch_settings();
COMMIT;

-- Verification (no writes required):
-- SELECT version,text_sha256 FROM public.ctg_photo_license_versions;
-- SELECT * FROM public.ctg_photo_launch_settings;
-- A trusted authenticated founder server must update mode/paused and set updated_by;
-- never grant browsers direct database read/write access.
