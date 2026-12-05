-- Celebrate The Game Issue #80 — citation-only release candidate 3 of 4
-- STAGED ONLY — DO NOT EXECUTE until founder explicitly authorizes source-only publication.
-- Check 31/31 exact unchanged rows, site source URL and labels again before running.
-- No source-only production publication was authorized by the 17-story release approval.
-- Research: wave-b-135-final-source-claim-audit.json
-- This update DOES NOT change article text, title, slug, official_url or media.
BEGIN;
SET LOCAL lock_timeout = '5s';
SET LOCAL statement_timeout = '30s';
DO $issue80_citation_3$
DECLARE
 changed_count integer;
BEGIN
 WITH proposed(id, school_id, slug, expected_hash, label, link) AS (
   VALUES
    (165, 39, 'colorado-golden-buffalo-marching-band', '6cb4e277c7a46217b02fcc50a0d139dc', 'University of Colorado — Golden Buffalo Marching Band', 'https://www.colorado.edu/coloradan/2026/11/09/golden-buffalo-marching-band-soundtrack-folsom-field'),
    (166, 39, 'colorado-old-main-norlin-quad', 'aacc0f807e3d185b4698ad2b5b48771e', 'University of Colorado — Old Main & Norlin Quad', 'https://www.colorado.edu/today/2001/04/11/university-colorado-125th-anniversary-celebration-be-april-20-norlin-quad'),
    (167, 40, 'houston-tdecu-stadium-cougar-walk', '1b58ebdd218cf081cf6ae4f45c78b721', 'University of Houston — TDECU Stadium & Cougar Walk', 'https://uhcougars.com/sports/2018/6/12/TDECU-Stadium-FAQ-html'),
    (168, 40, 'houston-cougar-pride-tradition', '5d4de869b75b5e6b50d7dca76a0444e3', 'University of Houston — Cougar Pride Tradition', 'https://www.uh.edu/about/history/index.php'),
    (169, 40, 'houston-fertitta-center', 'd40828625cc0baa3114834b2335491f0', 'University of Houston — Fertitta Center', 'https://uhcougars.com/sports/2018/6/12/facilities-facilities-html'),
    (170, 40, 'houston-frontier-fiesta', 'a89c79fb66d1c786761d7d1357f98fdc', 'University of Houston — Frontier Fiesta', 'https://www.uh.edu/fiesta/'),
    (171, 40, 'houston-shasta-mascot-tradition', 'f00119e43b46e8e4fa29b183b9805fc8', 'University of Houston — Shasta Mascot Tradition', 'https://www.uh.edu/about/history/index.php'),
    (172, 40, 'houston-cougar-red-friday', '6b8fffa5850effb60128f7f4e6efa8e8', 'University of Houston — Cougar Red Friday', 'https://www.uh.edu/dsa/crf/index.php'),
    (173, 49, 'wvu-mountaineer-field-milan-puskar-stadium', 'ce64707a8de1ebb781eaf7573343719c', 'WVU Athletics — Milan Puskar Stadium', 'https://wvusports.com/facilities/milan-puskar-stadium/8'),
    (175, 49, 'wvu-mountaineer-mascot-tradition', 'f730b84e5996d0df75449c4d3e90596b', 'WVU — Mountaineer Mascot History', 'https://mountaineer.wvu.edu/history/'),
    (176, 49, 'wvu-mountaineer-mantrip', '5dab6a896eb541d285254241e102c53b', 'WVU Athletics — Stadium and Mountaineer Mantrip', 'https://wvusports.com/facilities/milan-puskar-stadium/8'),
    (178, 49, 'wvu-woodburn-circle', 'e3d195aaa261036e7c2bcd065fd31887', 'West Virginia University — Woodburn Circle', 'https://stories.wvu.edu/icon'),
    (179, 52, 'auburn-jordan-hare-stadium', '6bade05d2d0ad428eab8d54146438be4', 'Auburn University — Jordan-Hare Stadium', 'https://auburntigers.com/jordan-hare-stadium'),
    (180, 52, 'auburn-war-eagle-flight', '0cdcc771504d3af594776be2bda2bb36', 'Auburn University — War Eagle Flight', 'https://www.auburn.edu/wareagle/see-wareagle.php'),
    (181, 52, 'auburn-toomers-corner-rolling', '306f27f4559acaf6eb35d7be66a55513', 'Auburn University — Toomer''s Corner Rolling', 'https://auburn.edu/about/traditions/'),
    (182, 52, 'auburn-tiger-walk', 'e7aa7c85d2051d03c158c35cb42a3307', 'Auburn University — Tiger Walk', 'https://auburntigers.com/news/2026/09/09/auburn-athletics-introduces-football-gameday-enhancements-for-2026-season'),
    (183, 52, 'auburn-neville-arena', 'b4d5016371a929654880ae24e9faa257', 'Auburn University — Neville Arena', 'https://auburntigers.com/neville-arena-basketball'),
    (184, 52, 'auburn-samford-hall', '1e3617162e08cccb8a9597213155cdd4', 'Auburn University — Samford Hall', 'https://auburn.edu/administration/facilities/webapps/buildings/profile.php?bldg=aa_x0304'),
    (185, 56, 'lsu-tiger-stadium-death-valley', 'eec655fa57c7536d33bcc5a5da62a96a', 'Louisiana State University — Tiger Stadium (Death Valley)', 'https://lsusports.net/facilities/tiger-stadium'),
    (186, 56, 'lsu-mike-the-tiger-habitat', '00c84ecadba311cc99106295947ff177', 'Louisiana State University — Mike the Tiger Habitat', 'https://www.lsu.edu/mikethetiger/hours.php'),
    (188, 56, 'lsu-victory-hill', '01ea3d666ee2b09a820e96c7ac65ab23', 'Louisiana State University — Victory Hill', 'https://lsusports.net/news/2026/09/11/football-returns-to-death-valley-for-matchup-with-louisiana-tech'),
    (189, 56, 'lsu-golden-band-from-tigerland', '709c013f6580bcdc474399f47f13c8f1', 'Louisiana State University — Golden Band from Tigerland', 'https://www.lsu.edu/cmda/bands/athletic/index.php'),
    (190, 56, 'lsu-memorial-tower-parade-ground', 'c51db5f2fb21b327ba9251440c61cbbc', 'LSU — Memorial Tower History', 'https://www.fss.lsu.edu/blog/culture/memorial-tower.php'),
    (192, 57, 'msu-the-junction', '1b22b71866f9d5fd49fc6a4e32b04038', 'Mississippi State University — The Junction', 'https://www.msstate.edu/about/traditions/junction'),
    (193, 57, 'msu-davis-wade-stadium', 'f54f98466a260bbb74171b8682b17a87', 'Mississippi State University — Davis Wade Stadium', 'https://hailstate.com/news/2026/9/1/football-whats-new-at-davis-wade-stadium-in-2026-plus-key-dates-to-know'),
    (195, 57, 'msu-cowbell-yell', '15517d78180c508c05cc2fb771bd49f5', 'Mississippi State Student Association — Cowbell Yell', 'https://www.sa.msstate.edu/cowbell-yell'),
    (196, 57, 'msu-drill-field', '92b1dd5febbb4129083ab85d7b36d812', 'Mississippi State University — Drill Field', 'https://www.admissions.msstate.edu/student-experience/traditions'),
    (197, 64, 'texas-am-midnight-yell-practice', '08b29dc572293070c271bf8766800fb6', 'Texas A&M University — Midnight Yell Practice', 'https://12thman.com/news/2023/08/29/2023-football-gameday-information-know-before-you-go'),
    (198, 64, 'texas-am-kyle-field', '19711c03327098099b619447545a92d8', 'Texas A&M University — Kyle Field', 'https://12thman.com/facilities/kyle-field'),
    (200, 64, 'texas-am-aggie-band-march-in', '40ba6b7f43b76fa03374baa23401dadf', 'Texas A&M University — Aggie Band March-In', 'https://corps.tamu.edu/fightin-texas-aggie-band/'),
    (202, 64, 'texas-am-aggie-ring-tradition', 'dc15d5ce30bebc04a42af30500e5330c', 'Texas A&M University — Aggie Ring Tradition', 'https://www.aggienetwork.com/ring/')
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
   RAISE EXCEPTION 'Issue80 citation batch 3 rolled back: expected 31, found %', changed_count;
 END IF;
END $issue80_citation_3$;
COMMIT;
SELECT experience_id,experience_name,experience_slug,source_name,source_url
FROM public.experiences WHERE experience_id IN (165,166,167,168,169,170,171,172,173,175,176,178,179,180,181,182,183,184,185,186,188,189,190,192,193,195,196,197,198,200,202) ORDER BY experience_id;
