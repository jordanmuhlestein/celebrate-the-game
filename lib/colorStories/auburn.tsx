import type { SchoolColorStory } from "../schoolColorStories";

export const auburnColorStory: SchoolColorStory = {
  schoolSlug: "auburn",
  kicker: "Auburn University / The Story Behind the Colors",
  title: "Auburn’s Orange and Blue Were Out on the Street",
  deck: "An 1894 student newspaper remembered a football defeat—and the colors that let visiting fans recognize one another.",
  profileTeaser: {
    introduction: "An Auburn student paper once reported that orange and blue were easy to spot on the streets of Montgomery. Its first issue preserved a scene where the colors mattered even though the team lost.",
    href: "/schools/auburn/colors",
    linkText: "Discover the story behind the colors",
  },
  relatedSchoolSlugs: ["alabama","florida","georgia"],
  milestones: [
    {date:"1892",label:"Auburn fields its first football team; later accounts differ on the original color choice."},
    {date:"1894",label:"The first Orange and Blue describes supporters wearing team colors in Montgomery."},
    {date:"1922",label:"The student newspaper takes the name The Plainsman."},
    {date:"1949",label:"A commencement program celebrates orange and blue in the alma mater."}
  ],
  sections: [
    {
      id: "a-crowd-before-kickoff", marker: "1894", title: "A Crowd Before Kickoff",
      paragraphs: [
        <>
          {"The first issue of Auburn’s student newspaper opened with a headline that no football fan wants to see: Our Defeat. Vanderbilt had beaten Auburn in Montgomery. Yet the writer remembered something more enduring than the score. Supporters had gathered around the two teams’ hotels, discussing the coming game, and orange-and-blue colors stood out on the streets. Vanderbilt’s gold and black had a place in the scene, too. A stranger could have guessed who everyone had come to cheer for before the game began."}{" "}
          <a href="https://content.lib.auburn.edu/digital/collection/orangeblue/id/25/">1894 Orange and Blue</a>
        </>,
        <>
          {"Printed above the report, across the page, was the paper’s own title: The Orange and Blue. The surviving issue is a black-and-white scan, but its masthead still tells us what mattered. Fans wore two colors to recognize one another, and students put the same two colors into the name of something they made together."}{" "}
          <a href="https://content.lib.auburn.edu/digital/collection/orangeblue/id/25/">1894 Orange and Blue</a>
        </>,
      ],
    },
    {
      id: "who-picked-them", marker: "1892", title: "Who Picked Them?",
      paragraphs: [
        <>
          {"Auburn Athletics preserves two stories about the decision before the first football game against Georgia in 1892. In one, a woman remembered as Miss Allie put an orange A on a navy sweater and persuaded coach George Petrie to embrace the pair. In another, Petrie settled on the colors after a reporter asked what the team would call its own. The stories agree that the choice mattered but leave its exact circumstances unsettled."}{" "}
          <a href="https://auburntigers.com/traditions-about-auburn">Auburn Athletics traditions</a>
        </>,
        <>
          {"Petrie had attended the University of Virginia, which dates its own orange-and-blue selection to 1888—after he completed his degree there. He might have learned of its colors later, but the record does not establish how the ideas traveled. The 1894 student paper offers something firmer: two years later, orange and blue were already familiar enough to identify Auburn supporters in a crowd."}{" "}
          <a href="https://news.virginia.edu/content/why-does-uva-wear-orange-and-blue">University of Virginia history</a>{" · "}<a href="https://content.lib.auburn.edu/digital/collection/orangeblue/id/25/">1894 Orange and Blue</a>
        </>,
      ],
    },
    {
      id: "colors-for-leaving-too", marker: "Commencement", title: "Colors for Leaving, Too",
      paragraphs: [
        <>
          {"Students eventually renamed their paper The Plainsman, but the color pair kept showing up in campus life. An Auburn commencement program from March 1949 printed an alma mater pledging loyalty to the orange and blue. At a game, those colors told neighbors which team you supported. At graduation, they accompanied students getting ready to leave campus."}{" "}
          <a href="https://omeka.lib.auburn.edu/posters/show/8">Auburn Libraries journalism exhibit</a>{" · "}<a href="https://auburn.edu/academic/provost/commencement/archives/_assets/programs/40s/1949%20Commencement%20Program_001-compressed.pdf#page=7">1949 commencement program</a>
        </>,
        <>
          {"The fight song War Eagle carried the names into another tradition in 1955. Auburn says its melody now rings from Samford Hall’s clock tower at noon. Even a visitor without a stadium ticket can pause and listen. Modern campus guidance specifies Auburn Orange #E86100 and Auburn Blue #0B2341 for digital use; Athletics maintains separately scoped color values. None of those numbers can quite replace what the student reporter saw on the Montgomery streets."}{" "}
          <a href="https://auburn.edu/about/fight-song-alma-mater.php">Auburn songs and traditions</a>{" · "}<a href="https://ocm.auburn.edu/brand-center/_assets/pdf/ocm-aubrand-quickrefguide-feb26.pdf#page=9">Auburn brand guide</a>{" · "}<a href="https://auburntigers.com/traditions-about-auburn">Auburn Athletics traditions</a>
        </>,
      ],
    }
  ],
  sourcesIntroduction: "Selected contemporary records and institutional histories. See the CTG research dossier for further evidence and open questions.",
  sources: [
    {"publisher":"1894 Orange and Blue","title":"1894 Orange and Blue","href":"https://content.lib.auburn.edu/digital/collection/orangeblue/id/25/"},
    {"publisher":"Auburn Athletics traditions","title":"Auburn Athletics traditions","href":"https://auburntigers.com/traditions-about-auburn"},
    {"publisher":"University of Virginia history","title":"University of Virginia history","href":"https://news.virginia.edu/content/why-does-uva-wear-orange-and-blue"},
    {"publisher":"Auburn Libraries journalism exhibit","title":"Auburn Libraries journalism exhibit","href":"https://omeka.lib.auburn.edu/posters/show/8"},
    {"publisher":"1949 commencement program","title":"1949 commencement program","href":"https://auburn.edu/academic/provost/commencement/archives/_assets/programs/40s/1949%20Commencement%20Program_001-compressed.pdf#page=7"},
    {"publisher":"Auburn songs and traditions","title":"Auburn songs and traditions","href":"https://auburn.edu/about/fight-song-alma-mater.php"},
    {"publisher":"Auburn brand guide","title":"Auburn brand guide","href":"https://ocm.auburn.edu/brand-center/_assets/pdf/ocm-aubrand-quickrefguide-feb26.pdf#page=9"}
  ],
};
