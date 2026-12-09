-- CTG contributor DEVELOPMENT database ONLY: wkgyajmdxygnbfwxdgrz.
-- Staged, private direct-to-Supabase photo upload reservations.
-- NO public upload token is issued by SQL. Server must enforce readiness
-- and verified-email session before requesting the short-lived signed URL.
BEGIN;

CREATE TABLE IF NOT EXISTS public.ctg_photo_upload_reservations (
  photo_id uuid PRIMARY KEY,
  submission_id uuid NOT NULL,
  session_digest text NOT NULL
    CHECK (session_digest ~ '^[a-f0-9]{64}$'),
  email_digest text NOT NULL
    CHECK (email_digest ~ '^[a-f0-9]{64}$'),
  visitor_digest text NOT NULL
    CHECK (visitor_digest ~ '^[a-f0-9]{64}$'),
  original_filename text NOT NULL CHECK (length(original_filename) BETWEEN 1 AND 200),
  school_name text NOT NULL CHECK (length(school_name) BETWEEN 2 AND 160),
  caption text NOT NULL CHECK (length(caption) BETWEEN 5 AND 1000),
  object_path text NOT NULL UNIQUE CHECK (length(object_path) BETWEEN 40 AND 400),
  declared_mime text NOT NULL
    CHECK (declared_mime IN ('image/jpeg','image/png','image/webp')),
  declared_bytes integer NOT NULL CHECK (declared_bytes BETWEEN 1 AND 10485760),
  consent jsonb NOT NULL CHECK (jsonb_typeof(consent)='object'),
  state text NOT NULL DEFAULT 'reserved'
    CHECK (state IN ('reserved','stored','failed')),
  received_sha256 text CHECK (received_sha256 ~ '^[a-f0-9]{64}$'),
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL DEFAULT (now() + interval '2 hours'),
  stored_at timestamptz,
  CHECK (expires_at > created_at)
);
CREATE INDEX IF NOT EXISTS ctg_photo_reserve_email_time_idx
 ON public.ctg_photo_upload_reservations (email_digest,created_at DESC);
CREATE INDEX IF NOT EXISTS ctg_photo_reserve_visitor_time_idx
 ON public.ctg_photo_upload_reservations (visitor_digest,created_at DESC);
CREATE INDEX IF NOT EXISTS ctg_photo_reserve_state_expiry_idx
 ON public.ctg_photo_upload_reservations (state,expires_at);

ALTER TABLE public.ctg_photo_upload_reservations ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.ctg_photo_upload_reservations
 FROM PUBLIC,anon,authenticated;
GRANT SELECT,INSERT,UPDATE,DELETE ON public.ctg_photo_upload_reservations
 TO service_role;

CREATE OR REPLACE FUNCTION public.ctg_photo_reserve_upload(
 p_photo_id uuid,p_submission_id uuid,p_session_digest text,p_visitor_digest text,
 p_mime text,p_bytes integer,p_filename text,p_school text,p_caption text,
 p_consent jsonb
) RETURNS jsonb
LANGUAGE plpgsql SECURITY INVOKER
SET search_path=''
AS $fn$
DECLARE
 v_email text;
 v_mode text;
 v_paused boolean;
 v_count integer;
 v_burst integer;
 v_path text;
 v_extension text;
BEGIN
 IF p_photo_id IS NULL OR p_submission_id IS NULL
    OR p_session_digest IS NULL OR p_session_digest !~ '^[a-f0-9]{64}$'
    OR p_visitor_digest IS NULL OR p_visitor_digest !~ '^[a-f0-9]{64}$'
    OR p_mime NOT IN ('image/jpeg','image/png','image/webp')
    OR p_bytes NOT BETWEEN 1 AND 10485760
    OR p_filename IS NULL OR length(p_filename) NOT BETWEEN 1 AND 200
    OR p_school IS NULL OR length(btrim(p_school)) NOT BETWEEN 2 AND 160
    OR p_caption IS NULL OR length(btrim(p_caption)) NOT BETWEEN 5 AND 1000
    OR p_consent IS NULL OR jsonb_typeof(p_consent)<>'object'
    OR p_consent->>'photoId' IS DISTINCT FROM p_photo_id::text
    OR p_consent->>'permissionVersion' IS DISTINCT FROM 'ctg-photo-license-v3'
    OR p_consent->>'websiteEditorial' IS DISTINCT FROM 'true'
    OR p_consent->>'officialSocialMedia' IS DISTINCT FROM 'true'
    OR p_consent->>'consentAttested' IS DISTINCT FROM 'true'
 THEN RETURN jsonb_build_object('allowed',false,'reason','invalid'); END IF;
 SELECT email_digest INTO v_email
 FROM public.ctg_photo_email_sessions
 WHERE session_digest=p_session_digest
   AND revoked_at IS NULL AND expires_at>now()
 FOR SHARE;
 IF v_email IS NULL THEN
   RETURN jsonb_build_object('allowed',false,'reason','unverified');
 END IF;
 SELECT mode,paused INTO v_mode,v_paused
 FROM public.ctg_photo_launch_settings WHERE id=1 FOR SHARE;
 IF v_mode IS NULL OR v_paused THEN
   RETURN jsonb_build_object('allowed',false,'reason','paused');
 END IF;
 -- Serialize concurrent reservations for the SAME verified address.
 PERFORM pg_catalog.pg_advisory_xact_lock(
   pg_catalog.hashtextextended('ctg-photo-email-quota:'||v_email,0));
 PERFORM pg_catalog.pg_advisory_xact_lock(
   pg_catalog.hashtextextended('ctg-photo-visitor-quota:'||p_visitor_digest,0));
 SELECT count(*) INTO v_count
 FROM public.ctg_photo_upload_reservations
 WHERE email_digest=v_email
   AND created_at>=now()-interval '7 days'
   AND (state='stored' OR (state='reserved' AND expires_at>now()));
 IF v_mode='controlled' AND v_count>=3 THEN
   RETURN jsonb_build_object('allowed',false,'reason','weekly_limit');
 END IF;
 -- These short-window abuse limits remain ON in both B and A modes,
 -- regardless of the founder's removal of the weekly quota.
 SELECT count(*) INTO v_burst
 FROM public.ctg_photo_upload_reservations
 WHERE email_digest=v_email AND created_at>=now()-interval '1 hour';
 IF v_burst>=8 THEN RETURN jsonb_build_object('allowed',false,'reason','rate_limit'); END IF;
 SELECT count(*) INTO v_burst
 FROM public.ctg_photo_upload_reservations
 WHERE visitor_digest=p_visitor_digest
   AND created_at>=now()-interval '24 hours';
 IF v_burst>=35 THEN RETURN jsonb_build_object('allowed',false,'reason','rate_limit'); END IF;

 v_extension:=CASE p_mime WHEN 'image/jpeg' THEN 'jpg'
  WHEN 'image/png' THEN 'png' ELSE 'webp' END;
 v_path:='quarantine/'||p_submission_id::text||'/'||p_photo_id::text||'.'||v_extension;
 INSERT INTO public.ctg_photo_upload_reservations
 (photo_id,submission_id,session_digest,email_digest,visitor_digest,
  original_filename,school_name,caption,object_path,declared_mime,declared_bytes,consent)
 VALUES
 (p_photo_id,p_submission_id,p_session_digest,v_email,p_visitor_digest,
  p_filename,btrim(p_school),btrim(p_caption),v_path,p_mime,p_bytes,p_consent);
 RETURN jsonb_build_object('allowed',true,'photoId',p_photo_id,
   'submissionId',p_submission_id,'privateObjectPath',v_path);
END;
$fn$;

CREATE OR REPLACE FUNCTION public.ctg_photo_abort_upload(
 p_photo_id uuid,p_session_digest text
) RETURNS boolean
LANGUAGE plpgsql SECURITY INVOKER SET search_path=''
AS $fn$
BEGIN
 UPDATE public.ctg_photo_upload_reservations
 SET state='failed'
 WHERE photo_id=p_photo_id AND session_digest=p_session_digest
  AND state='reserved';
 RETURN found;
END;
$fn$;

-- Complete a server-verified object with one atomic transaction:
-- approved license acceptance and an unreviewed private scan-queue record.
-- The safe preview / editorial promotion is a SEPARATE protected process.
CREATE OR REPLACE FUNCTION public.ctg_photo_complete_upload(
 p_photo_id uuid,p_session_digest text,p_original_sha256 text,
 p_actual_mime text,p_actual_bytes integer,p_expected_license_hash text
) RETURNS boolean
LANGUAGE plpgsql SECURITY INVOKER SET search_path=''
AS $fn$
DECLARE
 r public.ctg_photo_upload_reservations%rowtype;
 v_terms public.ctg_photo_license_versions%rowtype;
 v_consent jsonb;
BEGIN
 IF p_original_sha256 IS NULL OR p_original_sha256 !~ '^[a-f0-9]{64}$'
    OR p_expected_license_hash IS NULL
    OR p_expected_license_hash !~ '^[a-f0-9]{64}$'
    OR p_session_digest IS NULL OR p_session_digest !~ '^[a-f0-9]{64}$'
 THEN RETURN false; END IF;

 -- A pause must also block accepting an already-signed, in-flight upload.
 -- Lock the settings row so finalization and the founder's pause serialize.
 PERFORM 1 FROM public.ctg_photo_launch_settings
 WHERE id=1 AND paused=false FOR SHARE;
 IF NOT FOUND THEN RETURN false; END IF;

 SELECT * INTO r FROM public.ctg_photo_upload_reservations
 WHERE photo_id=p_photo_id AND session_digest=p_session_digest
  AND state='reserved' AND expires_at>now() FOR UPDATE;
 IF NOT FOUND THEN RETURN false; END IF;
 IF r.declared_mime<>p_actual_mime OR r.declared_bytes<>p_actual_bytes THEN
   RETURN false;
 END IF;
 IF NOT EXISTS (
   SELECT 1 FROM public.ctg_photo_email_sessions s
   WHERE s.session_digest=p_session_digest AND s.email_digest=r.email_digest
    AND s.revoked_at IS NULL AND s.expires_at>now()
 ) THEN RETURN false; END IF;
 IF NOT EXISTS (
   SELECT 1 FROM storage.objects o JOIN storage.buckets b ON b.id=o.bucket_id
   WHERE o.bucket_id='ctg-fan-photo-quarantine'
     AND o.name=r.object_path AND b.public=false
 ) THEN RETURN false; END IF;
 SELECT * INTO v_terms FROM public.ctg_photo_license_versions
 WHERE version='ctg-photo-license-v3';
 IF NOT FOUND OR v_terms.text_sha256<>p_expected_license_hash
    OR encode(extensions.digest(v_terms.full_text,'sha256'),'hex')
        <>v_terms.text_sha256 THEN
   RETURN false;
 END IF;
 v_consent:=r.consent;
 IF v_consent->>'photoId'<>p_photo_id::text
  OR v_consent->>'permissionVersion'<>'ctg-photo-license-v3'
  OR v_consent->>'websiteEditorial'<>'true'
  OR v_consent->>'officialSocialMedia'<>'true'
  OR v_consent->>'consentAttested'<>'true'
  OR (v_consent->>'identifiableChildren')::boolean IS TRUE
    AND (v_consent->>'identifiablePeople')::boolean IS NOT TRUE
 THEN RETURN false; END IF;

 INSERT INTO public.ctg_photo_submissions
 (photo_id,submission_id,object_path,original_filename,reported_mime_type,
  reported_size_bytes,screening_state,screening_details)
 VALUES(p_photo_id,NULL,r.object_path,r.original_filename,r.declared_mime,
  r.declared_bytes,'awaiting_scan',
  jsonb_build_object('source','staged_private_direct_upload'));

 INSERT INTO public.ctg_photo_license_acceptances
 (photo_id,submission_id,license_version,license_text_snapshot,
  license_text_sha256,photo_sha256,photographer_name,photographer_credit,
  credit_preference,rights_declaration,written_authorization_confirmed,
  website_editorial,official_social_media,identifiable_people,
  identifiable_children,consent_attested,accepted_at)
 VALUES
 (p_photo_id,NULL,'ctg-photo-license-v3',v_terms.full_text,
  v_terms.text_sha256,p_original_sha256,
  v_consent->>'photographerName',v_consent->>'photographerCredit',
  v_consent->>'creditPreference',v_consent->>'rightsDeclaration',
  (v_consent->>'writtenAuthorizationConfirmed')::boolean,
  true,true,(v_consent->>'identifiablePeople')::boolean,
  (v_consent->>'identifiableChildren')::boolean,true,r.created_at);

 UPDATE public.ctg_photo_upload_reservations
 SET state='stored',stored_at=now(),received_sha256=p_original_sha256
 WHERE photo_id=p_photo_id AND state='reserved';
 IF NOT found THEN RAISE EXCEPTION 'Photo intake reservation changed'; END IF;
 RETURN true;
END;
$fn$;

REVOKE ALL ON FUNCTION public.ctg_photo_reserve_upload(
 uuid,uuid,text,text,text,integer,text,text,text,jsonb
) FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION public.ctg_photo_abort_upload(uuid,text)
 FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION public.ctg_photo_complete_upload(
 uuid,text,text,text,integer,text
) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.ctg_photo_reserve_upload(
 uuid,uuid,text,text,text,integer,text,text,text,jsonb
) TO service_role;
GRANT EXECUTE ON FUNCTION public.ctg_photo_abort_upload(uuid,text)
 TO service_role;
GRANT EXECUTE ON FUNCTION public.ctg_photo_complete_upload(
 uuid,text,text,text,integer,text
) TO service_role;
COMMIT;

-- Do not turn on CTG_PHOTO_UPLOADS_ENABLED before every outstanding security
-- and legal release gate is approved. Signed Supabase upload tokens last two
-- hours: emergency pause stops new tokens, not a token already issued.
-- The operational cleanup worker must delete abandoned objects safely.
