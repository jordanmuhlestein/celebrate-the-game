-- Celebrate The Game Issue #80 — citation-only release candidate 2 of 4
-- STAGED ONLY — DO NOT EXECUTE until founder explicitly authorizes source-only publication.
-- Check 31/31 exact unchanged rows, site source URL and labels again before running.
-- No source-only production publication was authorized by the 17-story release approval.
-- Research: wave-b-135-final-source-claim-audit.json
-- This update DOES NOT change article text, title, slug, official_url or media.
BEGIN;
SET LOCAL lock_timeout = '5s';
SET LOCAL statement_timeout = '30s';
DO $issue80_citation_2$
DECLARE
 changed_count integer;
BEGIN
 WITH proposed(id, school_id, slug, expected_hash, label, link) AS (
   VALUES
    (50, 35, 'inferno-student-section', 'bfdb036ffb2ececc3134cabe184b70fc', 'Arizona State University — Inferno Student Section', 'https://sundevils.com/spirit/traditions'),
    (51, 35, 'territorial-cup-rivalry', 'd6501d3744d3ee9f8640d61f244b8d2f', 'Arizona State University — Territorial Cup Rivalry', 'https://sundevils.com/spirit/traditions/territorial-cup'),
    (52, 35, 'forks-up-tradition', '418fa5601f790dab1be1a7ea814fb4e8', 'Arizona State University — Forks Up Tradition', 'https://alumni.asu.edu/traditions'),
    (116, 43, 'kansas-state-bramlage-coliseum', '5f5d9f0d607e952fd7fe6372e5423f75', 'Kansas State University — Bramlage Coliseum', 'https://www.kstatesports.com/sports/2015/6/19/_131476205118409978?id=211'),
    (118, 44, 'oklahoma-state-boone-pickens-stadium', 'f55ac8ad93b2be7336dbc3711d41a7f6', 'Oklahoma State University — Boone Pickens Stadium', 'https://okstate.com/sports/2015/6/18/GEN_0618155302'),
    (119, 44, 'oklahoma-state-sea-of-orange', '77d2e3ae4adc19f4e34b8603e3cdb881', 'Oklahoma State University — Sea of Orange', 'https://okstate.com/news/2021/11/10/football-fans-encouraged-to-wear-black-clothing-for-blackoutbps'),
    (120, 44, 'oklahoma-state-homecoming-harvest-carnival', '40650bb86737482734137be39cab05bf', 'Oklahoma State University — Homecoming and Harvest Carnival', 'https://okstate.com/news/2026/10/20/cowboy-football-oklahoma-state-hosts-colorado-for-105th-homecoming-game'),
    (121, 44, 'oklahoma-state-the-walk', '100cccc3e9235696a8d0337f15c9f73d', 'Oklahoma State University — The Walk', 'https://okstate.com/news/2026/9/9/general-know-before-you-go-oklahoma-state-football-vs-oregon'),
    (122, 44, 'oklahoma-state-gallagher-iba-arena', '12e8d0a6597b9f983143148d1ba233d2', 'Oklahoma State University — Gallagher-Iba Arena', 'https://okstate.com/sports/2015/3/17/GEN_2014010157'),
    (123, 44, 'oklahoma-state-paddle-people-tradition', '83a5a79d395dea601c3f8bf7afbec3ec', 'Oklahoma State Student Government — Paddle People', 'https://campuslife.okstate.edu/student-government-association/rowdy-paddlepeople-outlaws'),
    (124, 45, 'tcu-amon-g-carter-stadium', '41048571254faa19f5fe54e7b20e4081', 'Texas Christian University — Amon G. Carter Stadium', 'https://gofrogs.com/sports/2018/7/13/facilities-tcu-facilities-football-html'),
    (125, 45, 'tcu-riff-ram-chant', '2a954914ac3eb090d0e96bf7e6c69058', 'Texas Christian University — Riff Ram Chant', 'https://magazine.tcu.edu/fall-2012/cheers-through-the-years/'),
    (127, 45, 'tcu-frog-horn-tradition', '1134968f0fba2ecaa7ab05406278f893', 'Texas Christian University — Frog Horn Tradition', 'https://tcu.edu/about/traditions.php'),
    (128, 45, 'tcu-frog-fountain', '4e0f7dc239d7b853677be145572d6a06', 'Texas Christian University — Frog Fountain', 'https://tcu.edu/about/campus-landmarks.php'),
    (129, 45, 'tcu-schollmaier-arena', '9e2322ee5ba4802dc76a4f53a910bee0', 'Texas Christian University — Schollmaier Arena', 'https://gofrogs.com/sports/2018/7/13/facilities-tcu-facilities-basketball-html'),
    (132, 46, 'texas-tech-carol-of-lights', '80c17b78e6d26c400c5432a2532a12c9', 'Texas Tech University — Carol of Lights', 'https://www.ttu.edu/campus-events/carol-of-lights/'),
    (133, 46, 'texas-tech-raider-walk', 'd8a78aa0560eca6e772ce0084c63e861', 'Texas Tech University — Raider Walk', 'https://texastech.com/news/2025/11/6/football-texas-tech-fan-information-for-college-gameday-byu'),
    (134, 46, 'texas-tech-goin-band-from-raiderland', '05d15908cb28bce27cef867828b49569', 'Texas Tech University — Goin'' Band from Raiderland', 'https://texastech.com/news/1999/10/20/Goin_Band_From_Raiderland_Entertaining_Football_Fans_For_74_Years'),
    (135, 46, 'texas-tech-united-supermarkets-arena', 'b536672c6f6c996274ba06976cd7a48d', 'Texas Tech University — United Supermarkets Arena', 'https://texastech.com/facilities/detail/4'),
    (137, 34, 'arizona-bear-down-legacy', 'ecb7b192c36df12505e14476ea03fdc4', 'University of Arizona — Bear Down Motto & Button Salmon Legacy', 'https://arizonawildcats.com/sports/2013/4/18/208236191'),
    (139, 34, 'arizona-territorial-cup-rivalry', '1b8017ddef2ea98fb37d0c10b6a2cc9d', 'University of Arizona — Territorial Cup Rivalry', 'https://arizonawildcats.com/news/2026/11/23/football-no-16-arizona-to-host-arizona-state-for-100th-territorial-cup'),
    (140, 34, 'arizona-old-main', '62838c22d0743f6363ff095b68a2127e', 'University of Arizona — Old Main', 'https://www.arizona.edu/campus-life/visit'),
    (141, 34, 'arizona-wilbur-wilma-tradition', '7827efa2ac75ec80c79b3b0cd450858f', 'University of Arizona — Wilbur and Wilma Wildcat Tradition', 'https://www.arizona.edu/campus-life/spirit-traditions'),
    (154, 47, 'ucf-bounce-house', 'fa70b4d40e4db97d86593ee6dd29ef0a', 'University of Central Florida — Bounce House', 'https://www.ucf.edu/news/a-tribute-to-20-years-of-the-bounce-house/'),
    (155, 47, 'ucf-spirit-splash', '953a831946df4fc52522b814becf54d9', 'University of Central Florida — Spirit Splash', 'https://osi.ucf.edu/programming-agencies/homecoming/homecoming-events-2025/'),
    (156, 47, 'ucf-knight-walk-march-to-victory', '8e75de33a0a4e39c0edeb7606934cb39', 'University of Central Florida — Knight Walk & March to Victory', 'https://ucfknights.com/pregame-key-events-and-points-of-interest'),
    (157, 47, 'ucf-charge-on-tradition', '82f4f56548459a3a5780620df3628d67', 'University of Central Florida — Charge On Tradition', 'https://www.ucf.edu/pegasus/behind-charge-on-commercial/'),
    (158, 47, 'ucf-pegasus-palooza-knighting', 'd1a00c8089426d2d25225ebeda9b5e0b', 'University of Central Florida — Pegasus Palooza & The Knighting', 'https://palooza.sswb.ucf.edu/fall-palooza-26/'),
    (159, 47, 'ucf-addition-financial-arena', '4b01cbcf8a2a94ec391b7947c61310b5', 'University of Central Florida — Addition Financial Arena', 'https://ucfknights.com/facilities/addition-financial-arena'),
    (162, 39, 'colorado-folsom-field', '4235b5218f06236e751a43e639c0614f', 'University of Colorado — Folsom Field', 'https://cubuffs.com/facilities/folsom-field/1'),
    (164, 39, 'colorado-ralphies-road', '990babe0c80866e90c2b5076733558fd', 'University of Colorado — Ralphie''s Road Pregame Festival', 'https://cubuffs.com/news/2026/8/13/RalphiesRoad')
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
   RAISE EXCEPTION 'Issue80 citation batch 2 rolled back: expected 31, found %', changed_count;
 END IF;
END $issue80_citation_2$;
COMMIT;
SELECT experience_id,experience_name,experience_slug,source_name,source_url
FROM public.experiences WHERE experience_id IN (50,51,52,116,118,119,120,121,122,123,124,125,127,128,129,132,133,134,135,137,139,140,141,154,155,156,157,158,159,162,164) ORDER BY experience_id;
