import type { BasketballTeam } from "./sports";

type Source = { label: string; href: string };
type Section = { schoolSlugs: string[]; body: string[]; sources: Source[] };
export const basketballRivalryStories: Record<string, Partial<Record<BasketballTeam, Section>>> = {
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
};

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
