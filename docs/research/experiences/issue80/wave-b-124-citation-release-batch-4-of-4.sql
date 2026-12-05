-- Celebrate The Game Issue #80 — citation-only release candidate 4 of 4
-- STAGED ONLY — DO NOT EXECUTE until founder explicitly authorizes source-only publication.
-- Check 31/31 exact unchanged rows, site source URL and labels again before running.
-- No source-only production publication was authorized by the 17-story release approval.
-- Research: wave-b-135-final-source-claim-audit.json
-- This update DOES NOT change article text, title, slug, official_url or media.
BEGIN;
SET LOCAL lock_timeout = '5s';
SET LOCAL statement_timeout = '30s';
DO $issue80_citation_4$
DECLARE
 changed_count integer;
BEGIN
 WITH proposed(id, school_id, slug, expected_hash, label, link) AS (
   VALUES
    (215, 51, 'arkansas-calling-the-hogs', '2fe9d47d19aa2ec9b2aa3cd97fbcaf9c', 'University of Arkansas — Calling the Hogs', 'https://arkansasrazorbacks.com/traditions/'),
    (252, 53, 'florida-gator-walk', 'd6698031b9778fb346ae47057bc8e260', 'University of Florida — Gator Walk', 'https://floridagators.com/news/2026/4/8/football-orange-blue-game-presented-by-florida-victorious-what-you-need-to-know'),
    (266, 53, 'florida-orange-blue-chant', '49960acedc6797776d3cb5b660167368', 'University of Florida — Florida Traditions', 'https://floridagators.com/sports/2015/12/10/_traditions_'),
    (268, 53, 'florida-century-tower', '615a0229b5a676083fe5a175342a0878', 'University of Florida — Century Tower', 'https://arts.ufl.edu/programs-schools/school-of-music/programs-applying/keyboard/carillon-studio/'),
    (270, 53, 'florida-tailgating-culture', 'dc2660594eb00facc3836fd19742ed73', 'Florida Athletics — Campus Tailgating Policies', 'https://floridagators.com/sports/2023/9/14/uf-tailgating-policies'),
    (271, 54, 'georgia-sanford-stadium-between-the-hedges', '525295140c7c6d9d6a5004bac4c10651', 'University of Georgia — Sanford Stadium & Between the Hedges', 'https://georgiadogs.com/sports/2023/7/11/facility-SanfordStadium'),
    (272, 54, 'georgia-dawg-walk', '2476bb7cc0a6c0e413c73bea90fb08d9', 'University of Georgia — Dawg Walk', 'https://georgiadogs.com/sports/2019/7/17/dawg-walk'),
    (273, 54, 'georgia-uga-mascot-tradition', 'ca3a26371ac619c14f4525691a6e49ce', 'University of Georgia — Uga Mascot Tradition', 'https://georgiadogs.com/sports/2017/6/16/uga?id=60'),
    (274, 54, 'georgia-chapel-bell-celebrations', 'c8220669b05d292c9d3d390a88f25eee', 'University of Georgia — Chapel Bell Celebrations', 'https://digilab.libs.uga.edu/scl/exhibits/show/covered_with_glory/chapel_bell'),
    (275, 54, 'georgia-redcoat-marching-band', '364e40cde7096ac123a28d7100119556', 'University of Georgia — Georgia Redcoat Marching Band', 'https://bands.uga.edu/redcoats'),
    (276, 54, 'georgia-north-campus-arch', '6f445c623a1239e70ad1a3a46ed80e4b', 'University of Georgia — North Campus & The Arch', 'https://alumni.uga.edu/pillars-of-the-arch/'),
    (277, 55, 'kentucky-kroger-field', 'd99606d09133afd17abaa7c5e961c027', 'University of Kentucky — Kroger Field', 'https://ukathletics.com/facilities/kroger-field/'),
    (278, 55, 'kentucky-big-blue-madness', '57348c33327f33c3930950d52398165b', 'University of Kentucky — Big Blue Madness', 'https://ukathletics.com/news/2026/09/18/2026-big-blue-madness-tickets-sold-out/'),
    (279, 55, 'kentucky-rupp-arena-basketball', 'dbe543617b186c8a71f6cbe8b0821b81', 'University of Kentucky Athletics — Rupp Arena', 'https://ukathletics.com/facilities/rupp-arena/'),
    (281, 55, 'kentucky-wildcats-marching-band', '7a9184dfc0e9b37cfcb1946b0d407a27', 'University of Kentucky — Kentucky Wildcats Marching Band', 'https://finearts.uky.edu/ukbands/athletic'),
    (282, 55, 'kentucky-memorial-hall-historic-campus', '7c92de80209ac7e09d7e913c63a9ffdb', 'University of Kentucky — Memorial Hall & Historic Campus', 'https://libguides.uky.edu/AnnRiceOHanlon/MemorialHall'),
    (283, 60, 'olemiss-the-grove', 'a754b72dd7e73cdbb00ddd6561304470', 'University of Mississippi (Ole Miss) — The Grove', 'https://olemisssports.com/sports/2018/7/20/trads-the-grove-html'),
    (284, 60, 'olemiss-vaught-hemingway-stadium', '82ec3b7befb31f128ab7f54d3bf8ffcf', 'University of Mississippi (Ole Miss) — Vaught-Hemingway Stadium', 'https://olemisssports.com/news/2026/9/10/football-unveils-2026-gameday-enhancements-adjustments'),
    (285, 60, 'olemiss-walk-of-champions', 'bb098b71fee29fc560558397e66b71ff', 'University of Mississippi (Ole Miss) — Walk of Champions', 'https://olemisssports.com/sports/2018/7/20/trads-the-grove-html'),
    (287, 60, 'olemiss-pride-of-the-south-band', '540509770b693f45b7747cbed3c0e1a9', 'University of Mississippi (Ole Miss) — Pride of the South Marching Band', 'https://olemiss.edu/music/ensembles/band/pride-of-the-south/'),
    (289, 58, 'missouri-faurot-field-rock-m', 'c9256b1e930ed97afb0fcdd709be3f2f', 'University of Missouri — Faurot Field at Memorial Stadium & The Rock M', 'https://mutigers.com/memorial-stadiumfaurot-field'),
    (290, 58, 'missouri-tiger-walk', 'd37cff49494826042187dd38dbad32c0', 'University of Missouri — Tiger Walk', 'https://mutigers.com/news/2026/08/31/mizzou-athletics-announces-fan-experience-enhancements-operations-updates-for-football-game-days'),
    (291, 58, 'missouri-homecoming-tradition', '5572e4d36f9038ea04a8f406d43e1ff5', 'University of Missouri — Homecoming Tradition', 'https://mizzouweekly.missouri.edu/archive/2011/33-4/homecoming-turns-100-was-mizzous-the-first-/index.php.html'),
    (292, 58, 'missouri-marching-band', 'ce1c99e93b504f0edd4d3888156739c2', 'University of Missouri — Mizzou Marching Band', 'https://music.missouri.edu/ensemble/marching-mizzou'),
    (293, 58, 'missouri-jesse-hall-columns', '314dc830bafea98a40e83f38871710cc', 'University of Missouri — Jesse Hall & The Columns', 'https://showme.missouri.edu/2022/a-century-as-jesse-hall/'),
    (294, 58, 'missouri-mizzou-arena', '2b07e5cbf0894c7c4a37320beb4b9275', 'University of Missouri — Mizzou Arena', 'https://mutigers.com/news/2026/10/29/athletics-announces-basketball-experience-operations-updates-for-mizzou-arena'),
    (295, 59, 'oklahoma-gaylord-family-oklahoma-memorial-stadium', 'df8707fb626650c5eeab62fbf284de08', 'University of Oklahoma — Gaylord Family–Oklahoma Memorial Stadium', 'https://soonersports.com/facilities/gaylord-family-oklahoma-memorial-stadium/21'),
    (297, 59, 'oklahoma-walk-of-champions', '58ef140b21acc748d8212f544f31018b', 'University of Oklahoma — The Walk of Champions', 'https://soonersports.com/news/2025/11/28/football-game-primer-ou-vs-lsu'),
    (298, 59, 'oklahoma-pride-of-oklahoma-band', '780e4add737cd180a4bbbde713bcc699', 'University of Oklahoma — The Pride of Oklahoma Marching Band', 'https://www.ou.edu/finearts/music/bands/pride'),
    (299, 59, 'oklahoma-owen-field-pregame-traditions', '3a94a6d4c5b2e4f4ff6e2dcb5e53fd91', 'University of Oklahoma — Owen Field Pregame Traditions', 'https://soonersports.com/sports/2023/10/24/sooner-traditions'),
    (300, 59, 'oklahoma-bizzell-library-south-oval', 'f1d060fafafca5e380988fd6c5bd958d', 'University of Oklahoma — Bizzell Memorial Library & South Oval', 'https://libraries.ou.edu/visit-study/locations/bizzell-memorial-library')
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
   RAISE EXCEPTION 'Issue80 citation batch 4 rolled back: expected 31, found %', changed_count;
 END IF;
END $issue80_citation_4$;
COMMIT;
SELECT experience_id,experience_name,experience_slug,source_name,source_url
FROM public.experiences WHERE experience_id IN (215,252,266,268,270,271,272,273,274,275,276,277,278,279,281,282,283,284,285,287,289,290,291,292,293,294,295,297,298,299,300) ORDER BY experience_id;
