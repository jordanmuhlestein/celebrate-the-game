import type { SchoolColorStory } from "../schoolColorStories";

export const clemsonColorStory: SchoolColorStory = {
  schoolSlug: "clemson",
  kicker: "Clemson University / The Story Behind the Colors",
  title: "The Friday Clemson Wears Orange",
  deck: "A last-minute change of football pants turned a familiar color into a surprise. On Fridays, Clemson makes orange an everyday invitation.",
  profileTeaser: {
    introduction: "On Senior Day in 1980, Clemson came out for warmups in white pants and returned in solid orange. Follow that surprise back to the Tigers’ earliest color stories and forward to Solid Orange Fridays.",
    href: "/schools/clemson/colors",
    linkText: "Read how Clemson wears orange",
  },
  relatedSchoolSlugs: ["florida-state","duke","boston-college"],
  milestones: [
    { date: "1896", label: "Walter Riggs coaches Clemson’s first football team. Retellings give different accounts of its colors." },
    { date: "1980", label: "Clemson Athletics remembers a switch to solid orange pants before the South Carolina game." },
    { date: "2000", label: "An Athletics feature records the names Northwestern purple and burnt orange." },
    { date: "Today", label: "Solid Orange Fridays bring the color to campus life beyond game day." },
  ],
  sections: [
    {
      id: "a-second-look-on-senior-day",
      marker: "Senior Day",
      title: "A second look on Senior Day",
      paragraphs: [
        <>
          {"Anyone watching warmups before Clemson played South Carolina on Senior Day in 1980 would have seen the Tigers in their usual white pants. When the team came back out for the game, the pants were solid orange. Clemson Athletics remembers it as a surprise that coach Danny Ford had been saving since summer. He had ordered the pants ahead of time and waited until the players were back in the locker room to make the change. The fans got to see the result all at once. "}
          <a href="https://clemsontigers.com/news/2012/10/18/football-game-program-feature-most-bizarre-occurrences-in-memorial-stadium-history">Clemson Athletics’ game-program history</a>
        </>,
        <>
          {"The switch depended on something the crowd already knew. Orange belonged to Clemson. The surprise was how much more of it there could be."}
        </>,
      ],
    },
    {
      id: "two-accounts-of-a-first-team",
      marker: "Early football",
      title: "Two accounts of a first team",
      paragraphs: [
        <>
          {"The early history is harder to pin down than one afternoon’s change of clothes. Walter Riggs coached Clemson’s first football team in 1896. The university’s family handbook tells the story through old orange-and-navy jerseys from what is now Auburn. In that telling, the orange stayed and the worn navy suggested purple. A separate Clemson Athletics history gives purple and gold as one account of Clemson’s first-game colors. Both publications put Riggs and his Auburn connection at the beginning of the football story. They leave us with different descriptions of the first team’s colors. "}
          <a href="https://media.clemson.edu/studentaffairs/website-documents/csle/family-programs/helping-you/family-handbook.pdf">Clemson’s family handbook</a>
          {" · "}
          <a href="https://clemsontigers.com/news/2011/09/14/clemson-football-game-program-feature-tiger-ties">Clemson Athletics’ “Tiger Ties”</a>
        </>,
        <>
          {"The words used for the shades changed, too. In a 2000 look back at the NC State series, Clemson Athletics called the colors Northwestern purple and burnt orange. Today the university and athletics guides specify Clemson Orange ("}
          <strong>#F56600</strong>
          {") and Regalia ("}
          <strong>#522D80</strong>
          {") for digital use. The university connects Regalia with its academic history. Purple can call up a Clemson occasion of its own, even when the orange in the stands is what first catches the eye. "}
          <a href="https://clemsontigers.com/news/2000/10/09/clemson-nc-state-series">Clemson Athletics on the NC State series</a>
          {" · "}
          <a href="https://www.clemson.edu/brand/color/">University brand colors</a>
          {" · "}
          <a href="https://storage.googleapis.com/clemsontigers-com/2018/09/Branding-Guide-RGB.pdf">Athletics branding guide</a>
        </>,
      ],
    },
    {
      id: "the-color-gets-out-of-the-stadium",
      marker: "Solid Orange",
      title: "The color gets out of the stadium",
      paragraphs: [
        <>
          {"Clemson calls its Friday tradition Solid Orange. Its invitation reaches students and alumni, faculty and staff. A shirt is enough. The person wearing it might be on the way to class or a long drive from campus. The gesture is still legible to anyone who knows the colors. "}
          <a href="https://www.clemson.edu/about/traditions.html">Clemson’s traditions</a>
        </>,
        <>
          {"On that Senior Day, the team kept the orange out of sight until it was time to take the field. On a Friday, there’s no reason to wait. If you visit for a game, try looking for Clemson Orange before you get anywhere near the stadium."}
        </>,
      ],
    },
  ],
  sourcesIntroduction: "Explore the archives, institutional histories and brand guides behind this story.",
  sources: [
    {
      publisher: "Clemson Athletics",
      title: "Clemson Athletics’ game-program history",
      date: "2012",
      href: "https://clemsontigers.com/news/2012/10/18/football-game-program-feature-most-bizarre-occurrences-in-memorial-stadium-history",
    },
    {
      publisher: "Clemson University",
      title: "Clemson’s family handbook",
      href: "https://media.clemson.edu/studentaffairs/website-documents/csle/family-programs/helping-you/family-handbook.pdf",
    },
    {
      publisher: "Clemson Athletics",
      title: "Clemson Athletics’ “Tiger Ties”",
      date: "2011",
      href: "https://clemsontigers.com/news/2011/09/14/clemson-football-game-program-feature-tiger-ties",
    },
    {
      publisher: "Clemson Athletics",
      title: "Clemson Athletics on the NC State series",
      href: "https://clemsontigers.com/news/2000/10/09/clemson-nc-state-series",
    },
    {
      publisher: "Clemson University",
      title: "University brand colors",
      href: "https://www.clemson.edu/brand/color/",
    },
    {
      publisher: "Clemson Athletics",
      title: "Athletics branding guide",
      date: "2016",
      href: "https://storage.googleapis.com/clemsontigers-com/2018/09/Branding-Guide-RGB.pdf",
    },
    {
      publisher: "Clemson University",
      title: "Clemson’s traditions",
      href: "https://www.clemson.edu/about/traditions.html",
    },
  ],
};
