-- Celebrate The Game Issue #80 — citation-only release candidate 1 of 4
-- STAGED ONLY — DO NOT EXECUTE until founder explicitly authorizes source-only publication.
-- Check 31/31 exact unchanged rows, site source URL and labels again before running.
-- No source-only production publication was authorized by the 17-story release approval.
-- Research: wave-b-135-final-source-claim-audit.json
-- This update DOES NOT change article text, title, slug, official_url or media.
BEGIN;
SET LOCAL lock_timeout = '5s';
SET LOCAL statement_timeout = '30s';
DO $issue80_citation_1$
DECLARE
 changed_count integer;
BEGIN
 WITH proposed(id, school_id, slug, expected_hash, label, link) AS (
   VALUES
    (1, 48, 'ute-walk', 'aa98d2887b9098cd5a1bd99dc6ca1f9e', 'Utah Athletics — Ute Walk Returns to Game Day', 'https://utahutes.com/news/2025/9/5/ute-walk-returns-to-utah-football-gameday'),
    (2, 48, 'block-u', '97a94a60f987832e0efab4dea9beb1a0', 'University of Utah — Block U History', 'https://attheu.utah.edu/students/at-120-years-old-block-u-is-essential-part-of-university-history/'),
    (5, 48, 'holy-war-utah', '81c0280df82b6a732184abafad454a78', 'University of Utah — Utah–BYU Rival Right Tradition', 'https://attheu.utah.edu/events/utah-byu-kicks-off-rival-right-civility/'),
    (7, 37, 'y-mountain', '652e5576d1ee4157f0c2afcf9cbff46d', 'BYU Magazine — An Ode to the Y', 'https://magazine.byu.edu/article/an-ode-to-the-y/'),
    (10, 37, 'marriott-center', '2459bc2ddcf810760f8050686ed4cb21', 'Brigham Young University — Marriott Center', 'https://byucougars.com/venue-policies'),
    (11, 25, 'script-ohio', '1df7a97628b1c6f94f25c366ee68c248', 'Ohio State Marching Band — Traditions', 'https://tbdbitl.osu.edu/marching-band/traditions'),
    (12, 25, 'skull-session', '5d613c8c413c5f874187114decf7c84d', 'Ohio State News — Skull Session 2026', 'https://news.osu.edu/ohio-states-skull-session-livestream-returns-for-2026/'),
    (13, 25, 'the-game-ohio-state', '08b53d74d6f8faaee73a1c18f93cad5b', 'Ohio State Athletics — Ohio State–Michigan Rivalry History', 'https://ohiostatebuckeyes.com/news/2025/11/25/football-ohio-state-michigan-renew-rivalry-on-saturday'),
    (14, 25, 'oval', '863cda1eae4251a0b2161f4e2802f4db', 'Ohio State University Libraries — The Oval', 'https://library.osu.edu/walking-tour/oval'),
    (15, 25, 'tbdbitl', 'f60856db9d764fbbee755a4c14f796a5', 'The Ohio State University — Marching Band', 'https://tbdbitl.osu.edu/marching-band'),
    (16, 20, 'michigan-tunnel-entrance', '9a81dc0738a9368ad9d049390318c62c', 'University of Michigan — Tunnel Entrance', 'https://mgoblue.com/sports/2025/1/18/letterwinners-m-club'),
    (17, 20, 'the-diag', 'e4c80f41d9341a0848d398fb303ee9d7', 'University of Michigan — Campus Tour: Diag', 'https://tour.umich.edu/text-based/tours/diag/'),
    (18, 20, 'the-game-michigan', '45cf07428fb285a2133127c21c91f413', 'University of Michigan — The Game', 'https://mgoblue.com/sports/2026/11/23/michigan-monday-game-12-at-ohio-state'),
    (19, 20, 'maize-rage', '44bf72c5eb2ec344586e3fd7e8ac86cb', 'University of Michigan — Maize Rage', 'https://mgoblue.com/sports/2017/6/16/facilities-crisler-information'),
    (20, 20, 'michigan-stadium', 'b8c93b956372a789f704a1ddc3264e05', 'University of Michigan — Michigan Stadium', 'https://mgoblue.com/sports/2017/6/16/facilities-michigan-stadium-html'),
    (22, 50, 'denny-chimes', 'f6dc7e2d1fc1a5177053ae1c2dd1fcfc', 'University of Alabama — Denny Chimes', 'https://dennychimes.ua.edu/about/'),
    (23, 50, 'iron-bowl', '40c78c5a012a1dfe27b42d71c9a32523', 'University of Alabama — Iron Bowl', 'https://parents.sl.ua.edu/posts/resources/2025/campus-lingo/'),
    (25, 50, 'bryant-denny-stadium', '341df5221406a798e60d93eba9e32998', 'University of Alabama — Bryant-Denny Stadium', 'https://rolltide.com/sports/2016/6/10/facilities-bryant-denny-html'),
    (26, 37, 'lavell-edwards-stadium', '9805c3398247c1090a11b1395879998a', 'Brigham Young University — LaVell Edwards Stadium', 'https://byucougars.com/lavell-edwards-stadium'),
    (27, 42, 'rock-chalk-chant', '24ac59af46185e845e2e908fa82e3368', 'Kansas Athletics — Traditions', 'https://kuathletics.com/sports/2024/4/11/traditions'),
    (28, 42, 'allen-fieldhouse', 'cf0ad2ed0525a27f6e40090d94198666', 'University of Kansas — Allen Fieldhouse', 'https://kuathletics.com/news/2024/10/18/general-a-complete-breakdown-of-allen-fieldhouse-upgrades'),
    (29, 42, 'kansas-memorial-stadium', '4127db1ebbc8a1da1834824359b15bd8', 'University of Kansas — David Booth Kansas Memorial Stadium', 'https://kuathletics.com/news/2026/1/22/kansas-football-announces-2026-season-tickets-on-sale'),
    (30, 42, 'phog-allen-statue', '709f7d5b8ab2bec59dad62dc9ad82900', 'University of Kansas — Phog Allen Statue', 'https://places.ku.edu/artwork/phog-allen'),
    (34, 38, 'nippert-stadium', 'cf45010ffeb5fa29e283a8491e07a0ac', 'University of Cincinnati — Nippert Stadium', 'https://gobearcats.com/facilities/nippert-stadium'),
    (35, 38, 'bearcat-mascot-tradition', '848588fd69b51fc5ca3801a1147a03bb', 'University of Cincinnati — Bearcat Mascot Tradition', 'https://www.uc.edu/blog/what-is-a-bearcat.html'),
    (36, 38, 'down-the-drive', '8a79134f45b67f0f3e7cce84cbf692de', 'University of Cincinnati — Down the Drive', 'https://magazine.uc.edu/issues/0915/down-the-drive.html'),
    (37, 38, 'fifth-third-arena', 'a10aeebc1e868e4bac10c710dbdab00b', 'University of Cincinnati — Fifth Third Arena', 'https://gobearcats.com/facilities/fifth-third-arena'),
    (38, 38, 'victory-bell', '5f343a1876915c7287c15a2642d50a05', 'University of Cincinnati — Victory Bell', 'https://gobearcats.com/news/2026/09/19/cincinnati-overcomes-21-point-deficit-claims-battle-for-the-victory-bell-with-35-31-win'),
    (39, 38, 'cincinnati-campus-game-day-experience', '330cd290a8798052b6764ad24df3e994', 'University of Cincinnati — Cincinnati Campus Game Day Experience', 'https://gobearcats.com/facilities/nippert-stadium'),
    (47, 35, 'mountain-america-stadium', '5b3c4a2c7c62ffe55b030c9052c2743d', 'Arizona State University — Mountain America Stadium', 'https://sundevils.com/fans-community/game-day/gameday-guide'),
    (49, 35, 'sun-devil-walk', 'cccc83ae66991cdda03ca56fef6be81d', 'Arizona State University — Sun Devil Walk', 'https://sundevils.com/fans-community/game-day/gameday-guide')
 ),
 updated AS (
   UPDATE public.experiences e
   SET source_name=p.label, source_url=p.link, updated_at=clock_timestamp()
   FROM proposed p
   WHERE e.experience_id=p.id AND e.school_id=p.school_id
     AND e.experience_slug=p.slug AND e.active_flag IS TRUE
     AND e.source_url IS NULL AND e.source_name IS NULL AND e.official_url IS NULL
     AND md5(coalesce(e.experience_name,'') || chr(31)
       || coalesce(e.short_description,'') || chr(31)
       || coalesce(e.full_description,'') || chr(31)
       || coalesce(e.source_name,'') || chr(31)
       || coalesce(e.source_url,''))=p.expected_hash
   RETURNING e.experience_id
 )
 SELECT count(*) INTO changed_count FROM updated;
 IF changed_count <> 31 THEN
   RAISE EXCEPTION 'Issue80 citation batch 1 rolled back: expected 31, found %', changed_count;
 END IF;
END $issue80_citation_1$;
COMMIT;
SELECT experience_id,experience_name,experience_slug,source_name,source_url
FROM public.experiences WHERE experience_id IN (1,2,5,7,10,11,12,13,14,15,16,17,18,19,20,22,23,25,26,27,28,29,30,34,35,36,37,38,39,47,49) ORDER BY experience_id;
