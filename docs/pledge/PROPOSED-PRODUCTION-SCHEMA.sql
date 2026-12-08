-- REVIEW-ONLY PROPOSAL. NOT AN AUTHORIZED MIGRATION.
-- December 7, 2026; production ref: uvyojkqnuaxxellhomsp.
-- Intentional transaction-aborting guard: DO NOT APPLY to any database.
-- Before any authorized release, recreate this as a CLI-generated migration,
-- have it independently reviewed, and test it in disposable staging first.
-- Remove the guard only in the separately approved migration review.
BEGIN;
DO $blocked$
BEGIN
  RAISE EXCEPTION
    'REVIEW ONLY: production pledge schema has NOT been approved for execution';
END
$blocked$;

-- Private data schema: never add to exposed PostgREST schemas.
CREATE SCHEMA ctg_pledge;
REVOKE ALL ON SCHEMA ctg_pledge FROM PUBLIC, anon, authenticated;

CREATE TABLE ctg_pledge.affirmations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  version text NOT NULL DEFAULT '2026-12-07'
    CONSTRAINT pledge_version_current CHECK (version = '2026-12-07'),
  receipt_hash text NOT NULL UNIQUE
    CONSTRAINT pledge_receipt_hex CHECK (receipt_hash ~ '^[a-f0-9]{64}$')
);

CREATE TABLE ctg_pledge.favorite_schools (
  receipt_hash text NOT NULL REFERENCES ctg_pledge.affirmations(receipt_hash)
    ON DELETE CASCADE,
  school_slug text NOT NULL
    CONSTRAINT pledge_canonical_school_slug
    CHECK (school_slug ~ '^[a-z0-9][-a-z0-9()]{0,127}$'),
  PRIMARY KEY (receipt_hash, school_slug)
);

-- Private signer names are OPTIONAL; no email, public roster, or profile.
-- Delete any stored name by replacing it with an empty string via the RPC.
CREATE TABLE ctg_pledge.signer_names (
  receipt_hash text PRIMARY KEY REFERENCES ctg_pledge.affirmations(receipt_hash)
    ON DELETE CASCADE,
  display_name text NOT NULL
    CONSTRAINT pledge_name_length CHECK (
      char_length(display_name) BETWEEN 1 AND 80 AND octet_length(display_name) <= 256
    ),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE ctg_pledge.rate_windows (
  rate_hash text NOT NULL
    CONSTRAINT pledge_rate_hash_hex CHECK (rate_hash ~ '^[a-f0-9]{64}$'),
  window_start timestamptz NOT NULL,
  attempts integer NOT NULL DEFAULT 0
    CONSTRAINT pledge_attempts_nonnegative CHECK (attempts >= 0),
  PRIMARY KEY (rate_hash, window_start)
);

CREATE INDEX pledge_rate_windows_expiry_idx
  ON ctg_pledge.rate_windows(window_start);

ALTER TABLE ctg_pledge.affirmations ENABLE ROW LEVEL SECURITY;
ALTER TABLE ctg_pledge.favorite_schools ENABLE ROW LEVEL SECURITY;
ALTER TABLE ctg_pledge.rate_windows ENABLE ROW LEVEL SECURITY;
ALTER TABLE ctg_pledge.signer_names ENABLE ROW LEVEL SECURITY;

-- No browser-accessible policies. Server-only privileged functions are
-- narrowly granted; future migrations must retain these protections.
REVOKE ALL ON ALL TABLES IN SCHEMA ctg_pledge FROM PUBLIC, anon, authenticated;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA ctg_pledge FROM PUBLIC, anon, authenticated;

-- The aggregate count is not permission to expose individual pledge data.
CREATE FUNCTION public.ctg_pledge_count_prod()
RETURNS bigint
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $body$
  SELECT count(*) FROM ctg_pledge.affirmations;
$body$;

CREATE FUNCTION public.ctg_pledge_record_prod(
  p_receipt_hash text, p_rate_hash text
)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $body$
DECLARE
  v_inserted uuid;
  v_attempts integer;
  v_total bigint;
  v_window timestamptz;
BEGIN
  IF p_receipt_hash IS NULL OR p_rate_hash IS NULL
    OR p_receipt_hash !~ '^[a-f0-9]{64}$'
    OR p_rate_hash !~ '^[a-f0-9]{64}$' THEN
    RAISE EXCEPTION 'Invalid pledge input';
  END IF;

  -- Opportunistic privacy cleanup; review scheduled cleanup before launch.
  DELETE FROM ctg_pledge.rate_windows
  WHERE window_start < now() - interval '48 hours';

  IF EXISTS (
    SELECT 1 FROM ctg_pledge.affirmations WHERE receipt_hash = p_receipt_hash
  ) THEN
    SELECT count(*) INTO v_total FROM ctg_pledge.affirmations;
    RETURN jsonb_build_object('status', 'already_recorded', 'count', v_total);
  END IF;

  v_window := date_trunc('hour', now());
  PERFORM pg_advisory_xact_lock(hashtext(p_rate_hash || v_window::text));
  INSERT INTO ctg_pledge.rate_windows(rate_hash, window_start, attempts)
    VALUES (p_rate_hash, v_window, 1)
    ON CONFLICT (rate_hash, window_start)
    DO UPDATE SET attempts = ctg_pledge.rate_windows.attempts + 1
    RETURNING attempts INTO v_attempts;
  IF v_attempts > 10 THEN
    RETURN jsonb_build_object('status', 'rate_limited');
  END IF;

  INSERT INTO ctg_pledge.affirmations(receipt_hash)
    VALUES (p_receipt_hash)
    ON CONFLICT (receipt_hash) DO NOTHING
    RETURNING id INTO v_inserted;

  SELECT count(*) INTO v_total FROM ctg_pledge.affirmations;
  RETURN jsonb_build_object(
    'status', CASE WHEN v_inserted IS NULL
      THEN 'already_recorded' ELSE 'recorded' END,
    'count', v_total
  );
END;
$body$;

CREATE FUNCTION public.ctg_pledge_set_teams_prod(
  p_receipt_hash text, p_slugs text[]
)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $body$
DECLARE
  v_requested integer;
  v_live_matches integer;
BEGIN
  IF p_receipt_hash IS NULL
    OR p_receipt_hash !~ '^[a-f0-9]{64}$'
    OR p_slugs IS NULL
    OR cardinality(p_slugs) > 12 THEN
    RAISE EXCEPTION 'Invalid team selection';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM ctg_pledge.affirmations
    WHERE receipt_hash = p_receipt_hash
  ) THEN
    RAISE EXCEPTION 'No such pledge';
  END IF;
  IF EXISTS (
    SELECT 1 FROM unnest(p_slugs) AS s(slug)
    WHERE slug IS NULL OR slug !~ '^[a-z0-9][-a-z0-9()]{0,127}$'
  ) THEN
    RAISE EXCEPTION 'Invalid team slug';
  END IF;

  SELECT count(*) INTO v_requested
  FROM (SELECT DISTINCT slug FROM unnest(p_slugs) AS s(slug)) AS unique_slugs;

  -- Validate against *live* production public.schools within the same
  -- transaction, and lock matching school rows against edits/deletions
  -- during the favorites replacement. Reject duplicates/missing slugs.
  SELECT count(*) INTO v_live_matches
  FROM (
    SELECT s."SchoolSlug"
    FROM public.schools AS s
    JOIN (SELECT DISTINCT slug FROM unnest(p_slugs) AS u(slug)) AS wanted
      ON s."SchoolSlug" = wanted.slug
    FOR SHARE OF s
  ) AS matching_schools;
  IF v_live_matches <> v_requested THEN
    RAISE EXCEPTION 'One or more schools are not in the current directory';
  END IF;

  -- Serialize simultaneous edits for a single receipt before replacing teams.
  PERFORM 1 FROM ctg_pledge.affirmations
    WHERE receipt_hash = p_receipt_hash FOR UPDATE;

  DELETE FROM ctg_pledge.favorite_schools
  WHERE receipt_hash = p_receipt_hash;
  INSERT INTO ctg_pledge.favorite_schools(receipt_hash, school_slug)
    SELECT p_receipt_hash, slug
    FROM (SELECT DISTINCT slug FROM unnest(p_slugs) AS u(slug)) AS unique_slugs;

  RETURN jsonb_build_object(
    'saved', true,
    'teams', (SELECT count(*) FROM ctg_pledge.favorite_schools
             WHERE receipt_hash = p_receipt_hash)
  );
END;
$body$;

-- A separate optional post-pledge action. This function never returns a name.
-- A record can be saved, replaced, or cleared only with the receipt cookie
-- HMAC known to the server. There is no direct browser read endpoint.
CREATE FUNCTION public.ctg_pledge_set_name_prod(
  p_receipt_hash text, p_display_name text
)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $body$
DECLARE
  v_name text;
BEGIN
  IF p_receipt_hash IS NULL OR p_receipt_hash !~ '^[a-f0-9]{64}
-- Revoke explicitly, then grant only to server-side service_role.
REVOKE ALL ON FUNCTION public.ctg_pledge_count_prod()
  FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.ctg_pledge_record_prod(text, text)
  FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.ctg_pledge_set_teams_prod(text, text[])
  FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.ctg_pledge_count_prod()
  TO service_role;
GRANT EXECUTE ON FUNCTION public.ctg_pledge_record_prod(text, text)
  TO service_role;
GRANT EXECUTE ON FUNCTION public.ctg_pledge_set_teams_prod(text, text[])
  TO service_role;
REVOKE ALL ON FUNCTION public.ctg_pledge_set_name_prod(text, text)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.ctg_pledge_set_name_prod(text, text)
  TO service_role;

-- IMPORTANT: no production cleanup-test RPC, no PUBLIC table grants,
-- no direct browser database writes, and no migration execution yet.
COMMIT;

    OR p_display_name IS NULL THEN
    RAISE EXCEPTION 'Invalid optional name';
  END IF;
  v_name := btrim(p_display_name);
  IF char_length(v_name) > 80 OR octet_length(v_name) > 256
    OR v_name ~ '[<>@]'
    OR v_name ~ '[[:cntrl:]]'
    OR v_name ~* '(https?://|www\\.)' THEN
    RAISE EXCEPTION 'Invalid optional name';
  END IF;
  -- Lock the parent to serialize name changes and prevent unknown receipts.
  PERFORM 1 FROM ctg_pledge.affirmations
    WHERE receipt_hash = p_receipt_hash FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Pledge receipt not found';
  END IF;
  IF v_name = '' THEN
    DELETE FROM ctg_pledge.signer_names WHERE receipt_hash = p_receipt_hash;
    RETURN jsonb_build_object('saved', true, 'has_name', false);
  END IF;
  INSERT INTO ctg_pledge.signer_names(receipt_hash, display_name)
  VALUES (p_receipt_hash, v_name)
  ON CONFLICT (receipt_hash) DO UPDATE
    SET display_name = EXCLUDED.display_name, updated_at = now();
  RETURN jsonb_build_object('saved', true, 'has_name', true);
END;
$body$;

-- PostgREST functions in public inherit EXECUTE from PUBLIC by default.
-- Revoke explicitly, then grant only to server-side service_role.
REVOKE ALL ON FUNCTION public.ctg_pledge_count_prod()
  FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.ctg_pledge_record_prod(text, text)
  FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.ctg_pledge_set_teams_prod(text, text[])
  FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.ctg_pledge_count_prod()
  TO service_role;
GRANT EXECUTE ON FUNCTION public.ctg_pledge_record_prod(text, text)
  TO service_role;
GRANT EXECUTE ON FUNCTION public.ctg_pledge_set_teams_prod(text, text[])
  TO service_role;

-- IMPORTANT: no production cleanup-test RPC, no PUBLIC table grants,
-- no direct browser database writes, and no migration execution yet.
COMMIT;
