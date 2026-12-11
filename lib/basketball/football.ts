export const footballPilots: Record<string, {
  feature: { slug: string; title: string; deck: string };
  experience: { id: string; title: string; deck: string; venue: string; official: string; body: string[] };
}> = {
  duke: {
    feature: { slug: "duke-blue-devil-mascot", title: "Meet the Blue Devil", deck: "Get to know the mascot that gives Duke fans a familiar face on football Saturdays." },
    experience: {
      id: "duke-pregame-at-wallace-wade",
      title: "Spend the hours before kickoff at Duke",
      deck: "Take the long way to your seat and see where Blue Devils gather before football.",
      venue: "TriBULL Plaza and Brooks Field at Wallace Wade Stadium, Durham",
      official: "https://goduke.com/news/2024/8/13/duke-football-unveils-pregame-and-in-stadium-spaces",
      body: [
        "If your family is used to arriving just in time for kickoff, try giving yourselves a little more room on the clock at Duke. There is a stretch of campus between Cameron Indoor Stadium and Wallace Wade where you can get a feel for a football Saturday before you decide which direction your seats are in.",
        "Duke Athletics identified TriBULL Plaza, between Cameron and the Duke Team Store, as a pregame gathering spot when it announced changes to the football fan experience in 2024. It is a handy landmark for a group. Pick a place to meet, then decide together how long you want to spend outside the stadium. Check the details for your particular game before counting on any scheduled entertainment.",
        "A child who knows Duke mostly from basketball might recognize the name Cameron first. That makes it a good point of reference. Stand somewhere you can see where fans are headed, and follow the walk toward the football stadium. Ask what changes along the way. Somebody might notice the band or a family in a color from the other sideline. Somebody else may be occupied trying to spot the Blue Devil.",
        "If you are meeting friends who cheer for the visitor, this part of the afternoon is a good time to get together. Let them tell you what they do before a game back home. You might find out that both groups chose where to park based on how much walking time they wanted together.",
        "There will be time to watch the football when you find your section. The minutes beforehand give everybody a story to carry into it. At the end of the day, ask what was worth arriving early for. The answer might be a place you want to meet again next time, with the same people or a few new friends."
      ],
    },
  },
  "north-carolina": {
    feature: { slug: "north-carolina-rameses", title: "Meet Rameses", deck: "A ram first introduced before a football game became a familiar face for generations of Tar Heels." },
    experience: {
      id: "north-carolina-old-well-walk",
      title: "Follow the Old Well Walk",
      deck: "See the Tar Heels make their way through campus before kickoff at Kenan.",
      venue: "The Old Well and the paths toward Kenan Stadium, Chapel Hill",
      official: "https://goheels.com/news/2026/10/29/know-before-you-go-football-vs-miami",
      body: [
        "The Old Well is an easy place to pause on a walk through Chapel Hill. On football game day it can also be a place to start walking with a crowd. In its game-day information, Carolina Athletics has listed an Old Well Walk where fans can greet the team on the way toward Kenan Stadium.",
        "A 2026 game guide described the team going from the Old Well through Polk Place and around the Bell Tower. Treat that guide as an example of how the day can unfold. Find the official schedule for the game you are attending and check the start time and route before you decide where you want to stand.",
        "One family might want a spot near the beginning, with enough time for a look at the well. Another might choose a place nearer the tower so they can continue toward the stadium when the team has passed. If you are bringing someone who has never visited Chapel Hill, point out the landmarks as you go. They will have something familiar to look for when they make the same trip another day.",
        "For a kid, the walk makes the time before kickoff part of the outing. They can cheer for the team while they are still outside, then ask whoever brought them which part of campus they remember seeing on their first trip. The answers could send you on a little detour next time.",
        "Leave room along the route for people to pass, and save a hello for anyone who made the trip to cheer for the other team. If you are the visiting fan, you can take in the scene and think about the walk or gathering you would show a Tar Heel back home. Follow the crowd to Kenan when you are ready. You have already seen one reason people make a day of coming to campus."
      ],
    },
  },
};
