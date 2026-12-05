-- ISSUE #80 — STAGED ONLY, DO NOT RUN UNTIL EXPLICIT PRODUCTION RELEASE AUTHORIZATION.
-- Date: 2026-12-05
-- Source manifest: docs/research/experiences/issue80/wave-a-17-staged-release-manifest.json
-- Founder approved editorial drafts; production publication remains a separate release decision.
-- Safeguards: one atomic transaction, exact 17-row count, id+slug+old title+old short+fingerprint match,
-- active rows only; no slug changes; no writes to official_url or photo assets.
-- After authorization, use the standard guarded production-run protocol with snapshot and audit.
BEGIN;
SET LOCAL lock_timeout = '5s';
SET LOCAL statement_timeout = '30s';

DO $ctg_release$
DECLARE
  changed_count INTEGER;
BEGIN
  WITH proposed (
    id, slug, old_title, old_short, old_fingerprint,
    new_title, new_short, new_body, new_source_name, new_source_url
  ) AS (
    VALUES
    (41, 'baylor-line', 'Baylor Line', 'Baylor students create one of the most distinctive entrances in college football.', '264793820252e94eb598df2597998810', 'Baylor Line', 'Baylor students create one of the most distinctive entrances in college football.', 'Before the football team takes the field at McLane Stadium, a river of gold gets there first. Baylor students in matching jerseys hurry across the turf, gather into a tunnel, and give the Bears a welcome that feels less like an introduction than a reunion. It is the Baylor Line, a tradition that tells first-year students they have a place in the story before they have even finished their first semester.

Look closely at those jerseys. Each one carries its wearer''s expected graduation year and a nickname. Together they turn a new class into something visible: hundreds of individuals, each bringing a different story to Waco, standing shoulder to shoulder for a few remarkable minutes. After the team passes through the tunnel, the students head to their special seating section and help provide the soundtrack for the game.

The Line began in 1970, but it did not originally look or operate exactly as it does today. It was created as a spirit organization for first-year men. In 1971, Baylor formed a parallel spirit organization for women, the Baylor Sideline; the Line expanded to welcome all first-year students in 1994. In 2017, women who had missed the opportunity to run the Line during those earlier decades were invited back for a special run. Baylor''s history is honest about this evolution, and the tradition is richer when we tell the whole story.

There is another Baylor Line, too: the words of the university''s school song, “That Good Old Baylor Line.” The song and the students'' gathering are related expressions of belonging, but they are not the same thing. One is heard across generations; the other lets a new generation literally run into the picture.

For a visiting family, the jerseys and tunnel make a memorable scene. For a first-year student, they can mean something more enduring. The first home game is not just a chance to watch Baylor football. It is a chance to feel that the university has made room for you. And there are few better ways to celebrate a game than welcoming someone into it.', 'Baylor University — The Baylor Line', 'https://studentgameday.web.baylor.edu/get-involved/baylor-line'),
    (42, 'mclane-stadium', 'McLane Stadium', 'A scenic riverside stadium that showcases Baylor football and Baylor traditions.', '5fb949c098c5ce2baec020723fe1dff9', 'McLane Stadium', 'A scenic riverside stadium that showcases Baylor football and Baylor traditions.', 'There are college football stadiums tucked into neighborhoods, stadiums perched on hills, and stadiums that seem to rise straight out of a university''s memories. Baylor''s McLane Stadium has its own kind of setting: a football home beside the Brazos River, with the city of Waco and the campus landscape sharing the view.

The stadium opened on Aug. 31, 2014, ushering in a new chapter for a program that had spent the previous 64 seasons at Floyd Casey Stadium. Baylor''s first game in the new building was against SMU. The Bears won, but the result is only a small part of what the day represented: generations of fans were learning the paths, sounds and gathering places of a new home.

Look for the grassy berm near the end of the field, the wide views across the stadium, and especially the Baylor Line. Before home football games, first-year students in gold jerseys run onto the field and form a tunnel for the team. The building may be new compared with many historic college stadiums, but it already carries a tradition that began decades before its first kickoff.

Part of the pleasure of visiting a stadium is noticing the small habits that regulars hardly think about anymore. Where do friends meet before entering? Which stretch of the concourse offers the best view? What sound lets you know the team is nearly ready? At McLane, the riverbank setting makes the trip to the game part of the memory, not simply the distance between the parking space and the seat.

Baylor''s official athletics pages contain the current seating, accessibility, entry and parking rules. Those details can change with construction and the season, so a visitor should check the university''s latest information before setting out. What does not change quite so quickly is the feeling of approaching a familiar place with people who love it.

A fine stadium is not just a place to count points. It is a gathering place where a school becomes a community for an afternoon, and where even someone wearing another team''s colors can learn why a particular patch of riverfront means so much to Baylor fans.', 'Baylor Athletics — McLane Stadium', 'https://baylorbears.com/facilities/mclane-stadium/30'),
    (43, 'judge-baylor-bear-habitat', 'Judge Baylor Bear Habitat', 'Home to Baylor''s live bear mascots and one of the most popular campus attractions.', '8c45ff9badead7cbd14e8f78299b732a', 'Bill and Eva Williams Bear Habitat', 'Explore Baylor''s live bear mascot tradition and its commitment to bear care, education and conservation.', 'A visitor exploring Baylor might reasonably expect to find a bear on a T-shirt, a flag or a football helmet. The surprise comes when the university''s mascot tradition turns into an encounter with actual American black bears. At the Bill and Eva Williams Bear Habitat, Baylor''s school spirit shares space with animal care, education and the sometimes unpredictable schedule of two very real residents.

Baylor''s living-bear tradition reaches back to 1917. The habitat is now home to Judge Indy and Judge Belle, two American black bears who joined the Baylor family in 2023. Their names carry the university''s affectionate “Judge” title, but the home itself is called the Bill and Eva Williams Bear Habitat. That distinction matters: it is a place dedicated to the bears and their welfare, not a building named “Judge Baylor.”

For students and families, the habitat offers a different pace from a stadium crowd. It invites curiosity: What does a black bear need to flourish? How do trained caregivers balance the university''s long-standing traditions with modern animal-care standards? How can a live mascot teach visitors to appreciate wildlife rather than simply cheer for a logo? Baylor describes stewardship, education and conservation as central commitments of the habitat.

The bears also have their own priorities, which do not always match a visitor''s itinerary. Baylor began a grounds-improvement project in 2026 and explained that Indy and Belle would spend some periods at an off-campus care center while work progressed. Weather, maintenance and the bears'' needs may affect whether they can be seen. Anyone hoping for a visit should check the habitat''s latest official updates, not assume that an advertised opening hour guarantees a bear appearance.

There is a generous lesson in that uncertainty. We can be enthusiastic about Baylor''s traditions while respecting the living creatures at the center of this one. A campus mascot can inspire a roar in the stadium. Two actual bears invite something quieter: patience, care and wonder.

Sometimes the best way to celebrate the bears is to give them the care and space they need. That''s a tradition worth cheering for, too.', 'Baylor University — Bear Habitat', 'https://bearhabitat.web.baylor.edu/'),
    (44, 'sic-em-bears', 'Sic ''Em Bears Tradition', 'A signature Baylor cheer that unites fans across all sports.', '1cc4b56cbfaa50ea5a9a45310190f014', 'Sic ''Em Bears Tradition', 'A signature Baylor cheer that unites fans across all sports.', 'Every school has a way of making a room feel like home in an instant. At Baylor, one of the quickest is a raised hand, fingers curled into a claw, and a cheerful “Sic ''em, Bears!” It is small enough to fit between two people meeting for the first time and big enough to connect a full arena.

The gesture has a history, and its beginnings were not quite the overnight success that its popularity today might suggest. Baylor''s yell leaders introduced both the Bear Claw hand signal and the “Sic ''em, Bears” yell in 1960. They hoped to give fans a distinctive way to show their school spirit. Students and faculty were not immediately united in their enthusiasm, and the two traditions were used only intermittently in their early years.

Then came a new period of Baylor football under head coach Grant Teaff, beginning in 1972. Baylor''s official history credits that era with helping the cheer and hand signal become familiar symbols of pride. By the middle of the 1970s they were firmly rooted in campus culture. Today the Bear Claw is not confined to the final minute of a close game or the noise of a football Saturday. It appears when students gather, when alumni find one another far from Waco, and when the school song reaches its familiar conclusion.

The pleasure of a simple gesture is that it asks very little of the person making it. You do not need a perfect singing voice, a large sign or any knowledge of the playbook. You simply raise a hand, make the claw, and join in. Children can learn it in seconds. Alumni may find that their hands remember it even when the names of old classes and professors take a moment to return.

Of course, a visiting fan is under no obligation to change allegiances. The fun is in understanding what the sign means to the people around you. It represents a community''s shared vocabulary, formed gradually and handed down one student at a time.

That is the charm of “Sic ''em, Bears.” It turns a few curled fingers and a few words into a welcome that travels well beyond Baylor''s campus.', 'Baylor University — Traditions', 'https://about.web.baylor.edu/traditions'),
    (45, 'foster-pavilion', 'Foster Pavilion', 'The modern home of Baylor basketball and one of the newest gathering places on campus.', 'd1d30bada19c67c268bf0d1e3042ab35', 'Foster Pavilion', 'The modern home of Baylor basketball and one of the newest gathering places on campus.', 'A new basketball building has a curious job. It must be ready for tipoff on opening night, yet somehow feel like the kind of place where families have already spent a lifetime cheering together. Baylor''s Paul and Alejandra Foster Pavilion began taking on that challenge in January 2024, when the Bears welcomed basketball into their new home along the Brazos River.

The men''s team opened the pavilion on Jan. 2, 2024, against Cornell. The next day, the women''s team played its first game in the building against TCU. Those were two distinct inaugural nights, each with its own crowd and memories, and together they marked the start of a shared new chapter for Baylor basketball. For decades the Ferrell Center had been the familiar basketball home. Moving into Foster Pavilion did not erase those earlier afternoons and evenings; it gave the memories somewhere new to grow.

The building, named for Paul and Alejandra Foster, seats about 7,500 for basketball. It was designed to bring the audience close to the action and to give a home-court crowd an unmistakable presence. But a building becomes a place through people, not architectural drawings. Students find their favorite section. Families learn which entrance works best. Fans discover that a familiar cheer sounds a little different under a new roof.

The pavilion''s riverfront setting also ties basketball to a wider Baylor landscape. A visitor can experience the campus, the city and the game as parts of one outing rather than separate destinations. When players emerge and the crowd rises, it is easy to see why a new arena can quickly become a treasured place.

A practical note for anyone planning a visit: tickets, entrances, permitted items and schedules can change. Baylor Athletics publishes current game-day instructions, and those should always take precedence over a timeless description like this one.

What is worth remembering is not just the opening date or the seating capacity. It is the beginning of a thousand small rituals: the walk to the seats, the familiar face across the aisle, the excited child asking whether the noise can get any louder. At a place like Foster Pavilion, the answer is often yes.', 'Baylor Athletics — Foster Pavilion', 'https://baylorbears.com/facilities/foster-pavilion/1358'),
    (46, 'baylor-homecoming', 'Baylor Homecoming', 'A long-standing Baylor celebration that brings generations together.', 'c131d83bee094ab783b726d6402da59f', 'Baylor Homecoming', 'A long-standing Baylor celebration that brings generations together.', 'Imagine receiving a postcard from your old university asking you to come back for a visit. That invitation would be pleasant in any year. In the fall of 1909, when Baylor professors asked graduates to return to campus, it helped begin a tradition that would connect generations of alumni through stories, music, reunions and football.

The organizers were wonderfully specific about their intentions. The invitation promised a chance to renew friendships and recover the Baylor spirit, and it reassured recipients that the gathering was not a fundraising appeal. Homecoming began on Nov. 24, 1909, with a band concert and reception. The celebration also featured reunions, a parade and a football game against Baylor''s then-neighboring rival TCU. Baylor won that game 6–3, but the enduring idea had less to do with the score than with the people who came home.

Was Baylor''s 1909 gathering the very first collegiate homecoming? Historians have debated how to define that claim. Baylor has strong evidence for an early, recognizable football-centered homecoming, and university historians have made a careful case for its priority. Other institutions held their own alumni events and early homecomings, however. The most accurate story celebrates what Baylor did in 1909 without pretending that every possible historical definition has been settled.

The tradition also did not proceed as one unbroken annual series from the start. Celebrations were held intermittently for decades before becoming the regular reunion that later generations recognize. That makes the continuity of the idea, rather than an uninterrupted calendar, the heart of the story.

Baylor Homecoming today has a way of making different eras share the same sidewalk. Students experiencing their first big fall weekend meet graduates who remember another stadium, another band arrangement, or a campus building that has since changed names. Parents bring children. Friends compare memories. Somewhere in the crowd, someone realizes that the best part of returning is discovering that there are still people who remember the same little things.

The beauty of Homecoming is that it gives a school a way to say two things at once: We remember you, and there is still room for you here. The game is part of the celebration. The reunion is what keeps bringing people back.', 'Baylor University — Homecoming History', 'https://homecoming.web.baylor.edu/welcome/history-homecoming'),
    (106, 'jack-trice-stadium', 'Jack Trice Stadium', 'One of the most unique venues in college football and the center of Cyclone game-day culture.', '58e3c92afe8ba91b8ac3317662c903ae', 'Jack Trice Stadium', 'One of the most unique venues in college football and the center of Cyclone game-day culture.', 'A stadium can tell you a great deal about a school before the first whistle. At Iowa State, the name above the football field is an invitation to ask a bigger question: Who was Jack Trice, and why did generations of Cyclones work to make sure his story would be remembered?

The stadium opened in 1975 under a different name, Cyclone Stadium. It would not be dedicated as Jack Trice Stadium until 1997, following years of advocacy from students and alumni. Trice was Iowa State''s first Black athlete. He died in 1923 after suffering injuries in a football game against Minnesota. His story belongs to the history of athletics, but also to the history of who had opportunities to participate and whose contributions were remembered.

That gives the name a weight beyond a typical commemorative sign. Fans approaching the stadium today pass through a setting shaped by students who insisted that Trice''s memory deserved a prominent place. The university has continued to honor him through educational programs, public artwork and commemorations, including events marking the hundredth anniversary of his death.

Of course, the stadium is also a place for the everyday joys of college football. On a home Saturday, cardinal and gold appear in every direction. Families arrive together, friends look for one another, and the sound of the crowd builds as kickoff approaches. Those gatherings matter because the stadium is not a museum sealed away from the present. It is a living place, where every season adds new memories to a much older story.

Visitors can learn more by seeking out Iowa State''s institutional accounts of Trice and the memorials near the stadium. Current parking, accessibility and gate arrangements belong to the university''s latest game-day guide; they can change from year to year.

A visit to Jack Trice Stadium offers all the ordinary pleasures of football: the anticipation, the cheers, the walk back to the car with a story to tell. It also offers something rarer. Every time fans say the stadium''s name, they help keep one young man''s life and legacy in the conversation.', 'Iowa State Athletics — Jack Trice Stadium History', 'https://cyclones.com/sports/2024/5/21/50-years-of-jack-trice-stadium'),
    (107, 'cyclone-tailgating', 'Cyclone Tailgating', 'Ames transforms into a sea of cardinal and gold hours before kickoff.', 'fd95d2d3e793b2f14ab19c10619080fa', 'Cyclone Tailgating', 'Ames transforms into a sea of cardinal and gold hours before kickoff.', 'In Ames, football Saturday begins well before the ball is kicked. Around Jack Trice Stadium, cardinal-and-gold flags appear above parked vehicles, friends unfold chairs and families find one another in the bustle. Iowa State tailgating has the appealing feel of a neighborhood meeting that happens to take place beside a football stadium.

The university''s own game-day policies give this scene a distinctive geography. Donor parking lots, public grass lots and the RV Village create different ways to gather near Jack Trice Stadium. Some fans arrive with elaborate arrangements, while others bring little more than a cooler, a couple of chairs and the happy expectation of seeing people they know. Even a modest tailgate becomes a tradition when it is repeated with good company.

Tailgating also depends on cooperation. Iowa State Athletics asks fans to keep emergency lanes open, respect the space associated with their parking permits and leave room for people to travel safely through the lots. Grills, canopies and other equipment have specific rules. These are not interruptions to the fun: they are part of what allows a large gathering of people to feel welcoming rather than overwhelming.

The university makes another distinction that visitors should know. Some free parking is available farther from the stadium, including central-campus and Research Park areas, but its published policy prohibits tailgating at those free locations. Being able to park near Iowa State is not the same as being permitted to set up a tailgate there. For current parking arrangements and permitted activities, follow the latest Cyclones Athletics guide rather than a saved map from a previous season.

The best part is not necessarily what is being cooked or who brought the largest television. It may be a conversation about a memorable professor, a child''s first football game or a late-autumn afternoon in Ames that someone has been telling stories about for years.

The gatherings outside Jack Trice Stadium are part of the college experience because they give supporters room to make their own memories. The stadium holds the contest, but the hours before it help turn a game into a day worth sharing.', 'Iowa State Athletics — Football Gameday Policies', 'https://cyclones.com/sports/2015/3/2/GEN_2014010120'),
    (108, 'spirit-walk', 'Spirit Walk', 'Fans gather to cheer on the Cyclones as they arrive at Jack Trice Stadium.', '95b1a2cf8394d6d543c8bddc4c121f3c', 'Cyclone Walk and Spirit Rally', 'Fans gather to cheer on the Cyclones as they arrive at Jack Trice Stadium.', 'Before a football game at Jack Trice Stadium, one of the best moments can happen before the players ever reach the field. Iowa State fans gather to welcome the team as it arrives, and the marching band, Spirit Squad and Cy help turn the approach to the stadium into a celebration. In Iowa State''s 2026 game-day information, the gathering is called the Spirit Rally and Cyclone Walk.

The idea is as simple as it is generous. The players are headed to prepare for a game. Supporters come to say hello, offer encouragement and create the kind of sound that tells a team it has a community behind it. A student may wave to someone they have followed all season. A child may discover that a player is a person who can smile back, not just a distant figure on a screen.

This welcome has older roots. Iowa State Athletics published information about a Cyclone Spirit Walk in 2009 and 2013, describing fans, marching band members and spirit squads gathering along the team''s pregame route. Those older accounts used the name Spirit Walk and detailed routes that changed over time. The 2026 announcement uses Cyclone Walk and Spirit Rally. Together they document a long-running approach to welcoming the team, though the sources do not establish an exact date when the terminology changed or prove that every part of the event remained identical.

The school''s 2026 announcement located the gathering on the north side of Jack Trice Stadium. That is evidence for a specific season and game, not a permanent promise about every future Saturday. Game-day schedules, arrival routes and event locations can shift. Visitors hoping to attend should consult the latest Cyclones Athletics information before making a plan.

Even without memorizing a time or a route, it is easy to understand what makes the walk special. Fans of every age get to participate in a small tradition of support, and newcomers can see how much care a campus community brings to its teams.

Whatever the game brings, the welcome has already accomplished something worthwhile. It has given the Cyclones a reminder that they''re playing for people who are glad to see them.', 'Iowa State Athletics — 2026 Gameday Information', 'https://cyclones.com/news/2026/9/3/cyclone-football-gameday-enhancements-and-information'),
    (109, 'hilton-coliseum', 'Hilton Coliseum', 'Experience the legendary atmosphere known as Hilton Magic.', 'd4dfe53de6b8435ceef650a15ae2a779', 'Hilton Coliseum', 'Experience the legendary atmosphere known as Hilton Magic.', 'Some basketball buildings are famous for the shape of their roof. Others become famous for the noise underneath it. Iowa State''s Hilton Coliseum has a particular distinction: the people in the seats have helped turn its atmosphere into a phrase almost every Cyclone basketball fan knows — Hilton Magic.

The arena opened on Dec. 2, 1971. Iowa State''s men welcomed Arizona and won the first game in their new home. Over the years, the building developed an identity that had less to do with its first score than with the crowds who returned, season after season, and made the place unmistakably their own.

The name “Hilton Magic” did not arrive with the original blueprints. Iowa State''s Letterwinners Club traces the phrase to sportswriter Buck Turnbull, who used it following a dramatic home victory over highly ranked Missouri in February 1989. The expression caught on because it gave words to something supporters already felt: Hilton could be a difficult, exhilarating place to play when the crowd truly became part of the event.

The magic, of course, is not a supernatural force. It is a colorful way to describe students making noise, families leaning forward, players responding to the energy and a building whose history grows richer every season. The term is fun precisely because everyone understands that the fans still have to show up and the teams still have to play.

A visitor who has never attended a game at Hilton might notice the anticipation building well before the opening tip. The court feels like the center of a shared gathering, and the people around it carry their own stories: a first college game, a memorable winter evening, or a parent introducing a child to Cyclone basketball.

It is easy to get caught up in the language of home-court advantage and forget the more generous idea behind it. A packed arena is a place where a school recognizes itself, where strangers find a reason to cheer together, and where even a visitor can admire the care people have for their team.

Hilton Magic is not a guarantee about what will happen on the scoreboard. It is a promise that the crowd will do its part to make the evening worth remembering.', 'Iowa State Athletics — Hilton Coliseum History', 'https://cyclones.com/news/2011/12/2/205341266?path=general'),
    (110, 'iowa-state-victory-bell', 'Victory Bell', 'Celebrate Cyclone victories with one of Iowa State''s most enduring traditions.', '3b041b060ba67064e75bde01e76aa544', 'Iowa State Victory Bell', 'Discover the historic Iowa State Victory Bell, its football celebrations, and its uncertain present-day location.', 'There are many ways to announce a college football victory. Some schools use songs. Others celebrate with flags or a gathering in the center of campus. Iowa State has a more old-fashioned sound in its history: a bell whose story stretches back through the everyday life of the university, long before modern scoreboards.

University archives trace campus bells from a time when their job was to organize the school day. A bell could call students to meals, class, study or rest. As campus buildings and routines changed, the sound of a bell took on new meanings. At Iowa State, an old campus bell eventually became associated with football celebrations, and the ringing of the Victory Bell grew into a treasured part of Cyclone lore.

The tradition was not always located in one place. Iowa State''s Special Collections recounts moves from earlier campus sites and describes a decision in 1975 to bring the bell near the new football stadium. The object became a way to connect a modern athletic event with the university''s much older history. Its sound suggested that the whole campus, not just the stadium, had something to celebrate.

Historical accounts from the Letterwinners Club describe the bell being rung after Cyclone football victories in Ames. But there is an important present-day qualification. The university archives reported that the Victory Bell was put into storage during stadium-area construction in 2019 and, as of an October 2023 update, had not yet been assigned a new location. That means we should not tell a visitor to find the bell or expect to hear it ring after a 2026 game without fresher evidence.

In a way, that uncertainty is part of responsible storytelling. We can celebrate the history of a tradition without pretending that every detail remains exactly as it was in an old photograph. A school can treasure an object and still change how or where it is cared for.

If the Victory Bell returns to a public place, Iowa State will have another chapter to tell. Until current arrangements are verified, the best reason to remember it is the story it already holds: generations of students finding a way to let a shared moment ring across campus.', 'Iowa State University Special Collections — The Victory Bell', 'https://isuspecialcollections.wordpress.com/2021/09/10/the-victory-bell/'),
    (111, 'jack-trice-legacy-plaza', 'Jack Trice Legacy Plaza', 'Learn the inspiring story behind the stadium''s namesake.', '797ba3bffc0205a41c2cff05e4e135dd', 'Jack Trice Plaza and Breaking Barriers', 'Learn the inspiring story behind the stadium''s namesake.', 'A memorial can change the way someone sees a football stadium. At Iowa State, the places honoring Jack Trice ask visitors to remember a student whose life was short but whose story continues to shape the university.

Trice came to Ames in 1922 and became Iowa State''s first Black athlete, competing in football and track. He studied animal husbandry and hoped to use his education to help Black farmers. In October 1923, he suffered severe injuries during a football game against Minnesota and died two days later. For decades, students and alumni worked to ensure that the university remembered his name and what his life represented.

One result of that effort is Jack Trice Plaza, a memorial site northeast of the Olsen Building. Its plaque records a dedication on Aug. 30, 1997, and describes the relocation of a sculpture that earlier students helped bring to the stadium grounds. That same year, after years of advocacy, Cyclone Stadium became Jack Trice Stadium. The name on the building and the nearby memorial tell related parts of the same story: the university''s community wanted Trice remembered by future generations.

A different memorial can be found at Albaugh Family Plaza outside the stadium. There, Iowa State dedicated a work called Breaking Barriers in 2022, ahead of the centennial of Trice''s death. The newer artwork and the older Jack Trice Plaza are distinct places, with different names and histories. Visitors can appreciate both without treating them as one landmark.

If you bring a child to an Iowa State game, these sites offer a chance to talk about why people choose to memorialize someone. The answer is not just that the person played football. It is that a community recognized a life, confronted a difficult part of its history and decided the story should stay visible.

A few moments of reflection can fit naturally into a day of cheering. The crowd, the marching band and the game will still be there. The memorials add something quieter: a reason to look closely, ask questions and remember whose name is on the stadium.

Visitors should confirm current access and campus routes with Iowa State''s maps before setting out.', 'Iowa State University — Jack Trice Plaza Memorial', 'https://www.fpm.iastate.edu/maps/memorials/marker.asp?id=58-02'),
    (222, 'arkansas-donald-w-reynolds-razorback-stadium', 'Donald W. Reynolds Razorback Stadium', 'The centerpiece of Arkansas football combines SEC passion with scenic Ozark surroundings.', 'feea6e8016b4582e0f02e21f8a43c986', 'Donald W. Reynolds Razorback Stadium', 'The centerpiece of Arkansas football combines SEC passion with scenic Ozark surroundings.', 'In Fayetteville, a football Saturday has a way of gathering an entire university into one place. The bands, the voices, the familiar red shirts and the people looking for old friends all converge around Donald W. Reynolds Razorback Stadium. It is a place where Arkansas fans have been making memories for generations, even though the building has changed considerably along the way.

The Razorbacks began playing in the stadium in 1938. The structure that greeted those early crowds was not the same one visitors encounter now. Expansions and renovations added seats, improved concourses and reshaped the stadium for new generations. Major work completed before the 2001 season transformed much of the building, and another substantial project in 2018 reconstructed parts of the north end zone and surrounding football facilities.

That history is part of what makes a longtime college venue interesting. One family remembers an entrance that no longer looks the same. Another remembers the first visit with a grandparent. A student seeing the stadium for the first time inherits both sets of memories, even if they cannot yet name the people who made them.

There are pieces of history tucked into the building as well. Arkansas Athletics describes concourse areas honoring championships, outstanding players and bowl appearances. Those exhibits give someone arriving early an invitation to learn more about the university''s athletic past. The point is not merely to list results; it is to recognize people and moments that supporters have cared about.

The surrounding campus and Fayetteville setting are part of the appeal. Fans heading toward the gates can hear the buildup of the day long before they settle into a seat. Inside, the call-and-response of a Razorback crowd makes it clear why families return.

A good visitor checks the current Arkansas Athletics game-day guide for accessibility, entry rules and parking, because none of those should be frozen in an article about history. What can be described more confidently is the feeling that the stadium has a memory bigger than any single season.

That is what Donald W. Reynolds Razorback Stadium offers: a place for old stories to meet new ones, all under a sea of cardinal and white.', 'Arkansas Athletics — Donald W. Reynolds Razorback Stadium', 'https://arkansasrazorbacks.com/facility/dwrrs/'),
    (223, 'arkansas-hog-walk', 'Hog Walk', 'Fans welcome the football team before every home game in a signature Razorback tradition.', 'ef37323b9f2b1d4d6b534a1f6133d811', 'Hog Walk', 'Fans welcome Arkansas football players during the Hog Walk, a signature Razorback game-day tradition.', 'Before the Razorbacks take the field, there is another arrival worth watching. Fans gather near the stadium to greet the football team on its way in, turning an ordinary walk from the bus into a little parade of shared anticipation. At Arkansas, that welcome is the Hog Walk.

The idea is beautifully simple. The players are headed to work. The supporters are headed to the game. For a few minutes their paths cross, and everyone has a chance to say something encouraging. You can imagine a young fan carefully watching for a favorite jersey, a parent helping a child see over the crowd, and alumni grinning at the memory of doing the same thing years before.

Arkansas Athletics includes the Hog Walk among its official football game-day traditions. In 2026, the program places the team arrival near HogTown and Maple Street, the pregame gathering area with music, food and other activities. The band and spirit groups help make the surroundings feel festive long before the stadium gates become the center of attention.

The precise timing is not something to memorize from a historical article. Official Arkansas game-day pages have described slightly different arrival intervals and routes across seasons, and even across event-specific instructions. The best approach for a visitor is to check the athletics department''s current game page, leave time for crowds, and enjoy the walk if it is scheduled for that day.

There is a second reason that the Hog Walk is worth remembering. It gives everyone a way to take part before the game becomes a contest. Not everyone has tickets near the field. Not everyone knows the intricacies of football strategy. But nearly anyone can offer a friendly cheer as a group of students passes.

Those moments often become part of a family''s lasting memories: the unexpected wave, the marching-band sound drifting toward the street, or the sense that a whole community has come out to say hello.

The Hog Walk is not a prediction of what comes next. It is a welcome. Whatever the scoreboard eventually says, the people lining the route have already helped make a good Arkansas Saturday.', 'Arkansas Athletics — 2026 Football Gameday Information', 'https://arkansasrazorbacks.com/whats-new-at-razorback-stadium-in-2026/'),
    (224, 'arkansas-bud-walton-arena', 'Bud Walton Arena', 'One of the SEC''s premier basketball venues provides a loud and passionate atmosphere.', '8293a5ca6a1955f8be41545ec5361b3a', 'Bud Walton Arena', 'One of the SEC''s premier basketball venues provides a loud and passionate atmosphere.', 'You can learn a great deal about college basketball by watching a crowd before the ball is even tipped. At Arkansas, Bud Walton Arena gives the Razorback community a place to gather close to the court, grow louder together and add another evening to the school''s long basketball story.

The arena opened in November 1993, but its beginnings are really a story about a university imagining what came next. Arkansas had entered the Southeastern Conference earlier in the decade, and its basketball teams were playing in Barnhill Arena. According to Arkansas Athletics'' own history, donor Bud Walton asked athletic director Frank Broyles what the program needed. A larger basketball home became the answer, and Walton helped make the new building possible.

The first men''s season in Bud Walton Arena was memorable. Arkansas went unbeaten at home during that inaugural campaign, and the Razorbacks went on to win the national championship in 1994. The title belongs to the people who earned it, of course, but those early months gave fans a powerful set of memories to attach to the new building.

Since then, the arena has become more than a list of games. It is a place where students find their voices, families pass down a favorite cheer, and visitors begin to understand why basketball occupies such a cherished place in Fayetteville. A home game can feel like a gathering of neighbors that happens to have a hardwood court at the center.

Even the name offers a small lesson about university communities. An arena can come from a generous gift, but it becomes beloved through all the people who spend time there. No donor can manufacture the feeling of watching a grandchild see a packed basketball crowd for the first time, or the comfort of recognizing someone two rows over.

The university provides current tickets, seating and accessibility instructions; those details should be checked whenever a visitor plans an outing. The story of the building is more durable.

Bud Walton Arena reminds us that a memorable basketball home is built twice: once with concrete and steel, and again through the thousands of shared evenings that follow.', 'Arkansas Athletics — Bud Walton Arena', 'https://arkansasrazorbacks.com/facility/bud-walton-arena/'),
    (225, 'arkansas-senior-walk', 'Senior Walk', 'Thousands of student names etched into campus sidewalks tell the story of Arkansas history.', 'a1c3ee640e7ac8140a18da62ccb49aa6', 'Senior Walk', 'Names impressed and engraved into campus sidewalks tell generations of Arkansas stories.', 'At the University of Arkansas, a remarkable piece of school history is written into the ground. Walk across campus and you may pass lines of names set into the sidewalks, a record of students who came to Fayetteville and later carried their education into the world. This is Senior Walk, one of the university''s most distinctive traditions.

It started with an idea from the Class of 1905: put the class members'' names in the pavement. The Class of 1904 liked the idea enough to add its names, too. In 1930, the university added slabs representing graduating classes back to 1876, so the walk tells an older story than the custom itself. That is an important distinction. The first graduating class and the first class to establish Senior Walk are not the same.

The way the names reach the sidewalk has changed as well. Early classes pressed names into wet concrete by hand. Later, university workers used mechanical methods, and in 1986 they developed the Senior Sand Hog to engrave names in hardened concrete. The university''s editorial guide is precise about that distinction: the names were impressed or engraved, not “etched” with acid. Even the vocabulary carries a little campus history.

Senior Walk is expansive, but it is not a complete list of every person who has ever graduated. Some alumni did not participate when payment was required; others have chosen not to be included for privacy or other reasons. The Office of the Registrar explains eligibility, graduation-year placement and how to find a name. It is better to celebrate those who are recorded than to promise that everyone will be there.

For visitors, the pleasure is in noticing ordinary lives made visible. A child might find a familiar surname. An alumnus might retrace the walk between classrooms and realize how many other people once made the same journey. The names belong to teachers, neighbors, scientists, artists, athletes and people whose accomplishments are known best to those who love them.

If you''re on campus before a Razorback game, take time to look down. A university''s history is not only in a stadium or trophy case. Sometimes it is in the sidewalk, one name at a time.', 'University of Arkansas — Senior Walk', 'https://registrar.uark.edu/graduation/senior-walk.php'),
    (226, 'arkansas-razorback-marching-band', 'Razorback Marching Band', 'The Razorback Marching Band provides the soundtrack for Arkansas traditions and game-day atmosphere.', 'cc5282108b2430185011173bceca98e9', 'Razorback Marching Band', 'The Razorback Marching Band provides the soundtrack for Arkansas traditions and game-day atmosphere.', 'A college football game has a soundtrack, and at Arkansas much of it is supplied by students carrying brass, woodwinds, drums and flags. The Razorback Marching Band helps turn a stadium full of individual spectators into a crowd that knows when to rise, when to sing and when to find the beat together.

The band is much more than background music between plays. University of Arkansas Bands describes its role in pregame performances, Friday-night pep rallies in the outdoor Greek Theatre and the traditional formation of the Big A on the football field. The group also connects generations of musicians: former members return to perform in an alumni band during Homecoming.

That combination is one of the nicest features of a college marching program. The musicians are students balancing practice, classes, friendships and exams. Their work is also part of the memory that alumni carry for decades. A tune that was familiar to one class can suddenly make another class feel at home years later.

There is a great deal happening in a marching-band performance that a visitor may not notice at first. Players must listen to one another while moving, maintain their formation and keep an eye on the people around them. Percussion supplies a pulse, brass adds brilliant color, and the whole group makes a field feel like a stage. It is teamwork you can hear.

For families, the band can be the part of a football Saturday that everyone enjoys together. One person watches the drumline, another follows the formations and somebody else recognizes a familiar tune before anyone has said its name. None of that requires knowing the rules of the game.

Performance times, parade routes and event schedules change, so guests should look to the university''s current game-day information for when and where to see the band. A story about its place in Arkansas tradition should not pretend that one particular timetable lasts forever.

The Razorback Marching Band does something quietly important: it gives a large crowd a shared voice. Whether the Hogs win or lose, the musicians have helped make the day unmistakably Arkansas. And long after the final whistle, those sounds have a way of staying with you.', 'University of Arkansas Bands — Razorback Marching Band', 'https://bands.uark.edu/about/rmb/')
  ),
  updated AS (
    UPDATE public.experiences AS e
       SET experience_name = p.new_title,
           short_description = p.new_short,
           full_description = p.new_body,
           source_name = p.new_source_name,
           source_url = p.new_source_url,
           updated_at = clock_timestamp()
      FROM proposed AS p
     WHERE e.experience_id = p.id
       AND e.experience_slug = p.slug
       AND e.experience_name = p.old_title
       AND e.short_description = p.old_short
       AND e.active_flag IS TRUE
       AND e.full_description IS NULL
       AND e.source_url IS NULL
       AND e.official_url IS NULL
       AND md5(coalesce(e.experience_name,'') || E'\\x1f'
               || coalesce(e.short_description,'') || E'\\x1f'
               || coalesce(e.full_description,'') || E'\\x1f'
               || coalesce(e.source_name,'') || E'\\x1f'
               || coalesce(e.source_url,'')) = p.old_fingerprint
    RETURNING e.experience_id
  )
  SELECT count(*) INTO changed_count FROM updated;

  IF changed_count <> 17 THEN
    RAISE EXCEPTION 'Issue 80 guarded release aborted: expected 17 matching rows, got %', changed_count;
  END IF;
  RAISE NOTICE 'Issue 80 guarded release: % rows updated', changed_count;
END
$ctg_release$;

-- Verify *inside the same transaction* before committing if running interactively:
SELECT experience_id, experience_name, experience_slug, length(full_description) AS full_description_characters,
       source_name, source_url
FROM public.experiences
WHERE experience_id IN (41,42,43,44,45,46,106,107,108,109,110,111,222,223,224,225,226)
ORDER BY experience_id;

-- Commit is allowed ONLY after all guardrails and explicit publication approval.
COMMIT;
