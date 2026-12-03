import type { ReactNode } from "react";
import { alabamaColorStory } from "./colorStories/alabama";
import { auburnColorStory } from "./colorStories/auburn";
import { floridaColorStory } from "./colorStories/florida";
import { georgiaColorStory } from "./colorStories/georgia";
import { kentuckyColorStory } from "./colorStories/kentucky";
import { lsuColorStory } from "./colorStories/lsu";
import { oleMissColorStory } from "./colorStories/ole-miss";
import { mississippiStateColorStory } from "./colorStories/mississippi-state";
import { missouriColorStory } from "./colorStories/missouri";
import { southCarolinaColorStory } from "./colorStories/south-carolina";
import { tennesseeColorStory } from "./colorStories/tennessee";
import { vanderbiltColorStory } from "./colorStories/vanderbilt";
import { clemsonColorStory } from "./colorStories/clemson";
import { floridaStateColorStory } from "./colorStories/florida-state";
import { dukeColorStory } from "./colorStories/duke";
import { bostonCollegeColorStory } from "./colorStories/boston-college";
import { wisconsinColorStory } from "./colorStories/wisconsin";
import { washingtonColorStory } from "./colorStories/washington";
import { uscColorStory } from "./colorStories/usc";
import { uclaColorStory } from "./colorStories/ucla";
import { rutgersColorStory } from "./colorStories/rutgers";
import { purdueColorStory } from "./colorStories/purdue";
import { pennStateColorStory } from "./colorStories/penn-state";
import { oregonColorStory } from "./colorStories/oregon";
import { ohioStateColorStory } from "./colorStories/ohio-state";
import { northwesternColorStory } from "./colorStories/northwestern";
import { nebraskaColorStory } from "./colorStories/nebraska";
import { minnesotaColorStory } from "./colorStories/minnesota";
import { michiganStateColorStory } from "./colorStories/michigan-state";
import { michiganColorStory } from "./colorStories/michigan";
import { marylandColorStory } from "./colorStories/maryland";
import { iowaColorStory } from "./colorStories/iowa";
import { indianaColorStory } from "./colorStories/indiana";
import { illinoisColorStory } from "./colorStories/illinois";
import { iowaStateColorStory } from "./colorStories/iowa-state";
import { kansasStateColorStory } from "./colorStories/kansas-state";
import { kansasColorStory } from "./colorStories/kansas";
import { coloradoColorStory } from "./colorStories/colorado";
import { baylorColorStory } from "./colorStories/baylor";
import { tcuColorStory } from "./colorStories/tcu";
import { texasTechColorStory } from "./colorStories/texas-tech";
import { houstonColorStory } from "./colorStories/houston";
import { oklahomaStateColorStory } from "./colorStories/oklahoma-state";
import { cincinnatiColorStory } from "./colorStories/cincinnati";
import { ucfColorStory } from "./colorStories/ucf";
import { westVirginiaColorStory } from "./colorStories/west-virginia";
import { newWaveStories } from "./colorStories/newWaveStories";

export interface SchoolColorStorySource {
  publisher: string;
  title: string;
  date?: string;
  href: string;
}

export interface SchoolColorStorySection {
  id: string;
  marker?: string;
  title?: string;
  paragraphs: ReactNode[];
}

export interface SchoolColorStory {
  schoolSlug: string;
  kicker: string;
  title: string;
  deck: string;
  profileTeaser: {
    introduction: string;
    href: string;
    linkText: string;
  };
  relatedSchoolSlugs?: readonly string[];
  milestones: {
    date: string;
    label: string;
  }[];
  sections: SchoolColorStorySection[];
  royalFeature?: {
    afterSectionId: string;
    label: string;
    title: string;
    description: string;
    color: string;
    sourceHref: string;
    sourceLinkText: string;
  };
  sourcesIntroduction: string;
  sources: SchoolColorStorySource[];
}

const pureAndTrue: SchoolColorStorySource = {
  publisher: "BYU Magazine",
  title: "Pure and True White and Blue",
  date: "Fall 2016",
  href: "https://magazine.byu.edu/article/pure-and-true-white-and-blue/",
};

const helmetDesigns: SchoolColorStorySource = {
  publisher: "BYU Athletics",
  title: "BYU Football Announces Two New Helmet Designs",
  date: "March 1, 2021",
  href: "https://byucougars.com/news/2021/03/01/byu-football-announces-two-new-helmet-designs",
};

const royalAndNavy: SchoolColorStorySource = {
  publisher: "BYU Magazine",
  title: "A Royal (and Navy) Army",
  date: "Summer 2021",
  href: "https://magazine.byu.edu/article/a-royal-and-navy-army/",
};

const odeToTheY: SchoolColorStorySource = {
  publisher: "BYU Magazine",
  title: "An Ode to the Y",
  date: "Fall 2016",
  href: "https://magazine.byu.edu/article/an-ode-to-the-y/",
};

const awardWinningViews: SchoolColorStorySource = {
  publisher: "BYU Magazine",
  title: "Award-Winning Views of BYU",
  date: "Summer 2016",
  href: "https://magazine.byu.edu/article/award-winning-views-byu/",
};

const marriottColorPalette: SchoolColorStorySource = {
  publisher: "BYU Marriott School of Business",
  title: "Color Palette",
  href: "https://marriott.byu.edu/brand/identity/color-palette/",
};

const echoFromTheButtes: SchoolColorStorySource = {
  publisher: "ASU Student Life",
  title: "Echo from the Buttes: Honoring Tradition, Culture and Heritage",
  href: "https://studentlife.asu.edu/content/echo-buttes-honoring-tradition-culture-and-heritage",
};

const aMountainHistory: SchoolColorStorySource = {
  publisher: "ASU Alumni",
  title: "History of A Mountain",
  href: "https://alumni.asu.edu/history-mountain",
};

const asuTraditions: SchoolColorStorySource = {
  publisher: "ASU Alumni",
  title: "Traditions",
  href: "https://alumni.asu.edu/traditions",
};

const sahuaroYearbook: SchoolColorStorySource = {
  publisher: "Tempe History Museum",
  title: "Sahuaro Yearbook, 1959 (catalog)",
  href: "https://emuseum.tempe.gov/objects/7118/sahuaro-yearbook-1959--arizona-state-university",
};

const athleticsIdentity: SchoolColorStorySource = {
  publisher: "ASU News",
  title: "Athletics Unveils New Brand Identity Program",
  date: "2011",
  href: "https://news.asu.edu/content/asu-athletics-unveils-new-brand-identity-program",
};

const asuColorGuide: SchoolColorStorySource = {
  publisher: "ASU Enterprise Brand Guide",
  title: "Color Palette",
  href: "https://brandguide.asu.edu/elements-guidelines/design/color",
};

const studentTraditions: SchoolColorStorySource = {
  publisher: "ASU Student Services",
  title: "Traditions",
  href: "https://eoss.asu.edu/getinvolved/traditions",
};

const homecomingArchive: SchoolColorStorySource = {
  publisher: "ASU News",
  title: "Coming Home to Our History, Traditions",
  date: "2010",
  href: "https://news.asu.edu/content/coming-home-our-history-traditions",
};

const lanternWalkHistory: SchoolColorStorySource = {
  publisher: "ASU Homecoming",
  title: "Homecoming History",
  href: "https://homecoming.asu.edu/homecoming-history",
};

const marchingBandHistory: SchoolColorStorySource = {
  publisher: "ASU Sun Devil Athletics",
  title: "Marching Band History",
  href: "https://sundevils.com/spirit/bands/history",
};

const commencementGallery: SchoolColorStorySource = {
  publisher: "ASU News",
  title: "Spring 2012 Commencement Gallery",
  date: "2012",
  href: "https://news.asu.edu/content/asu-celebrates-spring-2012-commencement",
};

const wattsConvocation: SchoolColorStorySource = {
  publisher: "ASU News",
  title: "Spring 2026 Watts College Convocation",
  date: "2026",
  href: "https://news.asu.edu/b/20260514-hundreds-future-leaders-cross-stage-watts-convocation",
};

const arizonaColorsHistory: SchoolColorStorySource = {
  publisher: "Arizona Athletics",
  title: "Arizona Colors History",
  href: "https://arizonawildcats.com/sports/2020/3/30/arizona-colors-history",
};

const dailyWildcatHistory: SchoolColorStorySource = {
  publisher: "Daily Wildcat Alumni",
  title: "History of the Arizona Daily Wildcat",
  href: "https://dailywildcatalumni.org/history/wildcat-history/",
};

const arizonaTraditions: SchoolColorStorySource = {
  publisher: "University of Arizona",
  title: "Spirit and Traditions",
  href: "https://www.arizona.edu/campus-life/spirit-traditions",
};

const arizonaHomecomingNews: SchoolColorStorySource = {
  publisher: "University of Arizona News",
  title: "Red, Blue and True: Wildcats past and present to celebrate Homecoming",
  date: "2025",
  href: "https://news.arizona.edu/employee-news/red-blue-and-true-wildcats-past-and-present-celebrate-homecoming",
};

const arizonaAnniversaryCollection: SchoolColorStorySource = {
  publisher: "University of Arizona Libraries",
  title: "University of Arizona 125th Anniversary Collection (MS 772)",
  href: "https://lib.arizona.edu/special-collections/collections/university-arizona-125th-anniversary-collection",
};

const arizonaAlumniHomecoming: SchoolColorStorySource = {
  publisher: "Arizona Alumni",
  title: "Homecoming 2022 Recap",
  date: "2022",
  href: "https://alumni.arizona.edu/celebrate-arizona/homecoming-2022-recap",
};

const arizonaCopperHelmets: SchoolColorStorySource = {
  publisher: "Arizona Athletics",
  title: "Copper Helmets to Debut Against Oregon State",
  date: "2012",
  href: "https://arizonawildcats.com/sports/2012/9/24/207929805",
};

const arizonaRetroUniforms: SchoolColorStorySource = {
  publisher: "Arizona Athletics",
  title: "White 1997 Retro Basketball Uniforms",
  date: "2022",
  href: "https://arizonawildcats.com/news/2022/12/10/mens-basketball/arizona-unveils-white-1997-retro-uniforms",
};

const arizonaBrandColors: SchoolColorStorySource = {
  publisher: "University of Arizona Brand Guidelines",
  title: "Colors",
  href: "https://marcom.arizona.edu/brand-guidelines/colors",
};

const utahLightTheU: SchoolColorStorySource = {
  publisher: "Utah Athletics",
  title: "Lighting the U",
  href: "https://utahutes.com/sports/2016/6/10/trads-light-the-u-html",
};

const utahBlockUHistory: SchoolColorStorySource = {
  publisher: "University of Utah",
  title: "At 120 years old, Block U is essential part of university history",
  date: "2025",
  href: "https://attheu.utah.edu/students/at-120-years-old-block-u-is-essential-part-of-university-history/",
};

const utahCampusHistory: SchoolColorStorySource = {
  publisher: "Marriott Library",
  title: "Runnin’ With the Utes",
  date: "2016",
  href: "https://blog.lib.utah.edu/runnin-with-the-utes/",
};

const utahNicknameProject: SchoolColorStorySource = {
  publisher: "University of Utah",
  title: "Utes Nickname Project",
  href: "https://institute.communication.utah.edu/research/utes-nickname-project.php",
};

const utahInstitutionalHistory: SchoolColorStorySource = {
  publisher: "University of Utah",
  title: "Institutional History",
  href: "https://about.utah.edu/",
};

const utahNicknameResearch: SchoolColorStorySource = {
  publisher: "Danielle Endres",
  title: "Research on Early University Nicknames",
  date: "2015",
  href: "https://www.researchgate.net/publication/293799525_American_Indian_Permission_for_Mascots_Resistance_or_Complicity_within_Rhetorical_Colonialism",
};

const utah1916Championship: SchoolColorStorySource = {
  publisher: "Utah Athletics",
  title: "1916 AAU National Championship",
  date: "2007",
  href: "https://utahutes.com/news/2007/11/21/1916_AAU_National_Championship",
};

const utahAcademicCostume: SchoolColorStorySource = {
  publisher: "Intercollegiate Registry of Academic Costume",
  title: "University of Utah",
  href: "https://intercollegiate-registry.org/university-of-utah/",
};

const utahGymnasticsHistory: SchoolColorStorySource = {
  publisher: "Deseret News",
  title: "Utah Women’s Gymnastics First National Title",
  date: "2025",
  href: "https://www.deseret.com/utah/2025/04/11/deseret-news-archives-utah-womens-gymnastics-team-began-its-dynasty/",
};

const utahRedRocksHistory: SchoolColorStorySource = {
  publisher: "University of Utah",
  title: "Student Media Highlights: Origins of Red Rocks",
  date: "2015",
  href: "https://attheu.utah.edu/home-page/student-media-highlights-2/",
};

const utahRedRocksAnniversary: SchoolColorStorySource = {
  publisher: "Utah Athletics",
  title: "Red Rocks 50th Anniversary Gathering",
  date: "2025",
  href: "https://utahutes.com/news/2025/2/9/gymnastics-crowd-of-250-turn-out-to-celebrate-50-years-of-the-red-rocks",
};

const utahStripeGuide: SchoolColorStorySource = {
  publisher: "Utah Athletics",
  title: "2023–24 Branding Guide (Utah Stripe, p. 10)",
  date: "2023",
  href: "https://utahutes.com/documents/download/2023/8/23/ATH_2023-24_Branding_Guide.pdf",
};

const utahBrandColors: SchoolColorStorySource = {
  publisher: "University of Utah",
  title: "Brand Colors Toolkit",
  date: "2023",
  href: "https://brand.utah.edu/wp-content/uploads/sites/69/2023/10/university-of-utah-brand-colors-toolkit.pdf",
};

const utahRedWhiteFriday: SchoolColorStorySource = {
  publisher: "University of Utah",
  title: "Red & White Friday",
  date: "2015",
  href: "https://attheu.utah.edu/facultystaff/red-white-friday/",
};

const byuColorStory: SchoolColorStory = {
  schoolSlug: "brigham-young",
  kicker: "Brigham Young University / The Story Behind the Colors",
  title: "More Than One Shade of Blue",
  deck: "Blue and white have been part of BYU for more than a century. The meaning has endured even as the shades of blue have changed.",
  profileTeaser: {
    introduction:
      "At BYU, blue and white have been part of school life since an 1891 commencement program connected them with truth and purity. Their shades have changed, but the tradition has endured.",
    href: "/schools/brigham-young/colors",
    linkText: "Discover the story behind BYU's colors",
  },
  milestones: [
    { date: "1891", label: "White and blue appear with stated meanings" },
    { date: "1964–65", label: "Royal helmet and first football title" },
    { date: "1999 / 2005", label: "A darker blue, then classic styling" },
    { date: "2021", label: "Royal and navy honored together" },
  ],
  sections: [
    {
      id: "colors-began",
      marker: "1891",
      title: "The colors began with an idea",
      paragraphs: [
        <>
          Before the famous Y appeared on the mountain, and long before blue
          jerseys filled the stadium, Brigham Young Academy used blue and white
          to express something about itself.
        </>,
        <>
          A May 1891 commencement program featured ribbons in the two colors,
          each with a stated meaning: white for purity and blue for truth.
          According to{" "}
          <a href={pureAndTrue.href}>BYU Magazine</a>, those colors had become
          part of the school&apos;s identity well before modern athletic
          branding.
        </>,
        <>
          Their influence soon reached campus publications and music. A student
          newspaper called <em>The White and Blue</em> began publishing in
          1898, and a college song written by Annie Pike Greenwood in 1899
          celebrated the pairing.
        </>,
      ],
    },
    {
      id: "many-shades",
      marker: "1905–1911",
      title: "Blue has never been just one shade",
      paragraphs: [
        <>
          Open BYU&apos;s early publications and a surprising detail emerges:
          its blue wasn&apos;t always the same blue.
        </>,
        <>
          A 1905 issue of <em>The White and Blue</em> wore a strikingly dark
          cover. BYU&apos;s first yearbook, published in 1909, displayed a
          sky-blue Y. The 1911 <em>Banyan</em> yearbook featured another rich
          shade. As{" "}
          <a href={pureAndTrue.href}>BYU Magazine&apos;s historical survey</a>{" "}
          illustrates, generations of students recognized their school in
          different blues.
        </>,
        <>
          That makes the affection for both royal and navy easier to
          understand. Their story is not a contest for the one true shade. It
          is a continuation of a much older tradition.
        </>,
      ],
    },
    {
      id: "royal-years",
      marker: "1964–1969",
      title: "The royal years",
      paragraphs: [
        <>
          For many Cougar fans, royal blue brings back memories of the teams
          they grew up cheering for.
        </>,
        <>
          BYU football introduced a royal-blue helmet in 1964. In 1965, the
          royal-helmet Cougars claimed their first conference football
          championship. White helmets with blue stripes returned in 1969,
          creating a look associated with decades of football under LaVell
          Edwards.
        </>,
        <>
          The colors became familiar symbols of game days, memorable victories,
          and the experience of cheering together.{" "}
          <a href={helmetDesigns.href}>
            BYU Athletics&apos; account of its helmet history
          </a>{" "}
          traces that evolution.
        </>,
      ],
    },
    {
      id: "darker-blue",
      marker: "1999 / 2005 / 2021",
      title: "A darker blue, and a connection to the past",
      paragraphs: [
        <>
          In 1999, BYU introduced a dramatically different football look,
          including a navy helmet and new uniforms and marks. The change gave
          another generation a distinctive version of Cougar blue.
        </>,
        <>
          The traditional white helmet and classic uniform styling returned in
          2005, while the darker blue remained part of the design. Then, in
          2021, the football program deliberately celebrated both royal and
          navy by introducing throwback helmets that honored different eras of
          BYU history.
        </>,
        <>
          As <a href={royalAndNavy.href}>BYU Magazine described</a>, the
          helmets were designed to remember the players and teams who had
          helped build the program. Different shades could honor the same
          tradition.
        </>,
      ],
    },
    {
      id: "beyond-stadium",
      marker: "1906 / 1907",
      title: "Beyond the stadium",
      paragraphs: [
        <>
          Blue and white have a life beyond uniforms.
        </>,
        <>
          In 1906, BYU students and faculty built the giant white Y on the
          mountain above Provo. Whitewashing it became part of Y Day beginning
          in 1907, connecting generations of students through a shared campus
          tradition. The Y&apos;s history doesn&apos;t prove it was originally
          painted white because white was a school color, but it remains one of
          the university&apos;s most recognizable symbols. Read more in{" "}
          <a href={odeToTheY.href}>BYU Magazine&apos;s history of the Y</a>.
        </>,
        <>
          And at Homecoming, True Blue Foam turns school spirit into a playful
          experience as students slide through bright blue foam.{" "}
          <a href={awardWinningViews.href}>
            BYU photographer Jaren Wilkey&apos;s account
          </a>{" "}
          captures the joy of that tradition.
        </>,
      ],
    },
    {
      id: "one-school-many-shades",
      title: "One school, many shades",
      paragraphs: [
        <>
          Navy and white are central to BYU&apos;s contemporary visual identity,
          while royal blue remains deeply meaningful to generations of Cougar
          fans.
        </>,
        <>
          The students who recognized white and blue in 1891 could hardly have
          imagined all the helmets, yearbooks, games, and celebrations still to
          come. But the pairing they embraced has remained a thread connecting
          people across more than a century.
        </>,
        <>
          At BYU, there has been more than one shade of blue. There has always
          been a reason to celebrate the white beside it.
        </>,
      ],
    },
  ],
  royalFeature: {
    afterSectionId: "royal-years",
    label: "A modern color reference",
    title: "Royal blue, in the present day",
    description:
      "The BYU Marriott School of Business lists Royal as a secondary color in its current palette. This modern reference is not a precise match for any historical uniform.",
    color: "#003DA5",
    sourceHref: marriottColorPalette.href,
    sourceLinkText: "See the BYU Marriott color palette",
  },
  sourcesIntroduction:
    "Explore the university-published materials behind this story.",
  sources: [
    pureAndTrue,
    helmetDesigns,
    royalAndNavy,
    odeToTheY,
    awardWinningViews,
    marriottColorPalette,
  ],
};

const arizonaStateColorStory: SchoolColorStory = {
  schoolSlug: "arizona-state",
  kicker: "Arizona State University / The Story Behind the Colors",
  title: "When Tempe Paints the A Gold",
  deck: "Arizona State’s colors tell a story that begins in territorial Arizona and comes back into view every year on a hillside in Tempe.",
  profileTeaser: {
    introduction:
      "Each fall, incoming Arizona State students climb Tempe Butte and paint its gold A white to mark a fresh start. The gold returns before the first home football game. See how a color associated with the promise of territorial Arizona became part of campus life, from Friday shirts to the song that sends graduates on their way.",
    href: "/schools/arizona-state/colors",
    linkText: "Discover the story behind ASU's colors.",
  },
  milestones: [
    {
      date: "1896",
      label: "ASU Alumni dates gold’s prominence to the Arizona Territory.",
    },
    {
      date: "1898",
      label: "ASU Alumni places maroon and white on the football uniform.",
    },
    {
      date: "1918–1955",
      label: "N, T and A letters culminate in today’s 60-foot concrete landmark.",
    },
    {
      date: "2011",
      label: "Athletics adds black and a copper accent to its palette.",
    },
  ],
  sections: [
    {
      id: "fresh-start",
      marker: "Each fall",
      title: "A fresh coat for a fresh start",
      paragraphs: [
        <>
          At the beginning of the school year, new Arizona State students climb
          Tempe Butte with an unusual assignment. They’re there to paint over
          one of the most recognizable sights in town. The big gold A turns
          white, one patch at a time. It’s called Echo from the Buttes, and the
          white paint marks the chance to begin again. Before the first home
          football game, the gold returns.{" "}
          <a href={echoFromTheButtes.href}>
            ASU Student Life’s account of Echo from the Buttes
          </a>
          .
        </>,
        <>
          There’s a deeper history beneath the concrete letter. Hayden Butte is
          sacred to local Indigenous communities, and ASU’s account of the 2023
          event describes an Indigenous blessing and land acknowledgment
          before students began the climb. The letter is one of ASU’s most
          familiar landmarks. The hill it sits on holds meaning that goes back
          much further. <a href={echoFromTheButtes.href}>ASU Student Life</a>.
        </>,
        <>
          The A itself is the latest in a succession of letters. ASU Alumni
          traces the first one to 1918, when an N went up for Tempe Normal
          School. A T followed as the school changed names, and by 1938 an A
          occupied the hillside. The reinforced concrete version that visitors
          see today dates to 1955 and measures 60 feet from top to bottom.{" "}
          <a href={aMountainHistory.href}>
            ASU Alumni’s history of A Mountain
          </a>
          .
        </>,
      ],
    },
    {
      id: "gold-came-first",
      marker: "1896 / 1898",
      title: "Gold came first",
      paragraphs: [
        <>
          The school’s gold is older than any of those letters. ASU Alumni
          dates its prominence to 1896 and ties the choice to the sunshine,
          riches and promise associated with the Arizona Territory. The same
          account places maroon and white on the football team’s uniform in
          1898. The account reaches back to territorial Arizona, when the
          school in Tempe was training teachers.{" "}
          <a href={asuTraditions.href}>
            ASU Alumni’s history of the school colors
          </a>
          .
        </>,
        <>
          By 1959, the school colors could identify a keepsake as readily as a
          team. The Tempe History Museum catalogs a copy of that year’s{" "}
          <em>Sahuaro</em> yearbook with gold letters and numbers on a maroon
          binding. The object is a small, everyday counterpart to the hillside
          A. You could take it with you when you left campus, open it years
          later and see your own class looking back.{" "}
          <a href={sahuaroYearbook.href}>
            Tempe History Museum’s catalog record
          </a>
          .
        </>,
      ],
    },
    {
      id: "more-colors",
      marker: "2011",
      title: "A place for more colors",
      paragraphs: [
        <>
          When Arizona State unveiled its Nike athletics redesign in 2011, the
          university had basketball, softball, volleyball and football
          athletes model the new uniforms. Athletics had been using different
          shades of maroon and gold across teams. The rollout coordinated the
          look and widened the palette to include black and a copper accent.
          ASU linked black to the football helmets of the 1950s and copper to
          Arizona’s history. An Arizona State fan could see the redesign on a
          softball diamond or a volleyball court as well as at the stadium.{" "}
          <a href={athleticsIdentity.href}>
            ASU News’ coverage of the 2011 unveiling
          </a>
          .
        </>,
        <>
          The university’s communications guide leads with ASU Maroon and ASU
          Gold. It also gives black and white a place in its primary palette as
          colors that provide contrast, and lists copper among its secondary
          accents. Around campus, the shorthand is simpler. Students, employees
          and faculty are encouraged to wear gold on Fridays. The Inferno,
          ASU’s student section, carries the same color into the stands.{" "}
          <a href={asuColorGuide.href}>ASU’s color guide</a> and{" "}
          <a href={studentTraditions.href}>student traditions</a>.
        </>,
      ],
    },
    {
      id: "first-climb-last-song",
      marker: "Campus life",
      title: "From the first climb to the last song",
      paragraphs: [
        <>
          Arizona State’s earliest Homecoming parade photographs offer a
          different view of belonging. In one from 1926, ASU News identifies
          the people in the picture as alumni from the class of 1923, graduates
          of Tempe Normal School who had returned for the parade at what was
          then Tempe State Teachers’ College. A few years out of school, they
          were already part of the campus’s history.{" "}
          <a href={homecomingArchive.href}>
            ASU News’ Homecoming archive
          </a>
          .
        </>,
        <>
          At Homecoming, students, alumni and friends carry lanterns up Tempe
          Butte, a tradition ASU dates to 1917. An early version involved a
          torch passed between students in different years of school. For
          someone back in Tempe after years away, the walk follows familiar
          ground. For a new student, it’s a chance to see where those memories
          begin.{" "}
          <a href={lanternWalkHistory.href}>
            ASU Homecoming’s history of the Lantern Walk
          </a>
          .
        </>,
        <>
          The Sun Devil Marching Band passes the colors down another way. At
          the end of band camp, new members sing “Maroon and Gold” and the alma
          mater together for the veterans. The university dates the band to
          1915. The rookies get to learn the songs together before they play
          them for everybody else.{" "}
          <a href={marchingBandHistory.href}>ASU’s athletic band history</a>.
        </>,
        <>
          Those ties also show up in the procession at commencement. In 2012,
          the graduate ceremony opened with banners called gonfalons. Each
          carried maroon and gold alongside a color representing the college
          that walked behind it. Even within the same procession, you could
          see a separate history of study and work behind each banner.{" "}
          <a href={commencementGallery.href}>
            ASU News’ 2012 commencement gallery
          </a>
          .
        </>,
        <>
          The two colors have a place at the other end of a student’s time at
          ASU, too. At the spring 2026 Watts College convocation, color showed
          up in the maroon gowns and the maroon and gold balloons that dropped
          at the end. A band played the fight song, “Maroon and Gold,” as
          graduates tossed their caps and hugged friends and family. For anyone
          visiting Tempe for a game, that’s another way to understand the
          colors on the field. A student can arrive with a cup of white paint,
          spend Fridays finding something gold to wear and leave in a maroon
          gown with both colors in the final song.{" "}
          <a href={wattsConvocation.href}>
            ASU News’ account of the convocation
          </a>
          .
        </>,
      ],
    },
  ],
  sourcesIntroduction:
    "Explore the university and community-published materials behind this story.",
  sources: [
    echoFromTheButtes,
    aMountainHistory,
    asuTraditions,
    sahuaroYearbook,
    athleticsIdentity,
    asuColorGuide,
    studentTraditions,
    homecomingArchive,
    lanternWalkHistory,
    marchingBandHistory,
    commencementGallery,
    wattsConvocation,
  ],
};

const arizonaColorStory: SchoolColorStory = {
  schoolSlug: "arizona",
  kicker: "University of Arizona / The Story Behind the Colors",
  title: "When Arizona’s Students Chose Red and Blue",
  deck: "A campus debate about pins, flags and sweaters changed the colors of the University of Arizona. Both pairs still have a place in Tucson.",
  profileTeaser: {
    introduction:
      "Before Arizona wore red and blue, its first student publication carried the name Sage Green and Silver. In 1900, a student editorial questioned how the colors looked on everything from a college pin to a flag. More than a century later, both pairs still turn up at Homecoming in Tucson.",
    href: "/schools/arizona/colors",
    linkText: "Discover the story behind Arizona’s colors",
  },
  milestones: [
    {
      date: "1899",
      label: "The first student publication appears as Sage Green and Silver.",
    },
    {
      date: "1900",
      label: "Arizona Athletics recounts a campus discussion and vote for cardinal and navy.",
    },
    {
      date: "2010",
      label: "The university marks its 125th anniversary as Silver and Sage.",
    },
    {
      date: "2012–22",
      label: "A copper football alternate and a 1997 basketball look return.",
    },
  ],
  sections: [
    {
      id: "college-pin",
      marker: "1899 / 1900",
      title: "The test of a college pin",
      paragraphs: [
        <>
          In November 1900, a writer in the University of Arizona’s student
          publication posed a practical test for the school colors. How would
          they look on a college pin? What about a flag or a varsity sweater?
          The university’s colors then were sage green and silver. In the
          writer’s judgment, the pair no longer did the job. Arizona
          Athletics’ account of the campus press says the December issue
          reported that a committee had been formed to review the colors and
          that students had backed cardinal red and navy blue by a nearly
          unanimous vote. The retrospective comes from Arizona Athletics’
          historical account of the student press.{" "}
          <a href={arizonaColorsHistory.href}>
            Arizona Athletics’ account of the 1900 debate
          </a>
          .
        </>,
        <>
          It’s easy to imagine why the question mattered to students. A flag
          could show everyone where Arizona was represented. A pin could go
          home on a lapel. A sweater would make the colors something you wore
          yourself. The debate was about how to recognize a young university in
          the things its students would carry and use.
        </>,
        <>
          Sage green and silver had already given those students something to
          call their own. According to Arizona Athletics, sage green evoked
          local vegetation and silver represented mining. The first student
          publication, which debuted in January 1899, was called{" "}
          <em>Sage Green and Silver</em>. Its alumni history dates the
          publication’s change of name to <em>University of Arizona Monthly
          Magazine</em> to November 1900, the same month the editorial calling
          for a change appeared. That early journal was a predecessor of
          today’s <em>Daily Wildcat</em>.{" "}
          <a href={arizonaColorsHistory.href}>Arizona Athletics</a> and{" "}
          <a href={dailyWildcatHistory.href}>
            The History of the Arizona Daily Wildcat
          </a>
          .
        </>,
        <>
          The early journal mixed sports and campus editorials with jokes,
          poetry and notes about student social life. That helps explain why
          the color decision belongs in a story of the whole campus. The
          students debating the look of a sweater were writing in the same
          publication that told their classmates what was happening around
          them.{" "}
          <a href={dailyWildcatHistory.href}>
            Daily Wildcat Alumni’s history of the student press
          </a>
          .
        </>,
      ],
    },
    {
      id: "colors-you-could-hear",
      marker: "1929 / 1952",
      title: "Colors you could hear",
      paragraphs: [
        <>
          Decades later, red and blue found their way into a song because of
          something a musician saw from a plane. Jack K. Lee had interviewed
          for the job of directing the university’s bands in 1952. On his way
          home, he looked down and saw the words “Bear Down” painted on the roof
          of the gym. The sight inspired “Bear Down, Arizona,” whose chorus
          celebrates red and blue. The university’s earlier “Fight! Wildcats!
          Fight!” and its alma mater also invoke those colors.{" "}
          <a href={arizonaTraditions.href}>
            The university’s account of “Bear Down, Arizona”
          </a>
          .
        </>,
        <>
          The roof carried a phrase already familiar on campus. University
          history traces it to John Byrd “Button” Salmon, the student body
          president and football quarterback who was critically injured in a
          car crash in 1926. The university credits him with asking his coach
          to carry the message back to the team. Students painted the words on
          the gym roof in 1929. Lee’s song gave those words a melody, and today
          the Pride of Arizona’s marching and pep bands carry school spirit
          into places as different as the Homecoming parade, a basketball
          arena and a volleyball match.{" "}
          <a href={arizonaTraditions.href}>
            University of Arizona campus traditions
          </a>{" "}
          and{" "}
          <a href={arizonaHomecomingNews.href}>
            University of Arizona News’ Homecoming coverage
          </a>
          .
        </>,
      ],
    },
    {
      id: "colors-come-home",
      marker: "2010 / 2025",
      title: "The colors come home together",
      paragraphs: [
        <>
          The old colors have never entirely left campus memory. When the
          university marked its 125th anniversary in 2010, it called the
          occasion the Silver and Sage celebration, deliberately honoring its
          first school colors. Special Collections still holds material from
          that event, from banners and photographs to the prototypes for its
          graphics. The name lives on at reunions, too. Arizona Alumni uses
          Silver and Sage Society for graduates who are 50 or more years out.{" "}
          <a href={arizonaAnniversaryCollection.href}>
            University of Arizona Libraries’ anniversary collection
          </a>{" "}
          and{" "}
          <a href={arizonaAlumniHomecoming.href}>
            Arizona Alumni’s Homecoming recap
          </a>
          .
        </>,
        <>
          In 2025, both chapters of that history fit into the same Homecoming
          week. The university chose “Red, Blue and True” as its theme and
          invited employees to dress in school colors. The schedule included a
          reception for the 50th reunion class and the Silver and Sage Society.
          A Wildcat could put on a red shirt for the occasion and spend the
          evening at a reunion named for the school’s first pair.{" "}
          <a href={arizonaHomecomingNews.href}>
            University of Arizona News’ 2025 Homecoming program
          </a>
          .
        </>,
      ],
    },
    {
      id: "little-copper",
      marker: "2012 / 2022",
      title: "Room for a little copper",
      paragraphs: [
        <>
          Even after red and blue took hold, Arizona found other ways to honor
          the place it calls home. In 2012, football introduced a copper helmet
          for a game against Oregon State. Arizona Athletics described it as a
          tribute to mining and pointed to the copper ring atop the McKale
          Center, an example already in view on campus. Like the silver of the
          early school colors, the copper carried a reference to the state’s
          mining history. On the helmet, it was an alternate for football.{" "}
          <a href={arizonaCopperHelmets.href}>
            Arizona Athletics’ announcement of the copper helmet
          </a>
          .
        </>,
        <>
          Arizona’s men’s basketball team revisited another chapter in 2022,
          when it brought back its white 1997 uniform design. The release
          singled out details former players and fans would remember, including
          the lettering down the shorts. It was a chance to wear a familiar
          piece of basketball history again.{" "}
          <a href={arizonaRetroUniforms.href}>
            Arizona Athletics’ 1997 uniform revival
          </a>
          .
        </>,
        <>
          Today’s university color guide calls the signature pair Arizona Red
          and Arizona Blue. A visitor can recognize them on a banner or hear
          them called out in a song. And on a Homecoming program, the words{" "}
          <em>silver</em> and <em>sage</em> can still tell you whom you’ve come
          to see. For a school whose students once put their colors to the test
          of a pin and a sweater, it seems fitting that two generations of
          colors still give people something to take home.{" "}
          <a href={arizonaBrandColors.href}>
            University of Arizona’s current color guide
          </a>
          .
        </>,
      ],
    },
  ],
  sourcesIntroduction:
    "Explore the university and community-published materials behind this story.",
  sources: [
    arizonaColorsHistory,
    dailyWildcatHistory,
    arizonaTraditions,
    arizonaHomecomingNews,
    arizonaAnniversaryCollection,
    arizonaAlumniHomecoming,
    arizonaCopperHelmets,
    arizonaRetroUniforms,
    arizonaBrandColors,
  ],
};

const utahColorStory: SchoolColorStory = {
  schoolSlug: "utah",
  kicker: "University of Utah / The Story Behind the Colors",
  title: "The Colors That Light Up Salt Lake City",
  deck: "Before Utah’s hillside U could glow red or white, students climbed the hill to paint stones, and the school paired crimson with silver.",
  profileTeaser: {
    introduction:
      "The U above Salt Lake City can glow red after a home gymnastics win or shine white after a football win on the road. Long before the hillside U had lights, Utah’s colors included crimson and silver. Follow their changing history through graduation regalia, the illuminated U and the Red Rocks.",
    href: "/schools/utah/colors",
    linkText: "Discover the story behind Utah’s colors",
  },
  milestones: [
    {
      date: "1892",
      label: "University research dates crimson and silver to the year of the U’s renaming.",
    },
    {
      date: "1907",
      label: "The hillside U takes a more permanent form.",
    },
    {
      date: "1927–72",
      label: "Academic-costume listings record silver-gray and later white hood details.",
    },
    {
      date: "1981",
      label: "Utah wins the AIAW women’s gymnastics national championship.",
    },
  ],
  sections: [
    {
      id: "look-up",
      marker: "Turn of the 20th century",
      title: "Look up after a meet",
      paragraphs: [
        <>
          After a home gymnastics win, you can leave the arena and look to the
          foothills for another sign of what happened inside. The big U above
          Salt Lake City lights up red. Utah Athletics describes the same
          signal for home wins in football and men’s and women’s basketball,
          and white lights for road football wins. The two colors can also
          shine together for occasions such as graduation. It’s a bit of campus
          news that can travel without anybody saying a word.{" "}
          <a href={utahLightTheU.href}>
            Utah Athletics’ guide to lighting the U
          </a>
          .
        </>,
        <>
          The first students to leave a mark on that hill worked with stones
          and white paint. Around the turn of the 20th century, students
          arranged rocks into the numerals of their graduating year. In 1907,
          the U took a more permanent form. Students and fans continued to
          whitewash the letter for much of the century. By the time an aging
          monument needed repairs, alumni and student government helped
          organize a campaign to restore it. The renovated U got red and white
          LEDs, and the campaign also helped fund scholarships.{" "}
          <a href={utahBlockUHistory.href}>
            The university’s Block U history
          </a>{" "}
          and{" "}
          <a href={utahCampusHistory.href}>
            Marriott Library’s campus history
          </a>
          .
        </>,
      ],
    },
    {
      id: "when-crimson",
      marker: "1892 / 1916",
      title: "When the school was the Crimson",
      paragraphs: [
        <>
          Early Utah paired crimson with silver. The university’s Utes Nickname
          Project dates approval of those colors to 1892, the year the school
          took the name University of Utah. The university’s history places
          the colors at the beginning of an identity that would take several
          forms. For years, students and athletic teams were commonly known as
          the Crimson. The color was a way to refer to the people of the
          university as well as something they could put on a banner.{" "}
          <a href={utahNicknameProject.href}>
            University of Utah’s Utes Nickname Project
          </a>{" "}
          and{" "}
          <a href={utahInstitutionalHistory.href}>
            the university’s institutional history
          </a>
          .
        </>,
        <>
          That usage made it into print. In 1916, the student newspaper used
          the name Crimson when reporting on Utah basketball. That season Utah
          won an Amateur Athletic Union national championship, a different
          competition from the NCAA tournament that came later.{" "}
          <a href={utahNicknameResearch.href}>
            Danielle Endres’ research on Utah’s early nicknames
          </a>{" "}
          and{" "}
          <a href={utah1916Championship.href}>
            Utah Athletics’ 1916 championship history
          </a>
          .
        </>,
        <>
          Tracing what happened to silver takes a little detective work. The
          Intercollegiate Registry of Academic Costume points to editions of{" "}
          <em>The World Almanac</em> in the 1910s that give red and white, then
          to editions in the 1920s that list crimson and silver again. Editions
          from the mid-1930s give red and white. These are snapshots of how the
          colors were recorded, and the snapshots overlap.{" "}
          <a href={utahAcademicCostume.href}>
            Intercollegiate Registry of Academic Costume’s University of Utah
            entry
          </a>
          .
        </>,
        <>
          One of the most revealing clues turns up in graduation dress. The
          registry traces an academic hood lining listed in 1927 as crimson
          with a silver-gray chevron, the V-shaped stripe visible in the
          lining. A 1948 listing uses the same description. By 1972 the listing
          called for white in the chevron. That gives silver a surprisingly
          long life on paper, even after red and white appeared in other
          references. It also leaves room for a question nobody has settled
          here: whether there was ever one formal day when the university
          exchanged silver for white.{" "}
          <a href={utahAcademicCostume.href}>
            Intercollegiate Registry of Academic Costume
          </a>
          .
        </>,
      ],
    },
    {
      id: "red-rocks",
      marker: "1975 / 1981",
      title: "The red in Red Rocks",
      paragraphs: [
        <>
          One of Utah’s most distinctive uses of red belongs to women’s
          gymnastics. The program began in 1975, and in 1981 Utah won its first
          national title—the AIAW championship—on its home floor. The Red Rocks
          name came later. In an account shared by the university, longtime
          coach Megan Marsden recalled that an early 1990s campaign drew on
          both the strength of the gymnasts and the red-rock country of
          southern Utah. In Marsden’s account, the name joined the strength of
          the gymnasts to the red-rock landscape of southern Utah.{" "}
          <a href={utahGymnasticsHistory.href}>
            Deseret News’ account of the 1981 championship
          </a>{" "}
          and{" "}
          <a href={utahRedRocksHistory.href}>
            the university’s account of the Red Rocks name
          </a>
          .
        </>,
        <>
          At the program’s 50th anniversary celebration in 2025, Utah held a
          Red and Black Ball. Former gymnasts, families, staff and longtime
          fans had an occasion to see one another away from the competition
          floor. The evening put its own spin on Utah red, pairing it with
          black for a gathering where the sport’s history was the reason people
          came.{" "}
          <a href={utahRedRocksAnniversary.href}>
            Utah Athletics’ coverage of the Red and Black Ball
          </a>
          .
        </>,
      ],
    },
    {
      id: "utah-stripe",
      marker: "1950s / 2015",
      title: "A pattern to pass along",
      paragraphs: [
        <>
          Utah’s teams also carry a piece of color history in the Utah Stripe.
          The athletics department dates the pattern to football uniforms of
          the 1950s. It turned up periodically in the decades that followed,
          and football brought it back in 2015 on a throwback jersey. The
          modern athletics guide gives the stripe a place across sports,
          including versions for red, white and black backgrounds. One team’s
          old sleeve detail became something other teams could borrow, even if
          the places they compete look nothing alike.{" "}
          <a href={utahStripeGuide.href}>
            Utah Athletics’ branding guide, “Utah Stripe”
          </a>
          .
        </>,
      ],
    },
    {
      id: "whole-campus",
      marker: "Campus life",
      title: "A color for the whole campus",
      paragraphs: [
        <>
          The university’s published digital color is Utah Red (#BE0000);
          white is a longstanding companion in athletics and campus life,
          while black also belongs to the university’s wider brand palette.
          Around campus, color can be as informal as a favorite shirt. When the
          university launched Red & White Friday in 2015, the invitation went
          to faculty and staff as well as students. They could wear the colors
          and submit a photo. The point was to give anybody on campus a way to
          join in.{" "}
          <a href={utahBrandColors.href}>
            The university’s brand color toolkit
          </a>{" "}
          and{" "}
          <a href={utahRedWhiteFriday.href}>
            the announcement of Red & White Friday
          </a>
          .
        </>,
        <>
          If you’re in Salt Lake City for a game or a meet, take a moment to
          find the U on the hillside. Long before the lights, students climbed
          up there with a class year in mind and made sure it could be seen
          from below. The hillside still offers a view of what people at Utah
          are celebrating, from a gymnast’s final routine to commencement.{" "}
          <a href={utahBlockUHistory.href}>
            The university’s history of the Block U
          </a>
          .
        </>,
      ],
    },
  ],
  sourcesIntroduction:
    "Explore the university and community-published materials behind this story.",
  sources: [
    utahLightTheU,
    utahBlockUHistory,
    utahCampusHistory,
    utahNicknameProject,
    utahInstitutionalHistory,
    utahNicknameResearch,
    utah1916Championship,
    utahAcademicCostume,
    utahGymnasticsHistory,
    utahRedRocksHistory,
    utahRedRocksAnniversary,
    utahStripeGuide,
    utahBrandColors,
    utahRedWhiteFriday,
  ],
};

const schoolColorStories: Record<string, SchoolColorStory> = {
  [clemsonColorStory.schoolSlug]: clemsonColorStory,
  [floridaStateColorStory.schoolSlug]: floridaStateColorStory,
  [dukeColorStory.schoolSlug]: dukeColorStory,
  [bostonCollegeColorStory.schoolSlug]: bostonCollegeColorStory,
  [wisconsinColorStory.schoolSlug]: wisconsinColorStory,
  [washingtonColorStory.schoolSlug]: washingtonColorStory,
  [uscColorStory.schoolSlug]: uscColorStory,
  [uclaColorStory.schoolSlug]: uclaColorStory,
  [rutgersColorStory.schoolSlug]: rutgersColorStory,
  [purdueColorStory.schoolSlug]: purdueColorStory,
  [pennStateColorStory.schoolSlug]: pennStateColorStory,
  [oregonColorStory.schoolSlug]: oregonColorStory,
  [ohioStateColorStory.schoolSlug]: ohioStateColorStory,
  [northwesternColorStory.schoolSlug]: northwesternColorStory,
  [nebraskaColorStory.schoolSlug]: nebraskaColorStory,
  [minnesotaColorStory.schoolSlug]: minnesotaColorStory,
  [michiganStateColorStory.schoolSlug]: michiganStateColorStory,
  [michiganColorStory.schoolSlug]: michiganColorStory,
  [marylandColorStory.schoolSlug]: marylandColorStory,
  [iowaColorStory.schoolSlug]: iowaColorStory,
  [indianaColorStory.schoolSlug]: indianaColorStory,
  [illinoisColorStory.schoolSlug]: illinoisColorStory,
  [byuColorStory.schoolSlug]: byuColorStory,
  [arizonaStateColorStory.schoolSlug]: arizonaStateColorStory,
  [arizonaColorStory.schoolSlug]: arizonaColorStory,
  [utahColorStory.schoolSlug]: utahColorStory,
  [coloradoColorStory.schoolSlug]: coloradoColorStory,
  [kansasColorStory.schoolSlug]: kansasColorStory,
  [kansasStateColorStory.schoolSlug]: kansasStateColorStory,
  [iowaStateColorStory.schoolSlug]: iowaStateColorStory,
  [baylorColorStory.schoolSlug]: baylorColorStory,
  [tcuColorStory.schoolSlug]: tcuColorStory,
  [texasTechColorStory.schoolSlug]: texasTechColorStory,
  [houstonColorStory.schoolSlug]: houstonColorStory,
  [oklahomaStateColorStory.schoolSlug]: oklahomaStateColorStory,
  [cincinnatiColorStory.schoolSlug]: cincinnatiColorStory,
  [ucfColorStory.schoolSlug]: ucfColorStory,
  [westVirginiaColorStory.schoolSlug]: westVirginiaColorStory,
  [alabamaColorStory.schoolSlug]: alabamaColorStory,
  [auburnColorStory.schoolSlug]: auburnColorStory,
  [floridaColorStory.schoolSlug]: floridaColorStory,
  [georgiaColorStory.schoolSlug]: georgiaColorStory,
  [kentuckyColorStory.schoolSlug]: kentuckyColorStory,
  [lsuColorStory.schoolSlug]: lsuColorStory,
  [oleMissColorStory.schoolSlug]: oleMissColorStory,
  [mississippiStateColorStory.schoolSlug]: mississippiStateColorStory,
  [missouriColorStory.schoolSlug]: missouriColorStory,
  [southCarolinaColorStory.schoolSlug]: southCarolinaColorStory,
  [tennesseeColorStory.schoolSlug]: tennesseeColorStory,
  [vanderbiltColorStory.schoolSlug]: vanderbiltColorStory,
  ...Object.fromEntries(newWaveStories.map((story) => [story.schoolSlug, story])),
};

export function getSchoolColorStory(
  schoolSlug: string,
): SchoolColorStory | null {
  return schoolColorStories[schoolSlug] ?? null;
}
