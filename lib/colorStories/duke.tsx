import type { SchoolColorStory } from "../schoolColorStories";

export const dukeColorStory: SchoolColorStory = {
  schoolSlug: "duke",
  kicker: "Duke University / The Story Behind the Colors",
  title: "Duke Blue, From the Headline to the Hem",
  deck: "Trinity students cheered for dark blue. A doctoral robe gave Duke a reason to define a shade for itself.",
  profileTeaser: {
    introduction: "Trinity students cheered for dark blue, and a student newspaper put Blue Devils in a headline. When Duke needed a distinctive doctoral robe, it had to decide exactly which blue it meant.",
    href: "/schools/duke/colors",
    linkText: "Meet the two Duke blues",
  },
  relatedSchoolSlugs: ["clemson","florida-state","boston-college"],
  milestones: [
    { date: "1889", label: "University Archives identifies a Trinity cheer for deep dark blue." },
    { date: "1922", label: "A Trinity Chronicle football headline uses Blue Devils." },
    { date: "1965", label: "The trustees’ Executive Committee adopts Prussian blue after a doctoral-gown study." },
    { date: "2024", label: "Many centennial graduates wear blue robes." },
  ],
  sections: [
    {
      id: "blue-in-the-graduating-class",
      marker: "Commencement",
      title: "Blue in the graduating class",
      paragraphs: [
        <>
          {"At Duke’s centennial commencement in 2024, the president pointed out something many graduates could see by looking down at their sleeves. They were wearing blue robes to mark the milestone. A school color made the anniversary visible even to people who couldn’t hear the speech. There had been a time when making a robe that said Duke had required the university to decide exactly what it meant by blue. "}
          <a href="https://president.duke.edu/2024/05/12/2024-commencement-remarks/">Duke’s 2024 commencement remarks</a>
          {" · "}
          <a href="https://library.duke.edu/rubenstein/uarchives/history/faqs">Duke University Archives on the color</a>
        </>,
      ],
    },
    {
      id: "a-blue-you-could-hear",
      marker: "Trinity College",
      title: "A blue you could hear",
      paragraphs: [
        <>
          {"In the late 1880s, students at Duke’s predecessor, Trinity College, chose dark blue as their school color, according to the University Archives. An April 1889 cheer in "}
          <em>The Trinity Archive</em>
          {", as transcribed in the university’s color history, called it the “deep dark blue.” By 1910, the archives say, blue and white often appeared together in Trinity songs and cheers. You could join in without knowing the name a fabric maker would give the shade. "}
          <a href="https://library.duke.edu/rubenstein/uarchives/history/faqs">University Archives history FAQ</a>
          {" · "}
          <a href="https://ttabvue.uspto.gov/ttabvue/ttabvue-91216062-OPP-24.pdf">Archive color history reproduced in a public filing</a>
        </>,
        <>
          {"The blue also worked in black ink. On the front page of the October 4, 1922 "}
          <em>Trinity Chronicle</em>
          {", a football headline calls the Trinity team the Blue Devils in its report on a game against Guilford. The University Archives traces the name to French soldiers known as the Blue Devils during World War I. Trinity’s newspaper had encouraged a name that would carry the school color. Here the editors put their choice to work in a game report. Readers met the new name as part of the news. "}
          <a href="https://dukelibraries.contentdm.oclc.org/digital/collection/p15957coll13/id/72666/">October 4, 1922 *Trinity Chronicle*</a>
          {" · "}
          <a href="https://library.duke.edu/rubenstein/uarchives/history/faqs">University Archives on the nickname</a>
        </>,
      ],
    },
    {
      id: "a-blue-someone-could-make",
      marker: "Academic dress",
      title: "A blue someone could make",
      paragraphs: [
        <>
          {"In 1961, Duke President J. Deryl Hart appointed a committee to develop a distinctive doctoral robe. A color that people could recognize in a cheer or a team name now had to be specified for cloth. The committee consulted fabric suppliers and examined samples. In 1965 it recommended Prussian blue to President Douglas Knight, Hart’s successor. On September 23 that year, the Executive Committee of Duke’s Board of Trustees adopted the recommendation. "}
          <a href="https://library.duke.edu/rubenstein/uarchives/history/faqs">University Archives history FAQ</a>
          {" · "}
          <a href="https://ttabvue.uspto.gov/ttabvue/ttabvue-91216062-OPP-24.pdf">Archive account citing the gown memorandum and meeting minutes</a>
        </>,
        <>
          {"Duke’s current guide gives two blues different places in the university’s life. Duke Navy Blue ("}
          <strong>#012169</strong>
          {") is its official blue and also goes by Academic Blue. Duke Royal Blue ("}
          <strong>#00539B</strong>
          {") is used in athletics, apparel and promotions. Duke Athletics lists blue and white as its team colors. The listed blue, Pantone 287, is the print reference for Duke Royal Blue. These are the shades and names visitors can look for today. "}
          <a href="https://brand.duke.edu/colors/">Duke Brand Guide</a>
          {" · "}
          <a href="https://goduke.com/sports/2019/9/5/duke-athletics-quick-facts">Duke Athletics Quick Facts</a>
        </>,
        <>
          {"Think of the next Duke blue you see as a clue to where you are. The words in an old football headline could tell you who had been on the field. The blue sleeves at commencement could tell you there was something more than an ordinary graduation to celebrate."}
        </>,
      ],
    },
  ],
  sourcesIntroduction: "Explore the archives, institutional histories and brand guides behind this story.",
  sources: [
    {
      publisher: "Duke University",
      title: "Duke’s 2024 commencement remarks",
      href: "https://president.duke.edu/2024/05/12/2024-commencement-remarks/",
    },
    {
      publisher: "Duke University Archives",
      title: "Duke University Archives on the color",
      href: "https://library.duke.edu/rubenstein/uarchives/history/faqs",
    },
    {
      publisher: "Duke University Archives, reproduced in a USPTO filing",
      title: "Archive color history reproduced in a public filing",
      href: "https://ttabvue.uspto.gov/ttabvue/ttabvue-91216062-OPP-24.pdf",
    },
    {
      publisher: "Duke University Libraries",
      title: "October 4, 1922 *Trinity Chronicle*",
      date: "October 4, 1922",
      href: "https://dukelibraries.contentdm.oclc.org/digital/collection/p15957coll13/id/72666/",
    },
    {
      publisher: "Duke University",
      title: "Duke Brand Guide",
      href: "https://brand.duke.edu/colors/",
    },
    {
      publisher: "Duke Athletics",
      title: "Duke Athletics Quick Facts",
      href: "https://goduke.com/sports/2019/9/5/duke-athletics-quick-facts",
    },
  ],
};
