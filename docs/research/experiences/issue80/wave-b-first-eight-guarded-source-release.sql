-- ISSUE #80: FIRST 8 SOURCE-ONLY CITATIONS
-- Prepared Dec. 5, 2026. STAGED ONLY; DO NOT RUN without separate founder release authorization.
-- Institution pages were reopened and key claims compared with live Experience copy.
-- This makes NO edits to description, slug, photos, source provenance models or official_url.
BEGIN;
SET LOCAL lock_timeout='5s';
SET LOCAL statement_timeout='30s';
DO $ctg_source8$
DECLARE changed integer;
BEGIN
  WITH proposed(id, school_id, slug, old_title, old_hash, new_source_name, new_source_url) AS
  (VALUES
    (2, 48, 'block-u', 'Block U', '97a94a60f987832e0efab4dea9beb1a0', 'University of Utah — Block U History', 'https://attheu.utah.edu/students/at-120-years-old-block-u-is-essential-part-of-university-history/'),
    (7, 37, 'y-mountain', 'Y Mountain', '652e5576d1ee4157f0c2afcf9cbff46d', 'BYU Magazine — An Ode to the Y', 'https://magazine.byu.edu/article/an-ode-to-the-y/'),
    (11, 25, 'script-ohio', 'Script Ohio', '1df7a97628b1c6f94f25c366ee68c248', 'Ohio State Marching Band — Traditions', 'https://tbdbitl.osu.edu/marching-band/traditions'),
    (14, 25, 'oval', 'The Oval', '863cda1eae4251a0b2161f4e2802f4db', 'Ohio State University Libraries — The Oval', 'https://library.osu.edu/walking-tour/oval'),
    (17, 20, 'the-diag', 'The Diag', 'e4c80f41d9341a0848d398fb303ee9d7', 'University of Michigan — Campus Tour: Diag', 'https://tour.umich.edu/text-based/tours/diag/'),
    (22, 50, 'denny-chimes', 'Denny Chimes', 'f6dc7e2d1fc1a5177053ae1c2dd1fcfc', 'University of Alabama — Denny Chimes', 'https://dennychimes.ua.edu/about/'),
    (27, 42, 'rock-chalk-chant', 'Rock Chalk Chant', '24ac59af46185e845e2e908fa82e3368', 'Kansas Athletics — Traditions', 'https://kuathletics.com/sports/2024/4/11/traditions'),
    (30, 42, 'phog-allen-statue', 'Phog Allen Statue', '709f7d5b8ab2bec59dad62dc9ad82900', 'University of Kansas — Phog Allen Statue', 'https://places.ku.edu/artwork/phog-allen')
  ),
  changed_rows AS (
    UPDATE public.experiences e
       SET source_name=p.new_source_name, source_url=p.new_source_url, updated_at=clock_timestamp()
      FROM proposed p
     WHERE e.experience_id=p.id AND e.school_id=p.school_id AND e.experience_slug=p.slug
       AND e.experience_name=p.old_title AND e.active_flag IS TRUE
       AND e.source_name IS NULL AND e.source_url IS NULL AND e.official_url IS NULL
       AND md5(coalesce(e.experience_name,'') || chr(31) || coalesce(e.short_description,'')
        || chr(31) || coalesce(e.full_description,'') || chr(31) || coalesce(e.source_name,'')
        || chr(31) || coalesce(e.source_url,''))=p.old_hash
    RETURNING e.experience_id
  )
  SELECT count(*) INTO changed FROM changed_rows;
  IF changed <> 8 THEN RAISE EXCEPTION 'CTG Source8 mismatch: expected 8, changed %, rolled back', changed; END IF;
END $ctg_source8$;
COMMIT;
SELECT experience_id,experience_name,experience_slug,source_name,source_url
FROM public.experiences WHERE experience_id IN (2,7,11,14,17,22,27,30) ORDER BY experience_id;
