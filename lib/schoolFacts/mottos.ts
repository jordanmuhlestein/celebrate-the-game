import { getVerifiedSchoolFacts } from "./pilot";

/** English glosses for existing CTG text, not a claim of official translation.
 * Corrections and institutional translations carry their own sources. */
const translations: Record<string, string> = {
  "esse quam videri": "To be rather than to seem",
  "regnat populus": "The people rule",
  "fiat lux": "Let there be light",
  "scientia sol mentis est": "Knowledge is the sun of the mind",
  "eruditio et religio": "Knowledge and faith",
  "servire": "To serve",
  "spes nova": "New hope",
  "vires, artes, mores": "Strength, skill, character",
  "et docere et rerum exquirere causas": "To teach and to inquire into the causes of things",
  "in tempore": "In time",
  "lux et veritas": "Light and truth",
  "artes, scientia, veritas": "Arts, knowledge, truth",
  "salus populi suprema lex esto": "Let the welfare of the people be the supreme law",
  "ex scientia tridens": "From knowledge, sea power",
  "literis dedicata et omnibus artibus": "Dedicated to letters and all the arts",
  "omnia pro patria": "All for country",
  "lux libertas": "Light and liberty",
  "quaecumque sunt vera": "Whatever things are true",
  "vita, dulcedo, spes": "Life, sweetness, hope",
  "religio doctrina civilitas": "Religion, learning, civility",
  "pro scientia et sapientia": "For knowledge and wisdom",
  "mens agitat molem": "Mind moves matter",
  "veritas et virtus": "Truth and virtue",
  "sol iustitiae et occidentem illustra": "Sun of righteousness, shine upon the West also",
  "veritas liberabit vos": "The truth will set you free",
  "die luft der freiheit weht": "The wind of freedom blows",
  "perseverantia vincit": "Perseverance conquers",
  "veritatem cognoscetis": "You shall know the truth",
  "non sibi sed suis": "Not for oneself, but for one's own",
  "palmam qui meruit ferat": "Let whoever has earned it bear the palm",
  "scientia et humanitas": "Knowledge and humanity",
  "crescere aude": "Dare to grow",
  "pro humanitate": "For humanity",
  "lux sit": "Let there be light",
};
type Motto = {text?: string | null; translation?: string; source?: string; label?: string};
const reviewed: Record<string, Motto> = {
  baylor: {text:"Pro Ecclesia, Pro Texana, Pro Mundo",translation:"For the Church, for Texas, for the world",source:"https://about.web.baylor.edu/values-vision/mission-statement"},
  cincinnati: {text:"Juncta Juvant",translation:"Strength in Unity",source:"https://www.uc.edu/about/marketing-communications/editorial-news/style-guide.html"},
  florida: {text:"Civium in moribus rei publicae salus",translation:"The welfare of the state depends upon the morals of its citizens",source:"https://brandcenter.ufl.edu/the-university-seal/"},
  "miami-(ohio)": {text:"Prodesse Quam Conspici",translation:"To accomplish without being conspicuous",source:"https://miamioh.edu/brand/logos/presidential-seal.html"},
  minnesota: {text:"Commune vinculum omnibus artibus",translation:"A common bond for all the arts",source:"https://regents.umn.edu/history-board-regents"},
  oklahoma: {text:"Civi et Reipublicae",translation:"For the benefit of the citizen and the state",source:"https://www.ou.edu/cas/classicsandletters"},
  umass: {text:"Ense petit placidam sub libertate quietem",translation:"By the sword we seek peace, but peace only under liberty",label:"Historical seal motto",source:"https://www.umass.edu/news/article/new-university-seal-and-brand-mark-unveiled-umass-amherst-providing-distinctive"},
  wisconsin: {text:"Numen Lumen",translation:"God our light",source:"https://chancellor.wisc.edu/past-presidents-and-chancellors/"},
  missouri: {text:"Salus Populi Suprema Lex Esto",translation:"Let the welfare of the people be the supreme law",label:"Missouri state motto (institutional attribution unverified)"},
};
export function getSchoolMotto(slug:string, stored?:string|null): Motto {
  const pilot=getVerifiedSchoolFacts(slug)?.motto;
  if(pilot)return {text:pilot.text,translation:pilot.translation,source:pilot.source.href};
  if(reviewed[slug])return reviewed[slug];
  const text=stored?.trim();
  if(!text)return {};
  const translation=translations[text.toLowerCase()];
  return {text,translation:translation ? "English: "+translation : undefined};
}
