-- Issue 80 Wave C: founder-approved 11 Experience editorial and citation updates.
BEGIN;
SET LOCAL lock_timeout='5s';
SET LOCAL statement_timeout='30s';
DO $issue80_wave_c$
DECLARE changed_count integer;
BEGIN
WITH proposed(id,school_id,slug,expected_hash,new_body,label,link) AS (
 VALUES
 (31,42,'booth-family-hall-of-athletics','9bb59c6b9fef7a2ff560635e49cb03ec','The Booth Family Hall of Athletics gives Jayhawk fans a close look at Kansas sports history beside Allen Fieldhouse. Exhibits celebrate athletes, coaches and memorable moments across KU programs. It is a rewarding stop for someone curious about the stories behind the crimson and blue—not just the latest score.

Plan your visit rather than assuming the museum will be open before a game. Kansas Athletics lists regular self-guided weekday hours, while Saturday admission is by advance-purchased tour and basketball game days have special access restrictions. Check the current museum schedule and tour requirements before traveling.','Kansas Athletics — Booth Family Hall of Athletics','https://kuathletics.com/sports/2024/4/11/the-booth-family-hall-of-athletics'),
 (48,35,'a-mountain','7a3919a31a162e9873b76ca78b80ab84','From the Tempe campus, the large letter A on Hayden Butte makes an unmistakable Sun Devil landmark. Generations of ASU students have connected this hilltop with campus life and school traditions, and the views of Tempe help explain why visitors remember it.

But the hill''s history reaches far beyond the university. ASU documents centuries-old Indigenous habitation and petroglyphs at the butte, which the Salt River Pima-Maricopa Indian Community regards as sacred and connected to its ancestors. Visitors should treat the preserve as a place of cultural significance, stay on designated routes and respect posted protections while appreciating the ASU traditions associated with the landmark.','Arizona State University Alumni — History of A Mountain','https://alumni.asu.edu/history-mountain'),
 (112,43,'kansas-state-bill-snyder-family-stadium','1ba386bab2bdc9f3c7f6bbd0cee52616','Bill Snyder Family Stadium is a gathering place for Kansas State football and generations of Wildcat fans. On game days, purple fills the stands in Manhattan, and the university marching band, known as the Pride of Wildcat Land, helps set the mood.

The stadium brings together the excitement of college football and the shared rituals that make returning to campus special. Whether it is a rivalry weekend or a first visit to Kansas State, fans can enjoy the music, the crowd and a welcoming introduction to Wildcat traditions. Specific game-day programming can vary, so visitors should consult current athletics information.','Kansas State University Bands — Stadium Performances','https://www.k-state.edu/band/events/festivals/'),
 (113,43,'kansas-state-wabash-cannonball','8e63411cac54d761b069a98c95087cfe','When the first notes of “The Wabash Cannonball” sound at a Kansas State game, Wildcat fans know what to do: stand, clap and sway together. It is one of the university''s most distinctive shared traditions, and the movements connect generations of K-Staters.

The song''s place in school life has an extraordinary origin. A fire devastated Nichols Hall in December 1968 and destroyed the music department''s sheet music; the band director had taken home a copy of “Wabash Cannonball,” allowing the band to play it at a basketball game on December 16. A song preserved almost by chance became an enduring symbol of resilience and community.','Kansas State University — Traditions and Wabash Cannonball','https://www.k-state.edu/about/who-we-are/traditions/'),
 (126,45,'tcu-frog-walk','48a57a4250e756913c8f612db41b4c5d','Before selected TCU home football games, Horned Frog fans gather to welcome players and coaches as they arrive at Amon G. Carter Stadium. The Frog Walk offers a close-up moment of encouragement before the team heads toward the locker room, with families, students and alumni sharing the excitement.

TCU has listed the walk on Stadium Drive and through Frog Alley for specific game weekends. Routes, timing and whether the event is scheduled can change, so visitors should consult the current TCU game-day schedule instead of assuming the same setup before every home game.','TCU — Family Weekend Frog Walk','https://familyweekend.tcu.edu/schedule-of-events/'),
 (131,46,'texas-tech-masked-rider-tradition','49f901363bb9b43059d152d1a5f7d910','A horse and rider entering the football field are an unmistakable sight at Texas Tech. The Masked Rider''s dramatic entrance is a beloved part of Red Raider home-football tradition, bringing together western imagery, school pride and the anticipation of kickoff.

Texas Tech traces the story to mysterious horseback appearances at home football games in the 1930s, while the iconic entrance gained wider fame at the 1954 Gator Bowl. The Masked Rider also represents the university beyond the stadium, but a horseback field entrance should not be promised at every athletic event. Fans can check current football game-day plans for appearance details.','Texas Tech Athletics — Masked Rider History','https://texastech.com/news/2023/9/15/football-gameday-what-to-know-for-tarleton-state-game'),
 (161,39,'colorado-ralphie-run','d45683846d4d37ad2424e6c9c7c10f25','Few college football sights are as memorable as Colorado''s live bison mascot crossing Folsom Field with her trained student handlers. The tradition dates to 1967 and has become a signature of Buffaloes football, bringing the crowd together before the action begins.

Ralphie is a living animal, not a guaranteed part of the entertainment schedule. Colorado Athletics explains that the program manager may cancel a run when Ralphie''s well-being, the handlers'' safety, weather or field conditions warrant it. The care of Ralphie comes first, and that commitment is part of what visitors should appreciate about the tradition.','Colorado Athletics — Ralphie Mascot and Run Policy','https://cubuffs.com/sports/2016/6/15/Ralphie'),
 (163,39,'colorado-pearl-street-stampede','59b93e9786f5f3d3fe989b674510dc77','On many Colorado football weekends, the celebration starts downtown rather than inside Folsom Field. The Pearl Street Stampede brings the Golden Buffalo Marching Band onto Boulder''s Pearl Street Mall, where supporters gather for music and a spirited welcome to game day.

The university''s event information confirms the band as the heart of the Stampede; spirit squad members and other guests can also participate, depending on the date. It is a university-supported tradition that connects campus and the wider Boulder community. Visitors should consult the current Colorado band and events calendars for each Stampede''s time, route and participants.','University of Colorado — Golden Buffalo Marching Band','https://www.colorado.edu/music/ensembles/bands/golden-buffalo-marching-band'),
 (174,49,'wvu-country-roads-sing-along','f08e00c06cd6d48d644677d583645854','After a West Virginia home football victory, fans have a tradition that can turn a stadium full of voices into one chorus: singing “Take Me Home, Country Roads.” Players and supporters join in a familiar song that feels bigger than any single game.

WVU Athletics documents the song''s place in football pregame shows since 1972 and its use after home football wins. Other Mountaineer events may have their own musical celebrations, but the best-documented shared ritual is the post-victory football sing-along. Even visitors who arrive as neutral fans can understand why it means so much to West Virginia.','West Virginia Athletics — Take Me Home Country Roads','https://wvusports.com/sports/2017/8/2/country-roads'),
 (194,57,'msu-dudy-noble-left-field-lounge','80474298c4445a724837541a5adb67ae','Dudy Noble Field is a landmark of Mississippi State baseball, and its Left Field Lounge is part of what makes a Bulldogs game feel unlike an ordinary afternoon at the ballpark. The outfield gathering areas, dedicated fans and weekend-long traditions have made this one of college baseball''s most recognizable settings.

Visitors can appreciate the atmosphere and see the distinctive outfield spaces from permitted public seating and walkways. But lounge and reserved outfield areas are not automatically open to every ticket holder: access, parking and servicing rules depend on the game and the permissions attached to a space. Check Mississippi State''s current ballpark and game-day guidance before planning to enter a lounge area.','Mississippi State — Baseball Game Day Guidance','https://www.transportation.msstate.edu/gameday/baseball'),
 (296,59,'oklahoma-sooner-schooner','9dbbf4309a4991615d7694be401ee526','The Sooner Schooner, a miniature covered wagon pulled by ponies, is one of Oklahoma football''s unmistakable traditions. Introduced in 1964, it has become a beloved part of the atmosphere at Owen Field and a symbol generations of Sooners recognize immediately.

The wagon recalls the 1889 Land Run, but that history deserves context. As the University of Oklahoma explains, the region''s story includes Native nations, forced removal, treaty losses and the opening of lands for non-Native settlement. Remembering that history does not diminish the fans'' affection for the Schooner; it gives visitors a fuller understanding of the complex history represented by the symbol.','University of Oklahoma — University History','https://www.ou.edu/about/history')
), updated AS (
 UPDATE public.experiences e
 SET full_description=p.new_body, source_name=p.label, source_url=p.link, updated_at=clock_timestamp()
 FROM proposed p
 WHERE e.experience_id=p.id AND e.school_id=p.school_id AND e.experience_slug=p.slug
 AND e.active_flag IS TRUE AND e.source_name IS NULL AND e.source_url IS NULL AND e.official_url IS NULL
 AND md5(coalesce(e.experience_name,'') || chr(31) || coalesce(e.short_description,'') || chr(31) || coalesce(e.full_description,'') || chr(31) || coalesce(e.source_name,'') || chr(31) || coalesce(e.source_url,''))=p.expected_hash
 RETURNING e.experience_id
)
SELECT count(*) INTO changed_count FROM updated;
IF changed_count<>11 THEN RAISE EXCEPTION 'Wave C rollback: expected 11 exact updates, got %',changed_count; END IF;
END $issue80_wave_c$;
COMMIT;
SELECT experience_id,experience_slug,source_name,source_url FROM public.experiences WHERE experience_id IN (31,48,112,113,126,131,161,163,174,194,296) ORDER BY experience_id;