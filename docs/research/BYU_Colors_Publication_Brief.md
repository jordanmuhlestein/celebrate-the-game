# Celebrate The Game | BYU Color-History Publication Brief

Status: proposed web-publication copy and implementation direction for owner review.
Research checked: November 27, 2026.
Proposed public URL: `/schools/brigham-young/colors`
Proposed page title: More Than One Shade of Blue
Page type: school-specific editorial story, not an official university publication.

## Editorial decisions

- Preserve the approved main-profile 50/50 Navy/White showcase and its labels.
- Build a separate, responsive, welcoming story page, reached from the BYU school profile.
- Use original narrative prose with natural links to the source articles and a visible "Sources and further reading" section at the bottom. AP-style readable prose is welcome; academic parenthetical citations are not required.
- No photographs, logos, helmets, yearbook scans, copied artifacts, or unlicensed imagery for this first release. Use color fields and typography, not synthetic historical images or fake archival placeholders.
- Do not imply an exact historical blue shade can be reproduced from modern RGB/hex specifications.
- Use existing Supabase school data for the current Navy and White values; do not create, update, or migrate database tables in this milestone.
- The historical royal blue color can be represented using a modern BYU Marriott-published color (#003DA5) only if clearly identified as a *modern reference* rather than a precise match for historical uniforms. This comparison is optional; no need to add a numeric value in the article.
- Source links are not photo licenses. BYU Special Collections explicitly notes reproduction and copyright permission may be separate.

## Web article: approved *proposed* first-pass copy

Kicker: BRIGHAM YOUNG UNIVERSITY / THE STORY BEHIND THE COLORS

# More Than One Shade of Blue

Deck: Blue and white have been part of BYU for more than a century. The meaning has endured even as the shades of blue have changed.

### The colors began with an idea

Before the famous Y appeared on the mountain, and long before blue jerseys filled the stadium, Brigham Young Academy used blue and white to express something about itself.

A May 1891 commencement program featured ribbons in the two colors, each with a stated meaning: white for purity and blue for truth. According to [BYU Magazine](https://magazine.byu.edu/article/pure-and-true-white-and-blue/), those colors had become part of the school's identity well before modern athletic branding.

Their influence soon reached campus publications and music. A student newspaper called *The White and Blue* began publishing in 1898, and a college song written by Annie Pike Greenwood in 1899 celebrated the pairing.

### Blue has never been just one shade

Open BYU's early publications and a surprising detail emerges: its blue wasn't always the same blue.

A 1905 issue of *The White and Blue* wore a strikingly dark cover. BYU's first yearbook, published in 1909, displayed a sky-blue Y. The 1911 *Banyan* yearbook featured another rich shade. As [BYU Magazine's historical survey](https://magazine.byu.edu/article/pure-and-true-white-and-blue/) illustrates, generations of students recognized their school in different blues.

That makes the affection for both royal and navy easier to understand. Their story is not a contest for the one true shade. It is a continuation of a much older tradition.

### The royal years

For many Cougar fans, royal blue brings back memories of the teams they grew up cheering for.

BYU football introduced a royal-blue helmet in 1964. In 1965, the royal-helmet Cougars claimed their first conference football championship. White helmets with blue stripes returned in 1969, creating a look associated with decades of football under LaVell Edwards.

The colors became familiar symbols of game days, memorable victories, and the experience of cheering together. [BYU Athletics' account of its helmet history](https://byucougars.com/news/2021/03/01/byu-football-announces-two-new-helmet-designs) traces that evolution.

### A darker blue, and a connection to the past

In 1999, BYU introduced a dramatically different football look, including a navy helmet and new uniforms and marks. The change gave another generation a distinctive version of Cougar blue.

The traditional white helmet and classic uniform styling returned in 2005, while the darker blue remained part of the design. Then, in 2021, the football program deliberately celebrated both royal and navy by introducing throwback helmets that honored different eras of BYU history.

As [BYU Magazine described](https://magazine.byu.edu/article/a-royal-and-navy-army/), the helmets were designed to remember the players and teams who had helped build the program. Different shades could honor the same tradition.

### Beyond the stadium

Blue and white have a life beyond uniforms.

In 1906, BYU students and faculty built the giant white Y on the mountain above Provo. Whitewashing it became part of Y Day beginning in 1907, connecting generations of students through a shared campus tradition. The Y's history doesn't prove it was originally painted white because white was a school color, but it remains one of the university's most recognizable symbols. Read more in [BYU Magazine's history of the Y](https://magazine.byu.edu/article/an-ode-to-the-y/).

And at Homecoming, True Blue Foam turns school spirit into a playful experience as students slide through bright blue foam. [BYU photographer Jaren Wilkey's account](https://magazine.byu.edu/article/award-winning-views-byu/) captures the joy of that tradition.

### One school, many shades

Navy and white are central to BYU's contemporary visual identity, while royal blue remains deeply meaningful to generations of Cougar fans.

The students who recognized white and blue in 1891 could hardly have imagined all the helmets, yearbooks, games, and celebrations still to come. But the pairing they embraced has remained a thread connecting people across more than a century.

At BYU, there has been more than one shade of blue. There has always been a reason to celebrate the white beside it.

## References to render at bottom of public page

Heading: Sources and further reading
Intro (optional): Explore the university-published materials behind this story.

1. BYU Magazine, "Pure and True White and Blue" (Fall 2016): https://magazine.byu.edu/article/pure-and-true-white-and-blue/
2. BYU Athletics, "BYU Football Announces Two New Helmet Designs" (March 1, 2021): https://byucougars.com/news/2021/03/01/byu-football-announces-two-new-helmet-designs
3. BYU Magazine, "A Royal (and Navy) Army" (Summer 2021): https://magazine.byu.edu/article/a-royal-and-navy-army/
4. BYU Magazine, "An Ode to the Y" (Fall 2016): https://magazine.byu.edu/article/an-ode-to-the-y/
5. BYU Magazine, "Award-Winning Views of BYU" (Summer 2016): https://magazine.byu.edu/article/award-winning-views-byu/
6. BYU Marriott School of Business, "Color Palette" (current reference; year not stated): https://marriott.byu.edu/brand/identity/color-palette/

Use publisher, title, and date only where verified. These six sources are enough for the first web article. Keep the larger fact ledger and additional archival leads in the private research dossier, not necessarily in the on-page bibliography.

## Main BYU school-profile teaser (only after route exists)

Under the existing "The Colors We Wear" showcase:

"At BYU, blue and white have been part of school life since an 1891 commencement program connected them with truth and purity. Their shades have changed, but the tradition has endured."

Link text: "Discover the story behind BYU's colors"
Destination: `/schools/brigham-young/colors`

Do not add a story link to Arizona State or other schools until a real page is implemented for them. Other main-profile showcases remain unchanged.

## Suggested reading experience

1. Breadcrumb back to BYU profile and a clear editorial header.
2. Current navy-and-white paired showcase, with names, not hex numbers.
3. Opening 1891 story as the emotional hook.
4. Beautifully spaced sections with a few optional typographic date markers (1891, 1964, 1999, 2021) that support rather than replace the story.
5. A compact, clearly distinguished "Royal through the years" feature; if showing a royal field, use a modern verified reference and avoid asserting an exact period color.
6. Y Mountain and True Blue Foam vignettes as school-life traditions.
7. Conclusion, a visible "Sources and further reading" section, and a clear return to BYU profile.

Use CTG's established heritage teal, ivory, brass, and collegiate typography as a quiet frame. School colors must be shown respectfully and prominently. No unapproved stock photography or default university marks.

## Technical / publication instructions

- Inspect the existing Next.js 16 App Router route and CSS setup before choosing implementation details.
- Prefer a version-controlled article/content module in the repository and a reusable layout for future school color stories; do not introduce a CMS, new database fields, new dependencies, or MDX integration solely for the BYU pilot.
- Use Next.js route `/schools/brigham-young/colors` (or the equivalent dynamic segment implementation) and make non-implemented schools return a real 404, not a generic empty template.
- Preserve the existing `app/schools/[slug]/page.tsx` hero and approved 50/50 `The Colors We Wear` section, except for adding the BYU-only verified teaser and live link.
- Add page metadata, meaningful heading hierarchy, semantic accessible links, appropriate contrast on navy and white, and responsiveness at 320/375/393/430/1280 pixels.
- Test keyboard navigation and links. Recheck official source URLs before deployment. Do not use image assets unless separately cleared.
- Keep the draft local and uncommitted until the owner reviews screenshots. Never touch `AGENTS.md`; no Supabase writes, pushing, merging, or deploying without explicit approval.
- Existing unrelated About-page hydration error #418 should be tracked and investigated before a production merge, without derailing this isolated feature.

## Research record

See `docs/research/BYU_Colors_Research_Dossier.md` for full source-by-claim notes, archival leads, and unresolved questions.
