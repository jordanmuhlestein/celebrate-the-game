import { hasBasketballCoverage } from "./pilot";
import type { BasketballTeam } from "./sports";

type Source = { label: string; href: string };
type Section = { schoolSlugs: string[]; body: string[]; sources: Source[] };
export const basketballRivalryStories: Record<string, Partial<Record<BasketballTeam, Section>>> = {
  "i35-rivalry": {
    "men": {
      "schoolSlugs": [
        "texas-state",
        "utsa"
      ],
      "body": [
        "On the road from San Marcos to San Antonio, a Texas State fan can spend the whole drive telling a UTSA friend what happened the last time the Roadrunners came to town. The Bobcats won home meetings in 2023 and 2025. In November 2026, it was their turn to head down I-35 to the Convocation Center.",
        "That change of address is half the fun. Let the Roadrunner in the car pick the seats in San Antonio. On the return trip to San Marcos, give the Bobcat the same privilege. Which end of the court makes it easiest to hear the bench?"
      ],
      "sources": [
        {
          "label": "Texas State · The trip to San Antonio",
          "href": "https://txst.com/news/2026/11/14/mens-basketball-texas-state-travels-to-utsa-in-i-35-rivalry-clash.aspx"
        },
        {
          "label": "UTSA · Renewing the series",
          "href": "https://goutsa.com/news/2014/11/21/utsa-texas-state-to-rekindle-i-35-rivalry-on-saturday"
        }
      ]
    },
    "women": {
      "schoolSlugs": [
        "texas-state",
        "utsa"
      ],
      "body": [
        "The women travel the same highway with their own history. Texas State was already billing this as an I-35 rivalry in 2011. In December 2026, UTSA’s preview put a pin at the other end of the trip for Roadrunner fans heading to Strahan Arena in San Marcos.",
        "Try watching the introductions through a visitor’s eyes. Listen for the first pocket of cheers when the visiting lineup is read. On a road this short, a player can have quite a gathering waiting for her away from home."
      ],
      "sources": [
        {
          "label": "UTSA · The trip to Strahan Arena",
          "href": "https://goutsa.com/news/2026/12/15/utsa-to-visit-texas-state-for-battle-of-i-35"
        },
        {
          "label": "Texas State · The 2011 meeting",
          "href": "https://txst.com/news/2011/2/25/WBB_0225115030.aspx?path=wbball"
        }
      ]
    }
  },
  "palmetto-bowl": {
    "men": {
      "schoolSlugs": [
        "clemson",
        "south-carolina"
      ],
      "body": [
        "In Columbia, a Gamecock fan can bring a Clemson friend to Colonial Life Arena and spend the evening wishing the guest would sit down. In December 2026, Clemson’s Ace Buckner scored 14 points in the second half alone as the Tigers held on for a road win.",
        "Here’s a way to share a close game with someone in the other colors. Have each person pick the possession that made the crowd sound loudest. The home fan may remember the start of a rally. The visitor may remember exactly how long it took for the noise to subside."
      ],
      "sources": [
        {
          "label": "Clemson · A road win in Columbia",
          "href": "https://clemsontigers.com/news/2026/12/16/tigers-outlast-south-carolina-in-wire-to-wire-victory"
        }
      ]
    },
    "women": {
      "schoolSlugs": [
        "clemson",
        "south-carolina"
      ],
      "body": [
        "Clemson welcomed top-ranked South Carolina to Littlejohn Coliseum in 2024 for the women’s game in the Palmetto Series. For a young Tigers fan, it was a chance to see how the home team would handle a national power from just across the state.",
        "For a glimpse of what Gamecock fans watch for, go back to the 2015 meeting. South Carolina changed its lineup after halftime and scored five points in the first 38 seconds. Try counting out those seconds while you watch the next game. How many players have a hand in changing its direction?"
      ],
      "sources": [
        {
          "label": "Clemson · 2024–25 schedule",
          "href": "https://clemsontigers.com/sports/w-basketball/schedule/season/2024"
        },
        {
          "label": "South Carolina · The second-half adjustment",
          "href": "https://gamecocksonline.com/news/2015/11/18/no-2-2-gamecocks-push-past-tigers-67-41/"
        }
      ]
    }
  },
  "fsu-miami": {
    "men": {
      "schoolSlugs": [
        "florida-state",
        "miami"
      ],
      "body": [
        "When Miami came back to the Tucker Center in February 2026, Florida State offered fans a particularly good seat for the rematch, even from home. Former Seminole Adrian Crawford joined Jeff Culhane on the call.",
        "Listen for a play a former player spots before the crowd reacts. Then follow the Hurricane on the other end of it. A screen that frees a Miami shooter and the scramble by a Seminole to get around it are two stories unfolding in the same second."
      ],
      "sources": [
        {
          "label": "Florida State · The Tucker Center rematch",
          "href": "https://seminoles.com/news/2026/2/23/mens-basketball-florida-state-returns-home-tuesday-for-high-energy-rematch-with-miami"
        }
      ]
    },
    "women": {
      "schoolSlugs": [
        "florida-state",
        "miami"
      ],
      "body": [
        "How long does a 14-point lead last? In February 2019, Florida State built one against Miami. By halftime the Hurricanes had moved in front. It was the second Sunday in a row that Miami had come back from 14 down against a ranked opponent.",
        "For a family watching a replay, stop it at the biggest lead. Let one person explain what the Seminoles are doing so well and another choose the first thing they would change for Miami. Watch the next three trips together before you look at the score again."
      ],
      "sources": [
        {
          "label": "Miami · A second Sunday comeback",
          "href": "https://miamihurricanes.com/news/2019/02/24/womens-basketball-wbb-takes-down-no-20-22-florida-state-64-54"
        },
        {
          "label": "Florida State · Series history",
          "href": "https://seminoles.com/sports/wbball/opponent-history/university-of-miami/20"
        }
      ]
    }
  },
  "valley-trophy-fresno-san-jose": {
    men: {
      schoolSlugs: ["san-jose-state-", "fresno-state"],
      body: [
        "San José State called out Fresno State as Rivalry Game on its 2026–27 men’s basketball promotions calendar. Basketball gives Spartans and Bulldogs fans a winter trip with a different set of seats and stories.",
        "Ask a visitor which court they know better. At Seventh and San Carlos, give the newest person in the group time to take their first look across the floor.",
      ],
      sources: [{ label: "San José State Athletics · Men’s basketball rivalry promotion", href: "https://app.sjsuspartans.com/MBB26Promotions" }],
    },
  },
  "ndsu-sdsu": {
    men: {
      schoolSlugs: ["north-dakota-state", "south-dakota-state-university"],
      body: [
        "North Dakota State called South Dakota State a league rival ahead of a December 2012 men’s game in Fargo. The two schools have a basketball history that gives Bison and Jackrabbits fans a winter trip.",
        "Give each fan a chance to tell you which home court they know and what they would show a visitor sitting with them for the first time.",
      ],
      sources: [{ label: "North Dakota State Athletics · Men’s Summit League rivalry", href: "https://gobison.com/news/2012/10/16/51161" }],
    },
    women: {
      schoolSlugs: ["north-dakota-state", "south-dakota-state-university"],
      body: [
        "North Dakota State also called South Dakota State a women’s league rival when the Bison traveled to see the Jackrabbits in February 2016. NDSU put a Stripe Out on its schedule for the January 2027 home game with South Dakota State.",
        "Ask the person who made the trip what they saw from their seats, then give a visitor from the other school a turn describing the game.",
      ],
      sources: [
        { label: "North Dakota State Athletics · Women’s Summit League rivalry", href: "https://gobison.com/news/2016/2/5/WBB_0205162629" },
        { label: "North Dakota State Athletics · 2026–27 women’s basketball promotions", href: "https://gobison.com/news/2026/10/20/womens-basketball-ndsu-womens-basketball-announces-promotional-schedule-for-2026-27-season" },
      ],
    },
  },
  "sacstate-ucdavis": {
    men: {
      schoolSlugs: ["sacramento-state"],
      body: [
        "Sacramento State called the December 2024 men’s matchup at the Nest the basketball version of the Causeway Classic. The Hornets counted it as their 122nd meeting with the Aggies.",
        "A person who remembers the Nest can describe what the old basketball home looked like. In Davis, ask an Aggies fan what they’d point out to a Hornets visitor.",
      ],
      sources: [{ label: "Sacramento State Athletics · Men’s Causeway Classic at the Nest", href: "https://hornetsports.com/news/2024/12/12/mens-basketball-mens-basketball-hosts-uc-davis-on-saturday-at-7-pm-122nd-meeting-between-rivals.aspx" }],
    },
    women: {
      schoolSlugs: ["sacramento-state"],
      body: [
        "The Hornets called UC Davis a Causeway rival ahead of the women’s November 2024 game in Davis. Making the trip for the women gives both schools a chance to tell a basketball story about their neighbor.",
        "Let an Aggies fan tell you where they would meet someone at home. A Hornet who knows the Pavilion can do the same for a first-time visitor in Sacramento.",
      ],
      sources: [{ label: "Sacramento State Athletics · Women’s Causeway rivalry", href: "https://hornetsports.com/news/2024/11/19/womens-basketball-causeway-rivals-next-for-womens-basketball.aspx" }],
    },
  },
  "fremont-cannon": {
    men: {
      schoolSlugs: ["nevada-reno", "nevada---las-vegas"],
      body: [
        "Nevada and UNLV play men’s basketball in the Silver State Series. UNLV’s recap called its January 2026 visit to Reno a rivalry game and counted it in the schools’ broader competition.",
        "A crowd can learn both sides of the same game from Lawlor or the Thomas & Mack. Ask a visitor what they notice first about the room you know best.",
      ],
      sources: [{ label: "UNLV Athletics · Men’s basketball Silver State Series", href: "https://unlvrebels.com/news/2026/1/30/mens-basketball-runnin-rebels-drop-rivalry-game-in-reno-89-76.aspx" }],
    },
    women: {
      schoolSlugs: ["nevada-reno", "nevada---las-vegas"],
      body: [
        "Women’s basketball is also part of the Silver State Series between the Wolf Pack and Lady Rebels. The schools formalized the all-sports competition under the Governor’s Series name in 2012.",
        "Ask a Reno fan what they remember about seeing the teams at Lawlor. A Las Vegas fan can help you find the Pavilion and tell you what the game looks like from the other home court.",
      ],
      sources: [{ label: "Nevada Athletics · 2026–27 Silver State Series", href: "https://nevadawolfpack.com/sports/2026/10/22/2026-27-silver-state-series.aspx" }],
    },
  },
  "army-navy": {
    men: {
      schoolSlugs: ["army", "navy"],
      body: [
        "Army and Navy played two basketball doubleheaders in the winter of 2026. In Annapolis the two men’s teams shared Alumni Hall with the women. The Star games later took both programs to West Point.",
        "Give an Army or Navy fan a chance to show you how they find the court. The person who knows the other academy can take a turn on the return trip.",
      ],
      sources: [
        { label: "Naval Academy Athletics · Alumni Hall doubleheader", href: "https://navysports.com/news/2026/1/22/womens-basketball-fan-information-for-the-army-navy-basketball-doubleheader.aspx" },
        { label: "Naval Academy Athletics · West Point Star games", href: "https://navysports.com/news/2026/2/22/womens-basketball-navy-womens-basketball-comes-from-behind-and-sings-second-at-army.aspx" },
      ],
    },
    women: {
      schoolSlugs: ["army", "navy"],
      body: [
        "Navy’s timeline traces the women’s series to the early 1980s. The two teams played for the 2026 women’s basketball Star at West Point in February.",
        "A person who grew up knowing the fall rivalry can choose a winter game to see with a young fan. Watch both benches for the teammates who help someone else get ready to take the floor.",
      ],
      sources: [
        { label: "Naval Academy Athletics · History of the women’s series", href: "https://navysports.com/news/2016/9/14/A_Timeline_Of_Women_s_Varsity_Athletics_At_The_Naval_Academy?path=me" },
        { label: "Naval Academy Athletics · 2026 women’s Star game", href: "https://navysports.com/news/2026/2/22/womens-basketball-navy-womens-basketball-comes-from-behind-and-sings-second-at-army.aspx" },
      ],
    },
  },
  "newmexico-nmsu": {
    men: {
      schoolSlugs: ["new-mexico-state"],
      body: [
        "New Mexico State called the Lobos’ November 2025 visit to Las Cruces the 230th men’s Battle of I-25. Fans who know the drive for one sport can see the same colors on a basketball court.",
        "Let a Lobos fan describe the way they get to a game in Albuquerque. At the Pan American Center, the Aggies fan can explain where they stop to look across the floor.",
      ],
      sources: [{ label: "New Mexico State Athletics · Men’s Battle of I-25", href: "https://nmstatesports.com/news/2025/11/14/mens-basketball-aggies-set-to-host-rival-new-mexico-in-the-battle-of-i-25.aspx" }],
    },
    women: {
      schoolSlugs: ["new-mexico-state"],
      body: [
        "New Mexico State reported a second installment of the women’s Battle of I-25 when it played New Mexico in November 2016. Women’s basketball gives the schools an additional winter date with a name fans of both teams can recognize.",
        "Ask someone who has seen this matchup in both cities what they noticed about the crowds. You can add what the room felt like the first time you visited.",
      ],
      sources: [{ label: "New Mexico State Athletics · Women’s Battle of I-25", href: "https://nmstatesports.com/news/2016/11/30/womens-basketball-nmstatewbb-took-down-battle-of-i-25-opponent-new-mexico.aspx" }],
    },
  },
  "battle-i10": {
    men: {
      schoolSlugs: ["new-mexico-state"],
      body: [
        "New Mexico State counted its February 2026 visit to El Paso as the 226th men’s Battle of I-10. The Aggies and Miners have been able to build a long winter series over a short stretch of road.",
        "Give somebody who has seen the teams in both cities a chance to tell you what they’d show a visitor in each arena.",
      ],
      sources: [{ label: "New Mexico State Athletics · 226th men’s Battle of I-10", href: "https://nmstatesports.com/news/2026/2/7/mens-basketball-aggies-fall-in-overtime-thriller-at-utep-in-226th-battle-of-i-10.aspx" }],
    },
    women: {
      schoolSlugs: ["new-mexico-state"],
      body: [
        "The Aggies also used Battle of I-10 for the women’s November 2026 rivalry game. Fans in Las Cruces and El Paso can look for two versions of the basketball matchup when the schools put their schedules together.",
        "If it’s your first trip, ask a fan who knows the arena where you can see the teams warm up. You can return the favor when it’s their turn to come your way.",
      ],
      sources: [{ label: "New Mexico State Athletics · Women’s Battle of I-10 in 2026", href: "https://nmstatesports.com/news/2026/11/16/womens-basketball-raina-tomasicka-earns-conference-usa-player-of-the-week.aspx" }],
    },
  },
  "shula-bowl": {
    men: {
      schoolSlugs: ["florida-international", "florida-atlantic"],
      body: [
        "FIU announced it was renewing its men’s basketball rivalry when Florida Atlantic visited the Ocean Bank Convocation Center in December 2026. The schools once shared a conference and still give South Florida fans a short trip to see familiar colors.",
        "Ask a Panther to show you the way to the OBCC in Miami. A Florida Atlantic fan can tell you what they remember from the other end of the trip in Boca Raton.",
      ],
      sources: [{ label: "FIU Athletics · Men’s rivalry renewal in December 2026", href: "https://fiusports.com/story.aspx?file_date=11%2F30%2F2026&filename=mens-basketball-to-renew-rivalry-with-florida-atlantic-wednesday" }],
    },
    women: {
      schoolSlugs: ["florida-international", "florida-atlantic"],
      body: [
        "FIU called its December 2026 women’s home game the 59th edition of this basketball rivalry. The Panthers and Owls give fans another date to get to know the people who follow the other school.",
        "If somebody brought you to see the teams on a football field, invite them to watch the women on a basketball court. A kid can learn both teams’ names from a game that gives the crowd a view of every pass.",
      ],
      sources: [{ label: "FIU Athletics · Women’s rivalry matinee", href: "https://fiusports.com/news/2026/12/4/womens-basketball-welcomes-in-state-rival-florida-atlantic-for-a-saturday-matinee.aspx" }],
    },
  },
  "jaxstate-kennesaw": {
    men: {
      schoolSlugs: ["jacksonville-state", "kennesaw-state"],
      body: [
        "Kennesaw State described its March 2025 trip to Jacksonville as a men’s rivalry game between former Atlantic Sun opponents. The game closed the regular season for both teams in their new shared league, Conference USA.",
        "Go with somebody who knew the series in the ASUN and ask where they watched their first meeting. A young visitor who knows the trip from CUSA play can give them a new detail to remember.",
      ],
      sources: [{ label: "Kennesaw State Athletics · 2025 men’s rivalry game", href: "https://ksuowls.com/news/2025/3/7/mens-basketball-rivalry-game-saturday-at-jax-state-for-owls.aspx" }],
    },
    women: {
      schoolSlugs: ["jacksonville-state", "kennesaw-state"],
      body: [
        "Kennesaw State referred to Jax State as a CUSA rival while introducing its women’s team in 2024. In March 2025, Jacksonville State visited Kennesaw for Senior Day and a Blue Out, when the Owls planned to thank six seniors.",
        "The two schools give fans an arena to learn in each town. Give the person who knows Jacksonville or Kennesaw a chance to show you around before tipoff.",
      ],
      sources: [
        { label: "Kennesaw State Athletics · The CUSA women’s rivalry", href: "https://ksuowls.com/news/2024/11/8/womens-basketball-kennesaw-state-welcomes-utah-valley-saturday.aspx" },
        { label: "Kennesaw State Athletics · Senior Day and Blue Out", href: "https://ksuowls.com/news/2025/3/7/womens-basketball-ksu-hosts-jax-state-for-senior-day-saturday.aspx" },
      ],
    },
  },
  "wku-mtsu": {
    men: {
      schoolSlugs: ["middle-tennessee-state", "western-kentucky"],
      body: [
        "Western Kentucky counted its February 2026 home game against Middle Tennessee as the 151st men’s meeting. The teams bring people from Bowling Green and Murfreesboro into one room over a stretch of winter when both towns have their own basketball routines.",
        "Start at Diddle Arena and see how long it takes to spot the red towel in the school’s marks. On the return trip to Murphy Center, ask a Blue Raider to show you the windows that gave the Glass House its name.",
      ],
      sources: [{ label: "WKU Athletics · Men’s rivalry game at Diddle", href: "https://wkusports.com/news/2026/2/13/mens-basketball-wku-hosts-middle-tennessee-in-valentines-day-matchup" }],
    },
    women: {
      schoolSlugs: ["middle-tennessee-state", "western-kentucky"],
      body: [
        "Western Kentucky’s women’s series archive with Middle Tennessee reaches back to February 1977. Both universities were still in the early years of the women’s programs that play today. In February 2026 the teams met in Bowling Green again.",
        "If you travel to see the Lady Toppers and Blue Raiders, think about what a short drive has made possible for the players and families in both programs. You can spend a night watching the teams at one school and make the trip the other way when the schedule brings them back.",
      ],
      sources: [{ label: "WKU Athletics · Women’s series history", href: "https://wkusports.com/sports/womens-basketball/opponent-history/middle-tennessee/40" }],
    },
  },
  "battle-on-the-bayou": {
    men: {
      schoolSlugs: ["louisiana"],
      body: [
        "Louisiana called ULM an in-state rival when the men met at the Cajundome in January 2025. Fans who know the football trip can make a winter visit and learn which doors and seats people use for basketball.",
        "Ask a Warhawks fan what they would show you first in Monroe. In Lafayette, let a Cajuns supporter explain where they meet friends before heading inside.",
      ],
      sources: [{ label: "Louisiana Athletics · Men’s rivalry at the Cajundome", href: "https://ragincajuns.com/news/2025/1/11/mens-basketball-louisiana-earns-hard-fought-win-over-in-state-rival" }],
    },
    women: {
      schoolSlugs: ["louisiana"],
      body: [
        "ULM called the Cajuns an in-state rival when its women traveled to Lafayette in January 2019. Fans from Monroe and Lafayette have a version of the rivalry they can follow from the basketball stands.",
        "Let a child choose what to watch while each team warms up. At a break, give someone who follows the other school a chance to tell you what they saw from their seat.",
      ],
      sources: [{ label: "ULM Athletics · Women’s visit to an in-state rival", href: "https://ulmwarhawks.com/news/2019/1/18/womens-basketball-visits-in-state-rival-ragin-cajuns.aspx" }],
    },
  },
  "battle-of-the-bricks": {
    men: {
      schoolSlugs: ["miami-(ohio)", "ohio"],
      body: [
        "Ohio announced that its March 2026 men’s regular-season finale against Miami would be televised nationally as the Battle of the Bricks. The schools gave people another reason to watch the rivalry from the Convo in Athens or from home.",
        "Ask somebody from Oxford what they would point out to a guest at Millett Hall. In Athens, let an Ohio fan take the lead on the walk to the court.",
      ],
      sources: [{ label: "Ohio Athletics · The 2026 men’s and women’s Battle of the Bricks", href: "https://ohiobobcats.com/news/2026/2/23/mens-basketball-both-mens-and-womens-basketball-battle-of-the-bricks-regular-season-finales-selected-for-national-television" }],
    },
    women: {
      schoolSlugs: ["miami-(ohio)", "ohio"],
      body: [
        "The Ohio women welcomed Miami to the Convo for a Battle of the Bricks game in March 2026. Basketball gives fans in both towns a winter trip with its own crowds and meeting places.",
        "Take a young fan and give them a chance to hear what a visitor usually sees at their home arena. They can choose something to look for on a return trip.",
      ],
      sources: [{ label: "Ohio Athletics · Women’s rivalry game in Athens", href: "https://ohiobobcats.com/news/2026/3/8/womens-basketball-ohio-womens-basketball-ends-regular-season-with-77-62-victory-over-rival-miami" }],
    },
  },
  "victory-cannon": {
    women: {
      schoolSlugs: ["central-michigan", "western-michigan"],
      body: [
        "Western Michigan called Central Michigan an in-state women’s basketball rival after their January 2026 meeting. Central’s promotion calendar also announced an Alumni Day against Western, making a home game in Mount Pleasant a chance to welcome earlier Chippewas players back.",
        "A person who knows University Arena can give a visitor a look at the court in Kalamazoo. Give the Central Michigan fan a turn describing McGuirk and ask where they get their first look at the floor.",
      ],
      sources: [
        { label: "Western Michigan Athletics · Women’s rivalry recap", href: "https://wmubroncos.com/news/2026/1/24/womens-basketball-womens-basketball-falls-to-in-state-rival-central-michigan.aspx" },
        { label: "Central Michigan Athletics · Women’s rivalry and Alumni Day", href: "https://cmuchippewas.com/news/2026/12/3/wbb_promo-schedule" },
      ],
    },
  },
  "emu-cmu": {
    women: {
      schoolSlugs: ["central-michigan", "eastern-michigan"],
      body: [
        "Eastern Michigan’s 2026–27 women’s notes call Central Michigan a rival and list the Chippewas as a visitor to Ypsilanti. The teams give people who know the football matchup a second way to find one another during basketball season.",
        "Ask a friend who knows the Gervin Center what they’d show a guest. At McGuirk, let the Central Michigan fan explain the walk and where they like to see the teams come out.",
      ],
      sources: [{ label: "Eastern Michigan Athletics · Women’s basketball notes name Central a rival", href: "https://emueagles.com/documents/download/2026/11/4/WBBNotes_2627_02_Purdue.pdf#page=5" }],
    },
  },
  "battle-i75": {
    men: {
      schoolSlugs: ["bowling-green", "toledo"],
      body: [
        "Toledo called its men’s February 2026 trip to Stroh Center a Battle of I-75 game. The Rockets and Falcons meet on a court each school can show a visitor, with a short drive between the two campuses.",
        "Ask a Toledo fan what they remember from their first trip to Stroh. In Savage Arena, give a Bowling Green visitor a chance to look around and tell you which part of the room they’d want to show someone from home.",
      ],
      sources: [{ label: "Toledo Athletics · Men’s Battle of I-75 at Stroh", href: "https://utrockets.com/news/2026/2/13/mens-basketball-toledo-to-visit-bowling-green-on-saturday-for-second-battle-of-i-75-this-season" }],
    },
    women: {
      schoolSlugs: ["bowling-green", "toledo"],
      body: [
        "Toledo’s 2026–27 women’s schedule gave fans two dates for the Battle of I-75. One was in Bowling Green, the other in Toledo. The familiar opposition gave each school a chance to host the women’s series.",
        "Pick a meeting place with someone who knows the home arena. On the return trip, swap who gives directions and leave time to see what the other school’s crowd does before tipoff.",
      ],
      sources: [{ label: "Toledo Athletics · Women’s Battle of I-75 dates", href: "https://utrockets.com/news/2026/8/12/womens-basketball-toledo-announces-2026-27-mid-american-conference-schedule" }],
    },
  },
  "battle-wagon-wheel": {
    men: {
      schoolSlugs: ["akron", "kent-state"],
      body: [
        "Akron described Kent State as a rival ahead of the men’s game at Rhodes Arena in January 2026. The programs can bring neighbors together in winter long after the football trophy has been awarded.",
        "Ask an Akron fan where they first see the court at the JAR. On the return trip, let the person who knows Kent State point out the best way to find the MAC Center.",
      ],
      sources: [{ label: "Akron Athletics · Men’s rivalry preview", href: "https://gozips.com/news/2026/1/29/mens-basketball-akron-battles-rival-kent-state-on-friday" }],
    },
    women: {
      schoolSlugs: ["akron", "kent-state"],
      body: [
        "The Akron women also called Kent State a rival ahead of a January 2026 meeting. Both basketball teams had a place in the schools’ former all-sports Wagon Wheel Challenge. The wooden trophy itself belongs to the football series.",
        "A fan who knows the fall matchup can bring a friend to a winter game and let someone who follows the women choose where to meet. Give a visitor from the other campus a chance to tell you what a game looks like from their seats.",
      ],
      sources: [
        { label: "Akron Athletics · Women’s rivalry preview", href: "https://gozips.com/news/2026/1/16/womens-basketball-akron-battles-rival-kent-state" },
        { label: "Kent State Athletics · Original all-sports challenge", href: "https://kentstatesports.com/news/2011/8/24/8_24_2011_1668" },
      ],
    },
  },
  "battle-for-the-belt": {
    men: {
      schoolSlugs: ["south-alabama", "troy"],
      body: [
        "South Alabama called its February 2026 men’s game against Troy a rivalry rematch. The Mitchell Center gave the matchup a winter home in Mobile, and Troy’s campus gives the visitors another court to learn.",
        "Ask a person who knows the host school where they would meet a guest before tipoff. Let somebody who usually cheers for the other team choose where to meet for the return trip.",
      ],
      sources: [{ label: "South Alabama Athletics · Men’s rivalry rematch", href: "https://usajaguars.com/news/2026/2/21/mens-basketball-jaguars-take-rivalry-rematch-down-troy-65-54-at-the-mitchell-center.aspx" }],
    },
    women: {
      schoolSlugs: ["south-alabama", "troy"],
      body: [
        "South Alabama called Troy a rival when it announced its 2026–27 women’s Sun Belt schedule. The Jaguars and Trojans have another way to see one another in winter, with their own seats and gatherings on both campuses.",
        "Bring a young fan to watch the women. Give them a chance to hear a host describe the court and tell a visitor what they would choose to watch from the stands.",
      ],
      sources: [{ label: "South Alabama Athletics · Women’s Sun Belt schedule and Troy rivalry", href: "https://usajaguars.com/news/2026/8/6/womens-basketball-announces-2026-27-sun-belt-schedule.aspx" }],
    },
  },
  "latech-southernmiss": {
    women: {
      schoolSlugs: ["louisiana-tech", "southern-mississippi"],
      body: [
        "Louisiana Tech included Southern Miss among the women’s rivalries returning to its schedule in 2026–27. The Lady Techsters announced a January home game in Ruston as the schools shared the Sun Belt again.",
        "Ask a Lady Eagles fan what they’d show you at Reed Green Coliseum. In Ruston, give a Lady Techsters supporter a chance to explain the walk to the TAC.",
      ],
      sources: [{ label: "Louisiana Tech Athletics · Lady Techsters’ renewed rivalries", href: "https://latechsports.com/news/2026/11/2/mens-basketball-one-house-every-rivalry" }],
    },
  },
  "i-20-showdown": {
    men: {
      schoolSlugs: ["louisiana-tech", "louisiana-monroe"],
      body: [
        "Louisiana Tech and ULM put their men’s basketball series into the I-20 Showdown when they launched the all-sports competition in 2026. The announcement treats the season series as one event in the overall standings.",
        "The two campus courts give the fans in Ruston and Monroe different places to watch the same matchup. On a trip along I-20, ask the person who knows the host’s building where they usually meet friends.",
      ],
      sources: [{ label: "Louisiana Tech Athletics · I-20 Showdown scoring and sports", href: "https://latechsports.com/news/2026/8/18/general-louisiana-tech-ulm-introduce-radiance-technologies-i-20-showdown-rivalry-series" }],
    },
    women: {
      schoolSlugs: ["louisiana-tech", "louisiana-monroe"],
      body: [
        "Women’s basketball also counts toward the I-20 Showdown. Louisiana Tech announced meetings in Monroe and Ruston for its first season back in the Sun Belt in 2026–27.",
        "Make the trip with someone who can show you one of the courts. On the next visit, switch who chooses the place to meet and who gets to point out the best view.",
      ],
      sources: [
        { label: "Louisiana Tech Athletics · Includes the women’s basketball series", href: "https://latechsports.com/news/2026/8/18/general-louisiana-tech-ulm-introduce-radiance-technologies-i-20-showdown-rivalry-series" },
        { label: "Louisiana Tech Athletics · Women’s rivalry games in Monroe and Ruston", href: "https://latechsports.com/news/2026/8/6/louisiana-tech-announces-womens-basketball-schedule" },
      ],
    },
  },
  "odu-jmu": {
    men: {
      schoolSlugs: ["james-madison", "old-dominion"],
      body: [
        "Old Dominion’s Royal Rivalry results include men’s basketball. The all-sports challenge gives Monarchs and Dukes supporters a winter reason to make the trip between Norfolk and Harrisonburg.",
        "Ask somebody who knows the home court how they’d guide a visiting friend in. Give the person who usually watches the other team a chance to describe what the same series looks like from their own seats.",
      ],
      sources: [{ label: "Old Dominion Athletics · Royal Rivalry men’s basketball results", href: "https://odusports.com/the-townebank-royal-rivalry" }],
    },
    women: {
      schoolSlugs: ["james-madison"],
      body: [
        "James Madison put the Royal Rivalry on its 2026–27 women’s basketball calendar for Old Dominion’s January visit. The Dukes announced plans to display the trophy before the game and welcome women’s basketball alumni back to Harrisonburg.",
        "Ask a first-time visitor what they want to know about the trophy, then give a Monarchs supporter a chance to describe a home game in Norfolk. Each campus gives the women’s matchup its own crowd and a different walk to the court.",
      ],
      sources: [{ label: "James Madison Athletics · Women’s Royal Rivalry and trophy plans", href: "https://jmusports.com/news/2026/10/30/james-madison-athletics-announces-its-full-promotional-schedule-for-the-2026-27-womens-basketball-season" }],
    },
  },
  "georgia-grown-bowl": {
    men: {
      schoolSlugs: ["georgia-southern"],
      body: [
        "Georgia Southern and Georgia State announced a multi-sport rivalry series in 2015, a year after the schools returned to a shared conference. The men’s basketball teams were part of it. Fans who make the trip between Statesboro and Atlanta can get to know two basketball crowds in the same state.",
        "Ask someone who has seen the Eagles in Statesboro and the Panthers in Atlanta which route they would show a visitor first. Leave room for someone who knows the other building to tell their own version of the trip.",
      ],
      sources: [{ label: "Georgia Southern Athletics · The multi-sport Georgia Southern–Georgia State rivalry", href: "https://gseagles.com/news/2015/10/1/BSB_1001154200" }],
    },
    women: {
      schoolSlugs: ["georgia-southern"],
      body: [
        "The 2015 Georgia Southern–Georgia State rivalry announcement included women’s basketball. The schools put the series together to recognize competition in several sports as well as academics and service, giving the Eagles and Panthers more than one way to share a date on the calendar.",
        "Bring a young fan to see the women when the schedules allow. Let a person who knows the home team explain the walk in, then ask a visitor what their group would see first in the other building.",
      ],
      sources: [{ label: "Georgia Southern Athletics · Announces series with women’s basketball", href: "https://gseagles.com/news/2015/10/1/BSB_1001154200" }],
    },
  },
  "appstate-georgia-southern": {
    men: {
      schoolSlugs: ["appalachian-state"],
      body: [
        "App State called Georgia Southern a rival when the men traveled to Statesboro in February 2026. The move from a fall football visit to a winter game gives fans another reason to learn where the Eagles and Mountaineers meet on campus.",
        "Ask a home fan what they would point out from a seat in the Hill Convocation Center or in the Holmes Center. When you make the other trip, let a person who usually watches the host team choose where to meet. There’s room in a familiar rivalry to learn a new walk.",
      ],
      sources: [{ label: "App State Athletics · Men’s basketball rivalry in Statesboro", href: "https://appstatesports.com/news/2026/2/10/mens-basketball-game-day-primer-app-state-hits-the-road-to-square-off-with-rival-georgia-southern.aspx" }],
    },
  },
  "i4-rivalry": {
    men: {
      schoolSlugs: ["usf", "ucf"],
      body: [
        "South Florida visited UCF in Orlando in February 2023 for a men’s basketball chapter of the War on I-4. Both were American Conference members at the time. A Florida basketball fan who knew the two campuses from football could follow a familiar route and spend the evening in a different kind of crowd.",
        "The schools later moved into different leagues. Ask someone who remembers those conference games which direction they usually drove and whom they went to see. An hour in another school’s seats can be as much a part of the memory as anything the scoreboard says.",
      ],
      sources: [{ label: "South Florida Athletics · Men’s War on I-4 in Orlando", href: "https://gousfbulls.com/news/2023/2/23/mens-basketball-usf-mens-basketball-sweeps-war-on-i-4-series-at-ucf" }],
    },
    women: {
      schoolSlugs: ["usf", "ucf"],
      body: [
        "The South Florida women hosted UCF at the Yuengling Center in February 2022 for their own War on I-4 game. The official series announced in 2016 gave several sports a place in the rivalry. For basketball families, that meant another chance to follow the Knights and Bulls between Orlando and Tampa.",
        "A fan who was there can tell you what the women’s game felt like in that room. Ask what they heard from the next row, or whether they knew someone on the other side of the rivalry. Give a UCF fan a chance to describe a similar trip from their side of the interstate.",
      ],
      sources: [
        { label: "South Florida Athletics · Women’s War on I-4 in Tampa", href: "https://gousfbulls.com/news/2022/2/13/womens-basketball-south-florida-falls-to-central-florida-in-war-on-i-4" },
        { label: "South Florida Athletics · Official multi-sport rivalry announcement", href: "https://gousfbulls.com/news/2016/9/21/211180079" },
      ],
    },
  },
  "battle-for-the-bell": {
    men: {
      schoolSlugs: ["tulane", ...(hasBasketballCoverage("southern-mississippi") ? ["southern-mississippi"] : [])],
      body: [
        "Tulane called its January 2006 men’s basketball trip to Southern Miss another chapter in a longtime rivalry. Both teams were in Conference USA then. The Green Wave made another visit to Hattiesburg in December 2026, giving basketball fans a new date to follow after the schools moved to different conferences.",
        "If you’re seeing the schools meet on the court for the first time, take a little time with the people who know the building. Ask a Golden Eagles fan what they’d point out at home and give a Green Wave fan a chance to describe the Uptown walk to Fogelman Arena. The teams can share a trip on the basketball calendar as well as a history on the football field.",
      ],
      sources: [
        { label: "Tulane Athletics · Men’s rivalry history", href: "https://tulanegreenwave.com/news/2006/1/10/Tulane_Men_Open_Conference_Slate_on_Wednesday" },
        { label: "Tulane Athletics · December 2026 men’s game in Hattiesburg", href: "https://tulanegreenwave.com/game-center/23596" },
      ],
    },
  },
  "battle-for-the-bones": {
    men: {
      schoolSlugs: ["memphis"],
      body: [
        "Memphis and UAB renewed their men’s basketball rivalry in 2019 after stretches in different conferences. Gene Bartow helped start UAB athletics after coaching men’s basketball at Memphis, so a fan can tell part of the two schools’ history by following the same person from one campus to the other.",
        "UAB’s 2026 preview still described the game as a rivalry. If you’re taking the trip between Birmingham and Memphis, ask a supporter of the home team where they go to meet friends before a game. The basketball visit gives you another way to get to know a school you may first have seen across a football field.",
      ],
      sources: [
        { label: "Memphis Athletics · Men’s rivalry history and Gene Bartow", href: "https://gotigersgo.com/news/2019/12/6/mens-basketball-tigers-blazers-renew-longstanding-basketball-rivalry" },
        { label: "UAB Athletics · 2026 men’s Memphis preview", href: "https://uabsports.com/news/2026/2/4/mens-basketball-uab-mens-basketball-preview-memphis" },
      ],
    },
  },
  "cy-hawk": {
    men: {
      schoolSlugs: ["iowa-state", "iowa"],
      body: [
        "Iowa State described its December 2026 visit to Iowa City as part of the Iowa Corn Cy-Hawk Series. A winter date gives fans who’ve seen the schools meet on a football field another way to experience the visits. Start with the crowd at Carver-Hawkeye Arena and ask an Iowa State fan what they would show you on the return trip to Hilton.",
        "A pair of friends can tell each other where they usually meet before going inside. If you’re seeing the men at the other campus, ask your host which detail from their seat they would point out first. The same rivalry can give both of you a different story to tell about a game.",
      ],
      sources: [
        { label: "Iowa State Athletics · 2026 men’s Cy-Hawk game in Iowa City", href: "https://cyclones.com/news/2026/12/9/mens-basketball-primer-iowa-state-at-iowa" },
      ],
    },
    women: {
      schoolSlugs: ["iowa-state", "iowa"],
      body: [
        "The Iowa State women also traveled to Iowa City for the annual Cy-Hawk game in December 2026. For a fan of the Cyclones, a first trip to Carver can start with what feels familiar from Hilton and give them something new to notice once the players come out.",
        "Give a friend who knows the Hawkeyes a chance to choose where to meet and tell you what they hope to see. In Ames, return the invitation. A child watching the women for the first time may remember what somebody in the next seat showed them well after they’ve forgotten which school was at home.",
      ],
      sources: [
        { label: "Iowa State Athletics · 2026 women’s Cy-Hawk matchup", href: "https://cyclones.com/news/2026/12/8/womens-basketball-primer-iowa-state-at-no-8-iowa" },
      ],
    },
  },
  "bedlam": {
    men: {
      schoolSlugs: ["oklahoma-state", "oklahoma"],
      body: [
        "Oklahoma State announced a December 2026 Bedlam basketball doubleheader at Paycom Center in Oklahoma City. The men follow the women on the schedule, giving families a way to see both sets of teams without making a second trip between Stillwater and Norman.",
        "If you remember following the men at a campus site, see what stays familiar when both sets of fans have to find new seats. A visitor can trade a story about the sound of the crowd at Gallagher-Iba or a good view at Lloyd Noble without expecting the neutral building to feel the same.",
      ],
      sources: [
        { label: "Oklahoma State Athletics · Bedlam hoops doubleheader", href: "https://okstate.com/news/2026/7/24/cowboy-basketball-bedlam-hoops-doubleheader-set-for-paycom-center-presale-begins-july-27" },
      ],
    },
    women: {
      schoolSlugs: ["oklahoma-state", "oklahoma"],
      body: [
        "The Cowgirls and Sooners were scheduled to open the December 2026 Bedlam doubleheader in Oklahoma City. A person who usually sees one of the women’s teams at home can use the neutral date to get together with somebody who makes a different regular trip to basketball.",
        "Ask what they’d show a visitor at their own home game, then let a young fan tell both sides what they saw once the women start moving down the floor. A doubleheader gives everyone another game to see. It also gives the women their own place on a rivalry day worth putting on the calendar.",
      ],
      sources: [
        { label: "Oklahoma State Athletics · Women’s Bedlam at Paycom Center", href: "https://okstate.com/news/2026/12/10/cowgirl-basketball-renews-rivalry-with-no-21-21-oklahoma-at-paycom-center-in-okc" },
      ],
    },
  },
  "backyard-brawl": {
    men: {
      schoolSlugs: ["west-virginia", "pittsburgh"],
      body: [
        "The West Virginia men traveled to downtown Pittsburgh for the 2026 Backyard Brawl at PPG Paints Arena. West Virginia dates the basketball series to 1906. A game in a different Pittsburgh building gives longtime travelers another walk to learn before they arrive to see a familiar opponent.",
        "If you know the matchup from either campus, ask a visitor what they first remember about finding a seat at their home court. Somebody can tell you where they used to meet in Morgantown. A Pitt fan has their own path to explain. Share both stories while everybody’s finding a place in the room.",
      ],
      sources: [
        { label: "West Virginia Athletics · Men’s Backyard Brawl and series history", href: "https://wvusports.com/news/2026/6/18/mens-basketball-wvu-to-play-pitt-at-ppg-paints-arena" },
      ],
    },
    women: {
      schoolSlugs: ["west-virginia", "pittsburgh"],
      body: [
        "West Virginia called its November 2024 women’s game with Pitt at the Morgantown Coliseum the Backyard Brawl. A fan who usually hears that name in the fall can see a women’s basketball version when the schedules give them a chance. The two teams offer another familiar opponent for friends who follow different campuses.",
        "Before tipoff, give the youngest person in your row a chance to choose a player to watch. Let the person wearing the other colors tell you what they saw in the same stretch of play. More than one view of the game can give a family a reason to put the next visit on their calendar.",
      ],
      sources: [
        { label: "West Virginia Athletics · Women’s Backyard Brawl in Morgantown", href: "https://wvusports.com/news/2024/11/12/womens-basketball-west-virginia-wins-seventh-straight-backyard-brawl" },
      ],
    },
  },
  "bayou-bucket": {
    men: {
      schoolSlugs: ["houston"],
      body: [
        "Rice welcomed crosstown rival Houston to Tudor Fieldhouse for a men’s basketball game in November 2019. The two campuses give somebody who knows the football trophy another reason to take a basketball trip across the city when the schedules meet.",
        "Ask the visiting fan how they would show you around their own basketball home. If you get to see the Cougars at Fertitta and the Owls at Tudor, each friend can choose where you’ll meet and what to look for from the stands before the first pass.",
      ],
      sources: [{ label: "Rice Athletics · Houston men’s crosstown visit", href: "https://riceowls.com/news/2019/11/18/mens-basketball-mens-hoops-welcomes-crosstown-rival-houston-to-tudor-fieldhouse" }],
    },
    women: {
      schoolSlugs: ["houston", "rice"],
      body: [
        "When Rice brought its annual Schoolhouse Mania game to Tudor Fieldhouse in December 2026, the visiting team came from across Houston. The Owls called the Cougars their crosstown rival in the announcement. The Friday morning start put a local matchup in front of a crowd that included Houston-area schoolchildren.",
        "A young fan seeing the women play can learn about both campuses in one room. Ask an Owls supporter what they would show somebody coming to Tudor for the first time. Let the Cougars fan describe a visit to Fertitta Center. When the game comes to the other end of town, you’ll already have somebody’s directions.",
      ],
      sources: [{ label: "Rice Athletics · Schoolhouse Mania against crosstown rival Houston", href: "https://riceowls.com/news/2026/12/10/womens-basketball-owls-host-houston-on-schoolhouse-mania-day" }],
    },
  },
  "territorial-cup": {
    men: {
      schoolSlugs: ["arizona", "arizona-state"],
      body: [
        "Arizona State called its January 2026 men’s trip to Tucson the first rivalry round of the season. Arizona’s McKale floor already carried a piece of that history. The school announced the first naming of the court for Lute Olson after an Arizona State game in 2000, and added Bobbi Olson’s name the following year.",
        "If the game takes you to Tempe, ask a Sun Devil fan how they find their way to Desert Financial Arena. Let a Wildcat fan return the favor in Tucson. You can learn both walks from someone who knows where they like to meet before seeing what the next meeting adds to their story.",
      ],
      sources: [
        { label: "Arizona State Athletics · January 2026 men’s rivalry game", href: "https://thesundevils.com/news/2026/01/13/rivalry-round-one-mens-basketball-takes-on-arizona-in-tucson" },
        { label: "Arizona Athletics · McKale and the Olson Court names", href: "https://arizonawildcats.com/documents/download/2026/11/10/Game_Program__NAU.pdf#page=7" },
      ],
    },
    women: {
      schoolSlugs: ["arizona", "arizona-state"],
      body: [
        "Arizona State’s student publication has invited fans to see the women meet Arizona as part of a basketball rivalry week in Tempe. The two school names give a family another way to see the in-state matchup, with a different home crowd and a different seat from the one they know for football.",
        "Before the game, find a Wildcats fan and a Sun Devils fan who can describe their regular walk to basketball. At a break, ask someone seeing the women for the first time which teammate they most want to follow. The rivalry gives them a date to start with. The women on the floor can give them their own reason to take the trip again.",
      ],
      sources: [
        { label: "Arizona State Student Life · Women’s and men’s rivalry week", href: "https://studentlife.asu.edu/sun-devil-spirit/cheer-on-the-sun-devils-as-they-take-no-pity-on-the-kitty-this-week" },
        { label: "Arizona Athletics · Women’s basketball home schedule", href: "https://arizonawildcats.com/sports/wbball/schedule/" },
      ],
    },
  },
  "missouri-kansas": {
    men: {
      schoolSlugs: ["missouri", "kansas"],
      body: [
        "Missouri and Kansas brought their men’s Border Showdown to Kansas City in December 2026. A game there gives two campus crowds a place to gather while neither group can simply follow the familiar route to its own seats.",
        "If you know the matchup from one university’s side, ask a visitor what they would show you on their own campus. They may describe where they first saw Norm Stewart Court or what a walk into Allen Fieldhouse sounds like. Each person can add a place to the story that the other hasn’t yet visited.",
      ],
      sources: [
        { label: "Missouri Athletics · Men’s Border Showdown in Kansas City", href: "https://mutigers.com/news/2026/12/05/mens-basketball-faces-no-10-kansas-in-storagemart-border-showdown" },
      ],
    },
    women: {
      schoolSlugs: ["missouri", "kansas"],
      body: [
        "Missouri’s women announced a renewal of their rivalry with Kansas in 2025. The teams scheduled the game at T-Mobile Center in Kansas City, their first regular-season meeting since 2012. A fan who had been waiting to put these names back on the same schedule could bring somebody who had never seen them play.",
        "Ask someone in your group how they first came to follow either team. A first-time spectator can hear the history and then choose a player to watch for themselves. Let them tell you what they saw after the teams take the floor.",
      ],
      sources: [
        { label: "Missouri Athletics · Women’s rivalry renewal", href: "https://mutigers.com/news/2025/06/24/womens-basketball-to-renew-rivalry-with-kansas" },
      ],
    },
  },
  "red-river-rivalry": {
    men: {
      schoolSlugs: ["oklahoma", "texas"],
      body: [
        "Oklahoma hosted the men’s Red River Rivalry at Lloyd Noble Center in January 2026. Texas reported on the return in Austin to close the regular season. The basketball matchup gives someone who follows the football rivalry a reason to learn a winter walk in each college town.",
        "On a trip to Norman, ask a Sooners fan where they like to meet. At Moody Center, give a Longhorn the same chance. The people on each side can trade notes about what they first heard or saw as soon as the other team stepped onto the floor.",
      ],
      sources: [
        { label: "Oklahoma Athletics · Men’s rivalry at Lloyd Noble", href: "https://soonersports.com/news/2026/1/30/mens-basketball-red-river-on-hardwood-hits-norman-on-saturday-afternoon" },
        { label: "Texas Athletics · Return men’s game at Moody", href: "https://texaslonghorns.com/news/2026/3/10/forty-acres-insider-march-10" },
      ],
    },
    women: {
      schoolSlugs: ["oklahoma", "texas"],
      body: [
        "Texas has described its women’s basketball meetings with Oklahoma as the Red River Rivalry. Its account of a 2023 game at Moody Center remembered how many students came to see the Longhorns in the new building. Oklahoma’s schedule places a 2026–27 meeting in Norman.",
        "A family can follow two teams on this trip. Let the person who knows the host arena show the visitor where they like to sit. At the break, ask which player they would keep an eye on if they had never seen the other team before. The matchup gives both sides a reason to pay attention.",
      ],
      sources: [
        { label: "Texas Athletics · Women’s Red River game at Moody", href: "https://texaslonghorns.com/news/2023/1/27/moody-center-gives-texas-womens-basketball-home-court-advantage" },
        { label: "Oklahoma Athletics · Women’s 2026–27 home opponents", href: "https://soonersports.com/news/2026/6/16/sec-announces-womens-basketball-home-and-away-matchups" },
      ],
    },
  },
  "lone-star-showdown": {
    men: {
      schoolSlugs: ["texas", "texas-am"],
      body: [
        "Texas hosted Texas A&M for a men’s Lone Star Showdown at Moody Center in January 2026. A person with a football memory of the matchup can follow the same people to a much smaller floor, where the students give visitors a place to look as the teams warm up.",
        "If you take the trip the other way, ask an Aggie where they would meet somebody who has never been to Reed Arena. Show them the Austin route on a later visit. The friends who make both walks can tell distinct stories about where they sat when the schools met on the court.",
      ],
      sources: [
        { label: "Texas Athletics · Men’s Lone Star Showdown at Moody", href: "https://texaslonghorns.com/news/2026/1/16/mens-basketball-preview-texas-am-cotton-holdings-lone-star-showdown" },
      ],
    },
    women: {
      schoolSlugs: ["texas", "texas-am"],
      body: [
        "Texas A&M also called its January 2026 women’s trip to Moody Center a Lone Star Showdown. That gives fans in both colors another chance to make an invitation around a matchup they may already know from elsewhere.",
        "If the date brings you to Austin, ask a Longhorn which part of the arena they would point out to a visitor. If you’re heading to Reed, let the Aggie describe their favorite part of that walk instead. A young fan can start with the directions and choose a player they’ll want to go back and see.",
      ],
      sources: [
        { label: "Texas A&M Athletics · Women’s Lone Star Showdown", href: "https://12thman.com/news/2026/01/18/womens-hoops-falls-at-no-4-texas" },
      ],
    },
  },
  "florida-georgia": {
    men: {
      schoolSlugs: ["florida", "georgia"],
      body: [
        "Florida’s men’s basketball opponent history lists a Georgia meeting in February 1926. A century later, Florida visited a sold-out Stegeman Coliseum in February 2026. Fans who know the football game can see what the same school names sound like in Athens with a roof overhead.",
        "If the matchup takes you to Gainesville another year, ask a Florida fan what they call the arena when they meet a friend. In Athens, let somebody who knows Stegeman pick a place to start the walk. The men give each fan a place to be a host and another arena to get to know without taking sides any less seriously.",
      ],
      sources: [
        { label: "Florida Athletics · Men’s opponent history", href: "https://floridagators.com/sports/mens-basketball/opponent-history/university-of-georgia/23" },
        { label: "Florida Athletics · 2026 men’s rivalry game at Stegeman", href: "https://floridagators.com/news/2026/2/11/mens-basketball-florida-at-georgia-feb-11-2026" },
      ],
    },
  },
  "golden-egg": {
    men: {
      schoolSlugs: ["mississippi-state", "ole-miss"],
      body: [
        "Mississippi State welcomed Ole Miss to Humphrey Coliseum for a January 2026 men’s rivalry game. A winter trip to the Hump gives somebody who knows the football matchup a chance to hear each group from inside a basketball room.",
        "For a visit to Oxford, ask an Ole Miss fan what they first looked for when they went to the Pavilion. In Starkville, ask somebody who uses the Hump nickname to show you how they find the floor. The teams give friends on different sides a reason to trade those invitations.",
      ],
      sources: [{ label: "Mississippi State Athletics · 2026 men’s rivalry meeting at the Hump", href: "https://hailstate.com/news/2026/1/17/mens-basketball-postgame-notes-state-vs-ole-miss" }],
    },
    women: {
      schoolSlugs: ["mississippi-state", "ole-miss"],
      body: [
        "Ole Miss hosted Mississippi State at SJB Pavilion in January 2026 and introduced the women’s game as a meeting of two Mississippi rivals. The programs were playing one another by January 1975. That gives longtime fans different years to think back on when a young spectator asks them when they first saw the matchup.",
        "If you come with somebody who follows the other team, see if they’d like to show you their home court on a different date. Give each person a chance to describe where to meet and what they look for once the players come out. You can both learn something about the same rivalry from a seat on the other side.",
      ],
      sources: [
        { label: "Ole Miss Athletics · 2026 women’s Magnolia State matchup", href: "https://olemisssports.com/news/2026/1/9/womens-basketball-womens-basketball-hosts-mississippi-state-in-magnolia-state-matchup" },
        { label: "Ole Miss Athletics · Women’s series history", href: "https://olemisssports.com/sports/womens-basketball/opponent-history/mississippi-state-university/73?path=wbball" },
      ],
    },
  },
  "iron-bowl": {
    men: {
      schoolSlugs: ["alabama", "auburn"],
      body: [
        "Alabama welcomed rival Auburn to Coleman Coliseum on its 2026 men’s Senior Night. The teams also announced a 2026 exhibition in Birmingham and league meetings back on campus. That gives people who grew up watching the rivalry in autumn a reason to learn what fans look for in more than one basketball building.",
        "At Auburn, ask a host to point out the Jungle at Neville Arena. At Alabama, give the person from Tuscaloosa the chance to tell you when they learned to call Coleman the Plaid Palace. Both fans can go home with a new detail to look for when they make the other trip.",
      ],
      sources: [
        { label: "Alabama Athletics · Men’s Auburn rivalry game", href: "https://rolltide.com/news/2026/3/7/mens-basketball-no-16-16-alabama-defeats-auburn-96-84-to-sweep-season-series" },
        { label: "Auburn Athletics · Birmingham exhibition and conference meetings", href: "https://auburntigers.com/news/2026/08/26/auburn-and-alabama-to-meet-in-exhibition-contest-in-birmingham-1" },
      ],
    },
  },
  "governors-cup-kentucky-louisville": {
    men: {
      schoolSlugs: ["kentucky", "louisville"],
      body: [
        "Kentucky has described Louisville as an intrastate men’s basketball rival. A visit to Rupp gives people who know the football matchup a chance to see the same two schools through the customs of a basketball crowd. For a return visit in Louisville, let a Cardinals fan show you the part of town they’ve come to associate with the game.",
        "If a friend on the other side has never seen your team at home, have them choose one thing to look at from the seats. At the next break ask what they noticed first. You might get a more specific answer about the room than either of you usually has time for when you’re both following the ball.",
      ],
      sources: [
        { label: "Kentucky Athletics · Men’s Kentucky–Louisville rivalry", href: "https://ukathletics.com/news/2017/12/30/mens-basketball-cats-out-to-prove-progress-in-sec-opener/" },
      ],
    },
    women: {
      schoolSlugs: ["kentucky", "louisville"],
      body: [
        "Louisville called its December 2026 women’s visit to Lexington the Battle of the Bluegrass. That game was at Rupp Arena, giving fans a good reason to check the listed venue when they choose a date for the Kentucky women. The two programs’ history also gives a family a reason to follow the matchup back to Louisville.",
        "A visit can start with two invitations. Ask a Kentucky fan where they like to meet in Lexington and let a Louisville fan offer the same help on the return trip. If you’re bringing a young spectator, give them a chance to say which player they’ll look for again, even if she plays for the other side.",
      ],
      sources: [
        { label: "Louisville Athletics · Women’s Battle of the Bluegrass", href: "https://gocards.com/news/2026/12/8/womens-basketball-no-5-louisville-travels-to-no-11-8-kentucky-for-battle-of-the-bluegrass" },
      ],
    },
  },
  "tennessee-vandy": {
    men: {
      schoolSlugs: ["tennessee", "vanderbilt"],
      body: [
        "Vanderbilt welcomed Tennessee to a sold-out Memorial Gymnasium in February 2026. The benches at the ends give someone from Knoxville an immediate detail to look for. When Vanderbilt visits Tennessee, let a Volunteers fan describe what they look for on the walk into Food City Center.",
        "A pair of relatives who follow different sides can trade invitations. Each gets to be the person who knows where to go and which part of the crowd is easiest to hear from the seats. Give the visitor room to decide which detail they’ll want to remember after the teams have gone home.",
      ],
      sources: [
        { label: "Vanderbilt Athletics · Tennessee men’s visit to Memorial", href: "https://vucommodores.com/news/2026/02/20/dores-and-vols-meet-saturday" },
      ],
    },
    women: {
      schoolSlugs: ["tennessee", "vanderbilt"],
      body: [
        "Vanderbilt remembers a January 1985 game at Memorial as its first women’s basketball win over Tennessee. That memory belongs to a longer in-state rivalry and gives someone at a current game a reason to ask fans from both programs when they first made the trip.",
        "A visitor to Nashville can find the benches behind the baskets. A visitor headed to Knoxville can ask a Lady Vols fan to show them the approach to the arena. Once the ball goes up, give the current teams a little time to show you what the next generation might remember about sitting in the same room.",
      ],
      sources: [
        { label: "Vanderbilt Athletics · Women’s rivalry in Memorial history", href: "https://vucommodores.com/news/2012/02/29/60-moments-at-memorial-gym-37-48-2" },
      ],
    },
  },
  "victory-bell-usc-ucla": {
    men: {
      schoolSlugs: ["usc", "ucla"],
      body: [
        "In 2026 the USC and UCLA men met at Pauley Pavilion in February and at Galen Center in March. Fans could follow the same matchup from Westwood to USC’s campus and hear how two different student crowds react when someone wearing familiar visiting colors comes through the door.",
        "If you’ve only made one of the trips, ask an opposing fan what they’d point out first about their arena. Let them tell you how they know when it’s time to look up from the court and listen. When it’s your turn to host, find a place to meet and tell them where you’ve been watching from all these years.",
      ],
      sources: [
        { label: "USC Athletics · Men’s rivalry visit to Pauley", href: "https://usctrojans.com/news/2026/2/23/mens-basketball-usc-mens-basketball-faces-crosstown-rival-ucla" },
        { label: "USC Athletics · Men’s home meeting at Galen", href: "https://usctrojans.com/news/2026/3/7/usc-mens-basketball-drops-regular-season-finale-to-ucla" },
      ],
    },
    women: {
      schoolSlugs: ["usc", "ucla"],
      body: [
        "The 2026–27 UCLA women’s conference schedule includes two games against rival USC. Pauley Pavilion and Galen Center give longtime fans two sets of players’ names to look for and two ways to pass along a story about the city’s women’s basketball history.",
        "Take somebody who has only seen one side of the matchup and find time to make both visits if you can. At Galen, ask a Trojan fan about the jerseys retired for Cheryl Miller and Lisa Leslie. At Pauley, let a Bruin describe the women’s teams they remember. Then ask the newest visitor what impressed them about the players who are there now.",
      ],
      sources: [
        { label: "UCLA Athletics · Women’s crosstown home-and-home", href: "https://uclabruins.com/news/2026/09/16/big-ten-announces-2026-27-womens-basketball-conference-schedule" },
        { label: "USC Athletics · Women’s basketball jersey ceremony", href: "https://usctrojans.com/news/2006/10/17/USC_To_Retire_Jerseys_For_Cheryl_Miller_And_Lisa_Leslie" },
      ],
    },
  },
  "oregon-state-rivalry": {
    men: {
      schoolSlugs: ["oregon", "oregon-state"],
      body: [
        "Oregon State dates the men’s basketball rivalry with Oregon to 1903. When the Beavers announced a 2026 meeting at Portland’s Moda Center, they gave fans who knew the two campus courts a third place to get together. People who followed the old games in Eugene or Corvallis could take the same school colors and a set of familiar stories into a different room.",
        "If you catch the matchup in any venue, ask a fan from the other campus what part of their basketball home they would show you first. Maybe they’ve been telling people where to look for the Ralph Miller Court name at Gill or how to spot the trees on the floor in Eugene. The answers give you two more places to go after the game.",
      ],
      sources: [
        { label: "Oregon State Athletics · Men’s series history", href: "https://osubeavers.com/news/2015/10/26/210453689" },
        { label: "Oregon State Athletics · Men’s meeting in Portland", href: "https://osubeavers.com/news/2026/10/16/mens-basketball-beavers-to-face-ducks-at-moda-center" },
      ],
    },
    women: {
      schoolSlugs: ["oregon", "oregon-state"],
      body: [
        "The women returned to their rivalry in Eugene in December 2025 after a year away. Oregon State announced a return game at Gill Coliseum for December 2026 and invited fans to wear orange. A home-and-home gives people who have seen only one building a good reason to visit the other.",
        "Let the friend who knows the arena take the lead on where to meet. Once you find your seats, ask which part of the court they end up watching first. The women give families on both sides a new detail to talk about each time they make the trip.",
      ],
      sources: [
        { label: "Oregon State Athletics · Women’s rivalry renewal in Eugene", href: "https://osubeavers.com/news/2025/12/2/womens-basketball-rivalry-renewed-in-eugene" },
        { label: "Oregon State Athletics · Women’s return game at Gill", href: "https://osubeavers.com/news/2026/12/9/womens-basketball-beavers-host-oregon-in-orange-out-sunday" },
      ],
    },
  },
  "apple-cup": {
    men: {
      schoolSlugs: ["washington", "washington-state"],
      body: [
        "Washington’s men’s basketball notes take the rivalry with Washington State back to a February 1910 game on the Palouse. When Washington invited the Cougars to Seattle for an exhibition in 2026, a familiar opponent gave people a reason to see winter basketball before the regular season had started.",
        "Find the student crowd when you see the men at Hec Ed or in Pullman. Ask somebody on the opposite side how they first found their seats in the building they know best. You’ll have one more way to picture a rivalry that gives the two campuses a reason to meet indoors.",
      ],
      sources: [
        { label: "Washington Athletics · Men’s series history", href: "https://gohuskies.com/documents/download/2025/11/14/2025-26_MBB_Opponent_Game_Notes_Game_Four_Washington_State.pdf#page=5" },
        { label: "Washington Athletics · 2026 men’s exhibition", href: "https://gohuskies.com/news/2026/8/25/mens-basketball-husky-hoops-announces-2026-27-non-conference-schedule" },
      ],
    },
    women: {
      schoolSlugs: ["washington", "washington-state"],
      body: [
        "Washington used the Apple Cup name when its women visited Washington State in November 2026. The basketball series gives a family that usually follows the matchup in autumn another date to check and a different route to learn once everyone reaches campus.",
        "If you can watch the women with somebody who knows the other team’s home, ask what they’d point out before tipoff. The answer may have as much to do with their usual seat or who they used to go with as it does with any game. Give them a chance to tell the rest of that story on your way out.",
      ],
      sources: [
        { label: "Washington Athletics · Women’s Apple Cup in Pullman", href: "https://gohuskies.com/game-center/25568" },
        { label: "Washington Athletics · Women’s opponent history", href: "https://gohuskies.com/sports/wbball/opponent-history/washington-state/45" },
      ],
    },
  },
  "michigan-ohio-state": {
    men: {
      schoolSlugs: ["michigan", "ohio-state"],
      body: [
        "Ohio State’s 2026–27 men’s basketball announcement put rival Michigan on the schedule in both Columbus and Ann Arbor. Two dates give fans a chance to compare how students get involved in each building. Find the Buckeye Nut House in Columbus and see where the Maize Rage has gathered when you reach Crisler.",
        "If you follow the matchup with someone who wears the other colors, give each person a home game to show the other. Start with the walk in and let your host tell you what they grew up watching. Each of you can go home with a story about how the other team’s fans experience the same winter meeting.",
      ],
      sources: [{ label: "Ohio State Athletics · 2026–27 men’s home-and-home", href: "https://ohiostatebuckeyes.com/news/2026/5/12/mens-basketball-2026-27-big-ten-single-double-play-opponents-announced" }],
    },
    women: {
      schoolSlugs: ["michigan", "ohio-state"],
      body: [
        "Ohio State also recognizes Michigan as a women’s basketball rival. Michigan’s opponent history gives fans a way to find old games, and its 2026–27 schedule lists the Buckeyes at Crisler in January. Think of someone who’d enjoy seeing how the same two names look on a women’s basketball ticket.",
        "Ask a fan from the other campus which arena visit they remember first. Someone may talk about who came with them or describe a view of the court they hadn’t seen on television. Take those details with you when you get the chance to visit. They give you something else to notice before the two teams take the floor.",
      ],
      sources: [
        { label: "Ohio State Athletics · Women’s rivalry at Ohio State", href: "https://ohiostatebuckeyes.com/news/2021/1/21/buckeyes-hand-rival-michigan-first-loss-of-the-season" },
        { label: "Michigan Athletics · January 2027 women’s matchup", href: "https://mgoblue.com/game-center/30912" },
      ],
    },
  },
  "paul-bunyans-axe": {
    men: {
      schoolSlugs: ["minnesota", "wisconsin"],
      body: [
        "Minnesota and Wisconsin count men’s basketball in their all-sports Border Battle, which dates to the 2004–05 school year. The basketball games give fans two winter landmarks to look for. You can see Minnesota on the raised court at Williams Arena, then follow the same matchup to the Kohl Center and see where the Wisconsin students found their seats.",
        "If you’ve only made one of those trips, ask a fan of the other team what they would point out on the way in. They may lead you straight to a view they like or tell you something about the name on the building. When you return the invitation, give the visitor enough time to see your arena from a place they can describe after the game.",
      ],
      sources: [
        { label: "Wisconsin Athletics · All-sports Border Battle", href: "https://uwbadgers.com/sports/2023/2/8/border-battle" },
        { label: "Minnesota Athletics · Williams Arena history", href: "https://gophersports.com/news/2006/6/27/williams_arena" },
        { label: "Wisconsin Athletics · Kohl Center", href: "https://uwbadgers.com/sports/2015/08/21/GEN_2014010135" },
      ],
    },
    women: {
      schoolSlugs: ["minnesota", "wisconsin"],
      body: [
        "Women’s basketball is part of the Minnesota–Wisconsin Border Battle, too. Minnesota’s 2026–27 opponent announcement placed Wisconsin among the teams coming to Williams Arena. A Gophers fan who has been making that walk for years can give a first-time visitor a place to meet before showing them what a raised court looks like with a game about to begin.",
        "The women also give families a reason to visit Madison when the matchup is on Wisconsin’s home schedule. Trade stories about the seats you first knew or the friend who brought you along. If a child is seeing the rivalry for the first time, give them a chance to pick the most interesting view, then ask what they noticed about the team wearing the other colors.",
      ],
      sources: [
        { label: "Wisconsin Athletics · Women’s basketball in the Border Battle", href: "https://uwbadgers.com/sports/2023/2/8/border-battle" },
        { label: "Minnesota Athletics · 2026–27 women’s home opponents", href: "https://gophersports.com/news/2026/6/8/womens-basketball-big-ten-announces-minnesotas-conference-home-and-away-opponents" },
        { label: "Wisconsin Athletics · Women’s home at the Kohl Center", href: "https://uwbadgers.com/sports/2015/08/21/GEN_2014010135" },
      ],
    },
  },
  "paul-bunyan": {
    men: {
      schoolSlugs: ["michigan", "michigan-state"],
      body: [
        "Michigan invited fans to wear maize for a 2024 men’s home game against Michigan State. If most of the people you know have met this rivalry through football, ask them what they saw the first time they went inside Crisler Center for it. A Maize Out gives somebody new to the game a way to join the crowd before they’ve learned where the students sit.",
        "The other side of the trip takes you to Breslin Center, where the Izzone cheers for the Spartan men. Give someone who knows the building the job of picking an easy place to meet. At the next game in Ann Arbor, trade roles. Each fan gets a chance to show the other what they look for when a familiar team comes to town.",
      ],
      sources: [
        { label: "Michigan Athletics · 2024 men’s rivalry Maize Out", href: "https://mgoblue.com/news/2024/2/15/mens-basketball-wolverines-crisler-set-for-maize-out-matchup-with-spartans" },
        { label: "Michigan State Athletics · The Izzone", href: "https://msuspartans.com/sports/2025/6/20/the-izzone-student-section" },
      ],
    },
    women: {
      schoolSlugs: ["michigan", "michigan-state"],
      body: [
        "Michigan’s women first sold out Crisler Center when Michigan State came to Ann Arbor in February 2017. If you know someone who was there, ask them what they remember about taking their seat. It’s a chance to hear what a familiar opponent meant to the people who had been watching the Wolverines from those rows for years.",
        "The women’s 2026–27 schedule again paired a home game with a trip to the other campus. A family that follows both teams can use those dates to learn both walks into a game. Let the person who knows Breslin show you where they meet friends, then give the fan who knows Crisler the same turn. Each crowd has a part in what the next young fan will remember about the rivalry.",
      ],
      sources: [
        { label: "Michigan Athletics · First women’s Crisler sellout", href: "https://mgoblue.com/news/2017/2/19/Record_Home_Crowd_Sees_Wolverines_Fall_to_Spartans" },
        { label: "Michigan Athletics · 2026–27 women’s home-and-home", href: "https://mgoblue.com/news/2026/9/16/womens-basketball-michigan-announces-full-2026-27-schedule" },
      ],
    },
  },
  "land-of-lincoln": {
    men: {
      schoolSlugs: ["illinois", "northwestern"],
      body: [
        "When Illinois visits Welsh-Ryan Arena, the men’s basketball rivalry gives two groups of fans a chance to compare their home courts. Northwestern has billed the matchup in Evanston as an in-state rivalry. Across the state in Champaign, the dome over State Farm Center gives the return trip its own landmark. If you’ve only seen the two schools meet on a football field, the first trip into either basketball arena gives you a whole new set of things to look for.",
        "A student section can tell you a lot about the host. At Illinois, look for the orange before the players come out. At Northwestern, arrive with enough time for somebody who knows Welsh-Ryan to point out a view they like. If you can make both trips, trade the job of showing a visiting friend where to meet. The school names on the ticket are the same. The experience of finding your row, watching the game and hearing the people around you gives each visit its own story.",
      ],
      sources: [
        { label: "Northwestern Athletics · Men’s rivalry at Welsh-Ryan", href: "https://nusports.com/news/2021/01/06/cats-return-home-for-rivalry-game-against-no-12-illinois" },
        { label: "Illinois Athletics · State Farm Center", href: "https://fightingillini.com/facilities/gies-memorial-stadium/2" },
      ],
    },
    women: {
      schoolSlugs: ["illinois", "northwestern"],
      body: [
        "Northwestern’s women’s basketball schedule for 2026–27 gave the in-state rivalry a date in Evanston and a return date in Champaign. That gives families who root for different teams a way to make a pair of invitations. Pick a game on your campus and let the other person show you the way when it’s your turn to visit. Take a younger fan along and ask them to help pick one thing to find in each building.",
        "Both programs have also welcomed school groups to home games. Those outings have their own place on the calendar, and they give kids a way into a rivalry they may follow later. A child who first saw the Wildcats at Welsh-Ryan or the Illini at State Farm Center already has a place to put the home team when somebody mentions the matchup. The next time the teams meet, ask what they would want a visiting fan to see at the court they know.",
      ],
      sources: [
        { label: "Northwestern Athletics · 2026–27 women’s conference schedule", href: "https://nusports.com/news/2026/09/16/big-ten-conference-releases-2026-27-womens-basketball-schedule" },
        { label: "Northwestern Athletics · Women’s broadcast schedule and Champaign rivalry date", href: "https://nusports.com/news/2026/10/6/northwestern-womens-basketball-announces-2026-27-tv-schedule" },
        { label: "Illinois Athletics · Women’s Field Trip Day", href: "https://fightingillini.com/sports/2022/10/6/illini-womens-basketball-field-trip-day" },
        { label: "Northwestern Athletics · Women’s Field Trip Day", href: "https://nusports.com/wbb-field-trip-day-page" },
      ],
    },
  },
  "old-oaken-bucket": {
    women: {
      schoolSlugs: ["indiana", "purdue"],
      body: [
        "Indiana and Purdue have a traveling trophy with a basketball hoop on it. The Barn Burner Trophy is a wooden plaque shaped like a barn. Indiana’s athletics traditions guide takes it back to the 1993–94 season. Look for the colors when you see a photo of it. Red and gold marks tell you which school took the trophy home on a particular date, giving a pair of basketball families different places to start telling the same story.",
        "For a fan who has only visited one side of the matchup, a game at the other school is a chance to see what people recognize in their own building. At Mackey Arena, ask a Purdue fan where they would take a visitor to get a sense of the room. At Simon Skjodt Assembly Hall, let an Indiana fan tell you where they would meet before walking in. Fans who spend time in both places come away with two ways to picture a game they used to know from only one set of seats.",
        "Check the teams’ announcements to find the designated trophy game in a season when they play twice. For 2026–27, Purdue identified the trip to Bloomington as the Barn Burner game. Both campuses still had a home date to put on the calendar. That gives friends on opposite sides a practical way to trade invitations. Each person can take a turn being the one who knows the building and where the group should meet afterward.",
        "The football teams have their own trophy, the Old Oaken Bucket. The barn and its little hoop belong to women’s basketball. If your group includes someone who grew up playing on a hoop in a driveway or against a garage, ask them how much light they had when they took their last shot of the day. Their answer can open up another way to look at what the two schools chose to put on a plaque.",
      ],
      sources: [
        { label: "Indiana Athletics · Barn Burner Trophy history", href: "https://iuhoosiers.com/sports/2018/12/14/traditions" },
        { label: "Purdue Athletics · Governor’s Cup traveling trophies", href: "https://purduesports.com/governors-cup-2026-27" },
        { label: "Purdue Athletics · 2026–27 women’s basketball matchups", href: "https://purduesports.com/news/2026/06/09/2026-27-big-ten-womens-basketball-matchups-announced" },
      ],
    },
  },
  "holy-war": {
    men: {
      schoolSlugs: ["brigham-young", "utah"],
      body: [
        "The BYU–Utah rivalry puts a familiar opponent on the floor in two very different arenas. One game can bring the student crowd together in the Marriott Center. Another can bring fans into the Huntsman Center, whose bowl has been part of Utah basketball since 1969. Compare the walk through Provo and the one through Salt Lake City, and you can tell a story about the matchup before you talk about who won.",
        "When BYU welcomed Utah to the Marriott Center in January 2026, its game notes treated the visit as a rivalry and as a conference meeting. Families who follow the matchup across sports can take a little time to get to know the basketball settings on their own. Ask a visiting fan how they would introduce you to their court. If they give you a date to come, consider taking them up on it.",
      ],
      sources: [{ label: "BYU Athletics · Utah visit to the Marriott Center, Jan. 2026", href: "https://byucougars.com/news/2026/01/23/no-13-byu-welcomes-utah-to-marriott-center-on-saturday-afternoon" }],
    },
    women: {
      schoolSlugs: ["brigham-young", "utah"],
      body: [
        "BYU’s January 2026 women’s game notes called the Utah meeting a rivalry and traced the teams’ conference relationship back through their Mountain West years. A familiar name on the schedule connects fans who know one era of the series to people who have only recently begun making time for it.",
        "A visitor can get to know both sides by following the women to their respective campus homes. An invitation to watch the game together is an easy way for relatives on opposite sides to make the trip. Pick a place to meet before tipoff, and let the person who knows that building show the others their favorite part of the walk.",
      ],
      sources: [{ label: "BYU Athletics · Women’s basketball notes for Utah, Jan. 2026", href: "https://storage.googleapis.com/byucougars-prod/2026/01/30/CRCXqWfuVoGUs6QUtN948FLgl224Zqh9sq5BhvNm.pdf#page=1" }],
    },
  },
  "sunflower-showdown": {
    men: {
      schoolSlugs: ["kansas", "kansas-state"],
      body: [
        "Kansas State calls its home basketball meeting with Kansas the Sunflower Showdown. For fans who see the two teams most often on a television, a trip to Bramlage or Allen Fieldhouse can explain what the matchup means to the people who have been making that walk for years. Listen for the parts of the crowd that recognize the visitors as soon as they enter the building.",
        "There are people who talk about this game with the same friend or relative every season. Try asking both sides where they would take a first-time visitor in their own arena. The two answers give you a start on an in-state basketball trip with room for both perspectives.",
      ],
      sources: [{ label: "Kansas State Athletics · Men’s Sunflower Showdown ticket information", href: "https://www.kstatesports.com/news/2026/10/12/mens-basketball-mens-and-womens-basketball-mini-plans-return-for-2026-27-season" }],
    },
    women: {
      schoolSlugs: ["kansas", "kansas-state"],
      body: [
        "The women’s Sunflower Showdown has its own history at Allen Fieldhouse and Bramlage. In 2005, Kansas State chose a visit from Kansas as the occasion to retire Kendra Wecker’s jersey after her final home game. A regular opponent became part of a day that Wildcats fans could remember long after the final possession.",
        "Kansas State’s notes for the February 2026 meeting describe the continuity of the series. That long run gives fans more than one kind of memory to exchange. Some will remember a ceremony. Some will think of the friend they sat with at their first game. All of them have a reason to make time to see what the teams are adding to the story now.",
      ],
      sources: [
        { label: "Kansas State Athletics · Women’s Sunflower Showdown notes, Feb. 2026", href: "https://www.kstatesports.com/news/2026/2/19/womens-basketball-dillons-sunflower-showdown-up-next-for-k-state" },
        { label: "Kansas State Athletics · Wecker jersey retirement announcement", href: "https://www.kstatesports.com/news/2005/2/16/5583dbafe4b06b726e663e4a_131478120124494418" },
      ],
    },
  },
  "big-game": {
    men: {
      schoolSlugs: ["cal", "stanford"],
      body: [
        "The Bay Area rivalry gives fans two basketball walks to learn. Start with Pete Newell Court at Haas Pavilion, where Cal promoted its Stanford visit as part of the teams’ long rivalry. Then make the trip to Maples and let a Stanford fan tell you how they would introduce you to their home court.",
        "A family that first learned the rivalry through football can find the same two school names on its basketball calendar. The names tell you who is coming. The different rooms give you two places to see how the fans welcome their own team and make room for the visitors.",
      ],
      sources: [{ label: "Cal Athletics · Stanford at Haas Pavilion", href: "https://calbears.com/news/2026/11/10/mens-basketball-acc-action-features-more-fun-themes-promotions-at-haas" }],
    },
    women: {
      schoolSlugs: ["cal", "stanford"],
      body: [
        "A Stanford Athletics account of a 2016 women’s meeting with Cal starts with fans filing into Maples shortly after the doors opened. The game also gave Stanford an occasion to reflect on National Girls and Women in Sports Day. That is a place to begin a conversation with a child who has only known a time when they could choose which women’s game to see.",
        "Try a visit to each campus if you can. One person can describe what brought them to the Cal home court. Another can tell you how they found Maples for the first time. The women on the floor give both fans a chance to add a new evening to what they remember of the rivalry.",
      ],
      sources: [{ label: "Stanford Athletics · 2016 women’s rivalry and National Girls and Women in Sports Day", href: "https://gostanford.com/news/2016/02/03/youve-come-a-long-way-1" }],
    },
  },
  "commonwealth-cup": {
    men: {
      schoolSlugs: ["virginia", "virginia-tech"],
      body: [
        "Virginia’s account of the March 2026 men’s home meeting places basketball inside the Commonwealth Clash. The same matchup gives fans a reason to learn two very different walks into a game, one to John Paul Jones Arena in Charlottesville and another to Cassell Coliseum in Blacksburg.",
        "Ask somebody who follows the other team what they would show you on your first trip to their building. They can probably name a meeting spot or tell you whose cheering to listen for while the teams warm up. The rivalry gives both of you a familiar game to put on the calendar and a way to learn another home court.",
      ],
      sources: [{ label: "Virginia Athletics · March 2026 men’s Commonwealth Clash", href: "https://virginiasports.com/news/2026/03/7/no-13-cavaliers-close-regular-season-on-triumphant-note" }],
    },
    women: {
      schoolSlugs: ["virginia", "virginia-tech"],
      body: [
        "Virginia Tech’s 2026–27 basketball guide lists the home women’s date against Virginia as a Commonwealth Clash and invites fans to take part in a whiteout. That gives someone planning to attend a chance to find out what the school is asking fans to do before they walk in.",
        "The women give a family another way to see one of Virginia’s familiar matchups. When you can, give people on each side a chance to show the other their home arena. A child seeing both crowds for the first time may be able to tell you more about the difference than a person who has watched the rivalry for years.",
      ],
      sources: [{ label: "Virginia Tech Athletics · Women’s Commonwealth Clash game-day guidance", href: "https://hokiesports.com/news/2026/10/21/virginia-tech-gameday-experience-elements-released-for-2026-27-basketball-season" }],
    },
  },
};

export function getPublishedBasketballRivalry(id: string) {
  const story = basketballRivalryStories[id];
  if (!story) return undefined;
  const men = story.men?.schoolSlugs.every(hasBasketballCoverage) ? story.men : undefined;
  const women = story.women?.schoolSlugs.every(hasBasketballCoverage) ? story.women : undefined;
  return men || women ? { ...(men && { men }), ...(women && { women }) } : undefined;
}

export const tennesseeUconnRivalry = {
  id: "tennessee-uconn-womens-basketball",
  title: "Tennessee–UConn",
  deck: "Two women’s basketball communities learned to circle the same date.",
  body: [
    "Some college rivalries begin with two campuses an easy drive apart. Tennessee and Connecticut helped build one that made people mark the calendar from much farther away. A Lady Vols fan in Knoxville and a Huskies fan in Storrs could each look at the same date and think about who they were going to watch with. The distance gave the game room to become a shared occasion for people well beyond either campus.",
    "Tennessee’s account of the series takes the meeting back to 1995, when Pat Summitt and Geno Auriemma were coaching the teams. What makes their place in this story enduring is the attention the games drew to both teams and to the women’s game. A child hearing about the series now can ask a fan who watched it then where they saw it and what made them want to come back for the next meeting.",
    "Take those stories along if you visit one of the home courts. In Knoxville you can pause at Pat Summitt Plaza on the way to the arena. In Storrs you can look for UConn’s Huskies of Honor at Gampel Pavilion, where the school recognizes people from the men’s and women’s games. You do not have to find this particular opponent on the schedule to understand why each community has so much to tell you about the same game.",
    "When the teams do meet, make some space for a person who sees it differently. Ask what first made them choose their team and give them time to answer. You may both turn out to remember a person who taught you to watch, or a night when your whole group found seats together. Years later, that can be the story somebody asks you to tell as you sit down to watch the next game.",
  ],
  sources: [
    { label: "Tennessee Athletics · Women’s series notes, Jan. 2026", href: "https://utsports.com/news/2026/1/30/womens-basketball-wbb-preview-15-15-lady-vols-at-1-1-uconn" },
    { label: "Tennessee Athletics · Pat Summitt Plaza", href: "https://utsports.com/news/2013/6/26/UT_Announces_Pat_Summitt_Plaza" },
    { label: "UConn Athletics · Huskies of Honor", href: "https://uconnhuskies.com/honors/huskies-of-honor" },
  ],
};
