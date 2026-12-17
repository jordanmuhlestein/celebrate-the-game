import maacAsunNecUac from "./maac-asun-nec-uac.json";
import westHorizonSummit from "./big-west-horizon-summit.json";
import caaSoConBigSouth from "./caa-socon-big-south.json";
import ivyPatriotAmerica from "./ivy-patriot-america-east.json";
import bigEast from "./big-east.json";
import mountainWest from "./mountain-west.json";
import a10MvcWcc from "./a10-mvc-wcc.json";
import threeConferences from "./southland-ovc-big-sky.json";
import swacMeac from "./swac-meac.json";
import campusCourts from "./campus-courts.json";
import fbsCompletion from "./fbs-completion-stories.json";
import fbsSouthwest from "./fbs-southwest-stories.json";
import fbsNevada from "./fbs-nevada-stories.json";
import fbsAirForceWyoming from "./fbs-air-force-wyoming-stories.json";
import fbsAcademies from "./fbs-academies-stories.json";
import cusaFinal from "./cusa-final-stories.json";
import cusaFiuLiberty from "./cusa-fiu-liberty-stories.json";
import cusaJaxKennesaw from "./cusa-jax-kennesaw-stories.json";
import cusaNewcomers from "./cusa-newcomers-stories.json";
import cusaOpening from "./cusa-opening-stories.json";
import macFinal from "./mac-final-stories.json";
import macMichigan from "./mac-michigan-stories.json";
import macCardinalsBulls from "./mac-cardinals-bulls-stories.json";
import macI75 from "./mac-i75-stories.json";
import macOpening from "./mac-opening-stories.json";
import sunBeltSouth from "./sun-belt-south-stories.json";
import sunBeltUlmOdu from "./sun-belt-ulm-odu-stories.json";
import sunBeltLouisiana from "./sun-belt-louisiana-stories.json";
import sunBeltFinal from "./sun-belt-final-stories.json";
import sunBeltCoastalGeorgia from "./sun-belt-coastal-georgia-stories.json";
import sunBeltOpening from "./sun-belt-opening-stories.json";
import americanFinal from "./american-final-stories.json";
import americanFlorida from "./american-florida-stories.json";
import americanCarolina from "./american-carolina-stories.json";
import americanGulf from "./american-gulf-stories.json";
import athleticsColors from "@/lib/verifiedAthleticColorPalettes.json";
import initial from "./stories.json";
import expanded from "./expanded-stories.json";
import accGroupOne from "./acc-group-one-stories.json";
import americanCentral from "./american-central-stories.json";
import americanOpening from "./american-opening-stories.json";
import big12Final from "./big-12-final-stories.json";
import big12Middle from "./big-12-middle-stories.json";
import big12Opening from "./big-12-opening-stories.json";
import secFinal from "./sec-final-stories.json";
import secMiddle from "./sec-middle-stories.json";
import secOpening from "./sec-opening-stories.json";
import bigTenPacific from "./big-ten-pacific-stories.json";
import bigTenEast from "./big-ten-east-stories.json";
import bigTenWest from "./big-ten-west-stories.json";
import bigTenMichigan from "./big-ten-michigan-stories.json";
import bigTenIllinois from "./big-ten-illinois-stories.json";
import bigTenOpening from "./big-ten-opening-stories.json";
import pac12Final from "./pac-12-final-stories.json";
import pac12Northwest from "./pac-12-northwest-stories.json";
import pac12Next from "./pac-12-next-stories.json";
import pac12Opening from "./pac-12-opening-stories.json";
import accGroupTwo from "./acc-group-two-stories.json";
import { accGroupOneLineup, accGroupTwoLineup, basketballLineup } from "./lineup";
import { teamLabels, type BasketballTeam } from "./sports";

export const basketballFixtureEnabled = () =>
  process.env.NEXT_PUBLIC_CTG_FIXTURE_MODE === "1" || process.env.CTG_PREVIEW_FIXTURES === "1";

const accGroupOneEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_ACC_GROUP_ONE === "1";
const accGroupTwoEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_ACC_GROUP_TWO === "1";
const gonzagaEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_GONZAGA === "1";
const pac12NextEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_PAC12_NEXT === "1";
const pac12NorthwestEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_PAC12_NORTHWEST === "1";
const pac12FinalEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_PAC12_FINAL === "1";
const bigTenOpeningEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_BIG_TEN_OPENING === "1";
const bigTenIllinoisEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_BIG_TEN_ILLINOIS === "1";
const bigTenMichiganEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_BIG_TEN_MICHIGAN === "1";
const bigTenWestEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_BIG_TEN_WEST === "1";
const bigTenEastEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_BIG_TEN_EAST === "1";
const bigTenPacificEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_BIG_TEN_PACIFIC === "1";
const secOpeningEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_SEC_OPENING === "1";
const secMiddleEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_SEC_MIDDLE === "1";
const secFinalEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_SEC_FINAL === "1";
const big12OpeningEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_BIG_12_OPENING === "1";
const big12MiddleEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_BIG_12_MIDDLE === "1";
const big12FinalEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_BIG_12_FINAL === "1";
const americanOpeningEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_AMERICAN_OPENING === "1";
const americanCentralEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_AMERICAN_CENTRAL === "1";
const americanGulfEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_AMERICAN_GULF === "1";
const americanCarolinaEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_AMERICAN_CAROLINA === "1";
const americanFloridaEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_AMERICAN_FLORIDA === "1";
const americanFinalEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_AMERICAN_FINAL === "1";
const sunBeltOpeningEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_SUN_BELT_OPENING === "1";
const sunBeltCoastalGeorgiaEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_SUN_BELT_COASTAL_GEORGIA === "1";
const sunBeltFinalEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_SUN_BELT_FINAL === "1";
const sunBeltLouisianaEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_SUN_BELT_LOUISIANA === "1";
const sunBeltUlmOduEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_SUN_BELT_ULM_ODU === "1";
const sunBeltSouthEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_SUN_BELT_SOUTH === "1";
const macOpeningEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_MAC_OPENING === "1";
const macI75Enabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_MAC_I75 === "1";
const macCardinalsBullsEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_MAC_CARDINALS_BULLS === "1";
const macMichiganEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_MAC_MICHIGAN === "1";
const macFinalEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_MAC_FINAL === "1";
const cusaOpeningEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_CUSA_OPENING === "1";
const cusaNewcomersEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_CUSA_NEWCOMERS === "1";
const cusaJaxKennesawEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_CUSA_JAX_KENNESAW === "1";
const cusaFiuLibertyEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_CUSA_FIU_LIBERTY === "1";
const cusaFinalEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_CUSA_FINAL === "1";
const fbsAcademiesEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_FBS_ACADEMIES === "1";
const fbsAirForceWyomingEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_FBS_AIR_FORCE_WYOMING === "1";
const fbsNevadaEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_FBS_NEVADA === "1";
const fbsSouthwestEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_FBS_SOUTHWEST === "1";
const fbsCompletionEnabled = basketballFixtureEnabled() || process.env.CTG_BASKETBALL_FBS_COMPLETION === "1";
const activeLineup = {
  ...basketballLineup,
  ...campusCourts.schools, ...swacMeac.schools, ...threeConferences.schools, ...a10MvcWcc.schools, ...mountainWest.schools, ...bigEast.schools, ...ivyPatriotAmerica.schools, ...caaSoConBigSouth.schools, ...westHorizonSummit.schools, ...maacAsunNecUac.schools,
  ...(fbsCompletionEnabled ? {
    hawaii: { label: "Hawai‘i", name: "University of Hawai‘i at Mānoa" },
    "san-jose-state-": { label: "San José State", name: "San José State University" },
    "northern-illinois": { label: "Northern Illinois", name: "Northern Illinois University" },
    "north-dakota-state": { label: "North Dakota State", name: "North Dakota State University" },
    "sacramento-state": { label: "Sacramento State", name: "Sacramento State" },
  } : {}),
  ...(fbsSouthwestEnabled ? {
    "new-mexico": { label: "New Mexico", name: "University of New Mexico" },
    utep: { label: "UTEP", name: "University of Texas at El Paso" },
  } : {}),
  ...(fbsNevadaEnabled ? {
    "nevada-reno": { label: "Nevada", name: "University of Nevada, Reno" },
    "nevada---las-vegas": { label: "UNLV", name: "University of Nevada, Las Vegas" },
  } : {}),
  ...(fbsAirForceWyomingEnabled ? {
    "air-force": { label: "Air Force", name: "United States Air Force Academy" },
    wyoming: { label: "Wyoming", name: "University of Wyoming" },
  } : {}),
  ...(fbsAcademiesEnabled ? {
    army: { label: "Army", name: "United States Military Academy" },
    navy: { label: "Navy", name: "United States Naval Academy" },
  } : {}),
  ...(cusaFinalEnabled ? {
    "new-mexico-state": { label: "New Mexico State", name: "New Mexico State University" },
    "sam-houston-state": { label: "Sam Houston", name: "Sam Houston State University" },
  } : {}),
  ...(cusaFiuLibertyEnabled ? {
    "florida-international": { label: "FIU", name: "Florida International University" },
    liberty: { label: "Liberty", name: "Liberty University" },
  } : {}),
  ...(cusaJaxKennesawEnabled ? {
    "jacksonville-state": { label: "Jax State", name: "Jacksonville State University" },
    "kennesaw-state": { label: "Kennesaw State", name: "Kennesaw State University" },
  } : {}),
  ...(cusaNewcomersEnabled ? {
    delaware: { label: "Delaware", name: "University of Delaware" },
    "missouri-state": { label: "Missouri State", name: "Missouri State University" },
  } : {}),
  ...(cusaOpeningEnabled ? {
    "middle-tennessee-state": { label: "Middle Tennessee", name: "Middle Tennessee State University" },
    "western-kentucky": { label: "WKU", name: "Western Kentucky University" },
  } : {}),
  ...(macFinalEnabled ? {
    "miami-(ohio)": { label: "Miami (Ohio)", name: "Miami University" },
    ohio: { label: "Ohio", name: "Ohio University" },
    umass: { label: "UMass", name: "University of Massachusetts Amherst" },
  } : {}),
  ...(macMichiganEnabled ? {
    "central-michigan": { label: "Central Michigan", name: "Central Michigan University" },
    "eastern-michigan": { label: "Eastern Michigan", name: "Eastern Michigan University" },
    "western-michigan": { label: "Western Michigan", name: "Western Michigan University" },
  } : {}),
  ...(macCardinalsBullsEnabled ? {
    "ball-state": { label: "Ball State", name: "Ball State University" },
    buffalo: { label: "Buffalo", name: "University at Buffalo" },
  } : {}),
  ...(macI75Enabled ? {
    "bowling-green": { label: "Bowling Green", name: "Bowling Green State University" },
    toledo: { label: "Toledo", name: "University of Toledo" },
  } : {}),
  ...(macOpeningEnabled ? {
    akron: { label: "Akron", name: "University of Akron" },
    "kent-state": { label: "Kent State", name: "Kent State University" },
  } : {}),
  ...(sunBeltSouthEnabled ? {
    "south-alabama": { label: "South Alabama", name: "University of South Alabama" },
    "southern-mississippi": { label: "Southern Miss", name: "University of Southern Mississippi" },
    troy: { label: "Troy", name: "Troy University" },
  } : {}),
  ...(sunBeltUlmOduEnabled ? {
    "louisiana-monroe": { label: "ULM", name: "University of Louisiana Monroe" },
    "old-dominion": { label: "Old Dominion", name: "Old Dominion University" },
  } : {}),
  ...(sunBeltLouisianaEnabled ? {
    louisiana: { label: "Louisiana", name: "University of Louisiana at Lafayette" },
    "louisiana-tech": { label: "Louisiana Tech", name: "Louisiana Tech University" },
  } : {}),
  ...(sunBeltFinalEnabled ? {
    "georgia-state": { label: "Georgia State", name: "Georgia State University" },
    "james-madison": { label: "James Madison", name: "James Madison University" },
    marshall: { label: "Marshall", name: "Marshall University" },
  } : {}),
  ...(sunBeltCoastalGeorgiaEnabled ? {
    "coastal-carolina": { label: "Coastal Carolina", name: "Coastal Carolina University" },
    "georgia-southern": { label: "Georgia Southern", name: "Georgia Southern University" },
  } : {}),
  ...(sunBeltOpeningEnabled ? {
    "appalachian-state": { label: "App State", name: "Appalachian State University" },
    "arkansas-state": { label: "Arkansas State", name: "Arkansas State University" },
  } : {}),
  ...(americanFinalEnabled ? {
    "north-texas": { label: "North Texas", name: "University of North Texas" },
    utsa: { label: "UTSA", name: "University of Texas at San Antonio" },
    "wichita-state": { label: "Wichita State", name: "Wichita State University", color: "#FFDB00" },
  } : {}),
  ...(americanFloridaEnabled ? {
    "florida-atlantic": { label: "Florida Atlantic", name: "Florida Atlantic University" },
    usf: { label: "South Florida", name: "University of South Florida" },
  } : {}),
  ...(americanCarolinaEnabled ? {
    charlotte: { label: "Charlotte", name: "University of North Carolina at Charlotte" },
    "east-carolina": { label: "East Carolina", name: "East Carolina University" },
  } : {}),
  ...(americanGulfEnabled ? {
    uab: { label: "UAB", name: "University of Alabama at Birmingham" },
    rice: { label: "Rice", name: "Rice University" },
  } : {}),
  ...(americanCentralEnabled ? {
    tulsa: { label: "Tulsa", name: "University of Tulsa" },
    tulane: { label: "Tulane", name: "Tulane University" },
  } : {}),
  ...(americanOpeningEnabled ? {
    memphis: { label: "Memphis", name: "University of Memphis" },
    temple: { label: "Temple", name: "Temple University" },
  } : {}),
  ...(big12FinalEnabled ? {
    cincinnati: { label: "Cincinnati", name: "University of Cincinnati" },
    "iowa-state": { label: "Iowa State", name: "Iowa State University" },
    "oklahoma-state": { label: "Oklahoma State", name: "Oklahoma State University" },
    "west-virginia": { label: "West Virginia", name: "West Virginia University" },
  } : {}),
  ...(big12MiddleEnabled ? {
    baylor: { label: "Baylor", name: "Baylor University" },
    tcu: { label: "TCU", name: "Texas Christian University" },
    "texas-tech": { label: "Texas Tech", name: "Texas Tech University" },
    houston: { label: "Houston", name: "University of Houston" },
  } : {}),
  ...(big12OpeningEnabled ? {
    arizona: { label: "Arizona", name: "University of Arizona" },
    "arizona-state": { label: "Arizona State", name: "Arizona State University" },
    colorado: { label: "Colorado", name: "University of Colorado Boulder" },
    ucf: { label: "UCF", name: "University of Central Florida" },
  } : {}),
  ...(secFinalEnabled ? {
    arkansas: { label: "Arkansas", name: "University of Arkansas" },
    missouri: { label: "Missouri", name: "University of Missouri" },
    oklahoma: { label: "Oklahoma", name: "University of Oklahoma" },
    texas: { label: "Texas", name: "University of Texas at Austin" },
    "texas-am": { label: "Texas A&M", name: "Texas A&M University" },
  } : {}),
  ...(secMiddleEnabled ? {
    florida: { label: "Florida", name: "University of Florida" },
    georgia: { label: "Georgia", name: "University of Georgia" },
    "ole-miss": { label: "Ole Miss", name: "University of Mississippi" },
    "mississippi-state": { label: "Mississippi State", name: "Mississippi State University" },
  } : {}),
  ...(secOpeningEnabled ? {
    alabama: { label: "Alabama", name: "University of Alabama" },
    auburn: { label: "Auburn", name: "Auburn University" },
    kentucky: { label: "Kentucky", name: "University of Kentucky" },
    vanderbilt: { label: "Vanderbilt", name: "Vanderbilt University" },
  } : {}),
  ...(bigTenPacificEnabled ? {
    "oregon": { label: "Oregon", name: "University of Oregon" },
    "washington": { label: "Washington", name: "University of Washington" },
    "ucla": { label: "UCLA", name: "University of California, Los Angeles" },
    "usc": { label: "USC", name: "University of Southern California" },
  } : {}),
  ...(bigTenEastEnabled ? {
    "ohio-state": { label: "Ohio State", name: "The Ohio State University" },
    "penn-state": { label: "Penn State", name: "Pennsylvania State University" },
    "maryland": { label: "Maryland", name: "University of Maryland" },
    "rutgers": { label: "Rutgers", name: "Rutgers University" },
  } : {}),
  ...(bigTenWestEnabled ? {
    iowa: { label: "Iowa", name: "University of Iowa" },
    minnesota: { label: "Minnesota", name: "University of Minnesota" },
    nebraska: { label: "Nebraska", name: "University of Nebraska–Lincoln" },
    wisconsin: { label: "Wisconsin", name: "University of Wisconsin–Madison" },
  } : {}),
  ...(bigTenMichiganEnabled ? {
    michigan: { label: "Michigan", name: "University of Michigan" },
    "michigan-state": { label: "Michigan State", name: "Michigan State University" },
  } : {}),
  ...(bigTenIllinoisEnabled ? {
    illinois: { label: "Illinois", name: "University of Illinois Urbana-Champaign" },
    northwestern: { label: "Northwestern", name: "Northwestern University" },
  } : {}),
  ...(bigTenOpeningEnabled ? {
    indiana: { label: "Indiana", name: "Indiana University" },
    purdue: { label: "Purdue", name: "Purdue University" },
  } : {}),
  ...(pac12FinalEnabled ? {
    "boise-state": { label: "Boise State", name: "Boise State University" },
    "colorado-state": { label: "Colorado State", name: "Colorado State University" },
    "fresno-state": { label: "Fresno State", name: "California State University, Fresno" },
    "texas-state": { label: "Texas State", name: "Texas State University" },
  } : {}),
  ...(pac12NorthwestEnabled ? {
    "oregon-state": { label: "Oregon State", name: "Oregon State University" },
    "washington-state": { label: "Washington State", name: "Washington State University" },
  } : {}),
  ...(pac12NextEnabled ? {
    "utah-state": { label: "Utah State", name: "Utah State University" },
    "san-diego-state": { label: "San Diego State", name: "San Diego State University" },
  } : {}),
  ...(accGroupOneEnabled ? accGroupOneLineup : {}),
  ...(accGroupTwoEnabled ? accGroupTwoLineup : {}),
  ...(gonzagaEnabled ? { gonzaga: { label: "Gonzaga", name: "Gonzaga University" } } : {}),
};

const data = {
  sources: { ...initial.sources, ...campusCourts.sources, ...swacMeac.sources, ...threeConferences.sources, ...a10MvcWcc.sources, ...mountainWest.sources, ...bigEast.sources, ...ivyPatriotAmerica.sources, ...caaSoConBigSouth.sources, ...westHorizonSummit.sources, ...maacAsunNecUac.sources, ...expanded.sources, ...accGroupOne.sources, ...accGroupTwo.sources, ...pac12Opening.sources, ...pac12Next.sources, ...pac12Northwest.sources, ...pac12Final.sources, ...bigTenOpening.sources, ...bigTenIllinois.sources, ...bigTenMichigan.sources, ...bigTenWest.sources, ...bigTenEast.sources, ...bigTenPacific.sources, ...secOpening.sources, ...secMiddle.sources, ...secFinal.sources, ...big12Opening.sources, ...big12Middle.sources, ...big12Final.sources, ...americanOpening.sources, ...americanCentral.sources, ...americanGulf.sources, ...americanCarolina.sources, ...americanFlorida.sources, ...americanFinal.sources, ...sunBeltOpening.sources, ...sunBeltCoastalGeorgia.sources, ...sunBeltFinal.sources, ...sunBeltLouisiana.sources, ...sunBeltUlmOdu.sources, ...sunBeltSouth.sources, ...macOpening.sources, ...macI75.sources, ...macCardinalsBulls.sources, ...macMichigan.sources, ...macFinal.sources, ...cusaOpening.sources, ...cusaNewcomers.sources, ...cusaJaxKennesaw.sources, ...cusaFiuLiberty.sources, ...cusaFinal.sources, ...fbsAcademies.sources, ...fbsAirForceWyoming.sources, ...fbsNevada.sources, ...fbsSouthwest.sources, ...fbsCompletion.sources },
  articles: { ...initial.articles, ...campusCourts.articles, ...swacMeac.articles, ...threeConferences.articles, ...a10MvcWcc.articles, ...mountainWest.articles, ...bigEast.articles, ...ivyPatriotAmerica.articles, ...caaSoConBigSouth.articles, ...westHorizonSummit.articles, ...maacAsunNecUac.articles, ...expanded.articles, ...(accGroupOneEnabled ? accGroupOne.articles : {}), ...(accGroupTwoEnabled ? accGroupTwo.articles : {}), ...(gonzagaEnabled ? pac12Opening.articles : {}), ...(pac12NextEnabled ? pac12Next.articles : {}), ...(pac12NorthwestEnabled ? pac12Northwest.articles : {}), ...(pac12FinalEnabled ? pac12Final.articles : {}), ...(bigTenOpeningEnabled ? bigTenOpening.articles : {}), ...(bigTenIllinoisEnabled ? bigTenIllinois.articles : {}), ...(bigTenMichiganEnabled ? bigTenMichigan.articles : {}), ...(bigTenWestEnabled ? bigTenWest.articles : {}), ...(bigTenEastEnabled ? bigTenEast.articles : {}), ...(bigTenPacificEnabled ? bigTenPacific.articles : {}), ...(secOpeningEnabled ? secOpening.articles : {}), ...(secMiddleEnabled ? secMiddle.articles : {}), ...(secFinalEnabled ? secFinal.articles : {}), ...(big12OpeningEnabled ? big12Opening.articles : {}), ...(big12MiddleEnabled ? big12Middle.articles : {}), ...(big12FinalEnabled ? big12Final.articles : {}), ...(americanOpeningEnabled ? americanOpening.articles : {}), ...(americanCentralEnabled ? americanCentral.articles : {}), ...(americanGulfEnabled ? americanGulf.articles : {}), ...(americanCarolinaEnabled ? americanCarolina.articles : {}), ...(americanFloridaEnabled ? americanFlorida.articles : {}), ...(americanFinalEnabled ? americanFinal.articles : {}), ...(sunBeltOpeningEnabled ? sunBeltOpening.articles : {}), ...(sunBeltCoastalGeorgiaEnabled ? sunBeltCoastalGeorgia.articles : {}), ...(sunBeltFinalEnabled ? sunBeltFinal.articles : {}), ...(sunBeltLouisianaEnabled ? sunBeltLouisiana.articles : {}), ...(sunBeltUlmOduEnabled ? sunBeltUlmOdu.articles : {}), ...(sunBeltSouthEnabled ? sunBeltSouth.articles : {}), ...(macOpeningEnabled ? macOpening.articles : {}), ...(macI75Enabled ? macI75.articles : {}), ...(macCardinalsBullsEnabled ? macCardinalsBulls.articles : {}), ...(macMichiganEnabled ? macMichigan.articles : {}), ...(macFinalEnabled ? macFinal.articles : {}), ...(cusaOpeningEnabled ? cusaOpening.articles : {}), ...(cusaNewcomersEnabled ? cusaNewcomers.articles : {}), ...(cusaJaxKennesawEnabled ? cusaJaxKennesaw.articles : {}), ...(cusaFiuLibertyEnabled ? cusaFiuLiberty.articles : {}), ...(cusaFinalEnabled ? cusaFinal.articles : {}), ...(fbsAcademiesEnabled ? fbsAcademies.articles : {}), ...(fbsAirForceWyomingEnabled ? fbsAirForceWyoming.articles : {}), ...(fbsNevadaEnabled ? fbsNevada.articles : {}), ...(fbsSouthwestEnabled ? fbsSouthwest.articles : {}), ...(fbsCompletionEnabled ? fbsCompletion.articles : {}) },
  experiences: [...initial.experiences, ...campusCourts.experiences, ...swacMeac.experiences, ...threeConferences.experiences, ...a10MvcWcc.experiences, ...mountainWest.experiences, ...bigEast.experiences, ...ivyPatriotAmerica.experiences, ...caaSoConBigSouth.experiences, ...westHorizonSummit.experiences, ...maacAsunNecUac.experiences, ...expanded.experiences, ...(accGroupOneEnabled ? accGroupOne.experiences : []), ...(accGroupTwoEnabled ? accGroupTwo.experiences : []), ...(gonzagaEnabled ? pac12Opening.experiences : []), ...(pac12NextEnabled ? pac12Next.experiences : []), ...(pac12NorthwestEnabled ? pac12Northwest.experiences : []), ...(pac12FinalEnabled ? pac12Final.experiences : []), ...(bigTenOpeningEnabled ? bigTenOpening.experiences : []), ...(bigTenIllinoisEnabled ? bigTenIllinois.experiences : []), ...(bigTenMichiganEnabled ? bigTenMichigan.experiences : []), ...(bigTenWestEnabled ? bigTenWest.experiences : []), ...(bigTenEastEnabled ? bigTenEast.experiences : []), ...(bigTenPacificEnabled ? bigTenPacific.experiences : []), ...(secOpeningEnabled ? secOpening.experiences : []), ...(secMiddleEnabled ? secMiddle.experiences : []), ...(secFinalEnabled ? secFinal.experiences : []), ...(big12OpeningEnabled ? big12Opening.experiences : []), ...(big12MiddleEnabled ? big12Middle.experiences : []), ...(big12FinalEnabled ? big12Final.experiences : []), ...(americanOpeningEnabled ? americanOpening.experiences : []), ...(americanCentralEnabled ? americanCentral.experiences : []), ...(americanGulfEnabled ? americanGulf.experiences : []), ...(americanCarolinaEnabled ? americanCarolina.experiences : []), ...(americanFloridaEnabled ? americanFlorida.experiences : []), ...(americanFinalEnabled ? americanFinal.experiences : []), ...(sunBeltOpeningEnabled ? sunBeltOpening.experiences : []), ...(sunBeltCoastalGeorgiaEnabled ? sunBeltCoastalGeorgia.experiences : []), ...(sunBeltFinalEnabled ? sunBeltFinal.experiences : []), ...(sunBeltLouisianaEnabled ? sunBeltLouisiana.experiences : []), ...(sunBeltUlmOduEnabled ? sunBeltUlmOdu.experiences : []), ...(sunBeltSouthEnabled ? sunBeltSouth.experiences : []), ...(macOpeningEnabled ? macOpening.experiences : []), ...(macI75Enabled ? macI75.experiences : []), ...(macCardinalsBullsEnabled ? macCardinalsBulls.experiences : []), ...(macMichiganEnabled ? macMichigan.experiences : []), ...(macFinalEnabled ? macFinal.experiences : []), ...(cusaOpeningEnabled ? cusaOpening.experiences : []), ...(cusaNewcomersEnabled ? cusaNewcomers.experiences : []), ...(cusaJaxKennesawEnabled ? cusaJaxKennesaw.experiences : []), ...(cusaFiuLibertyEnabled ? cusaFiuLiberty.experiences : []), ...(cusaFinalEnabled ? cusaFinal.experiences : []), ...(fbsAcademiesEnabled ? fbsAcademies.experiences : []), ...(fbsAirForceWyomingEnabled ? fbsAirForceWyoming.experiences : []), ...(fbsNevadaEnabled ? fbsNevada.experiences : []), ...(fbsSouthwestEnabled ? fbsSouthwest.experiences : []), ...(fbsCompletionEnabled ? fbsCompletion.experiences : [])],
};

export const basketballPreviewEnabled = () =>
  basketballFixtureEnabled() || process.env.CTG_BASKETBALL_PILOT === "1";

export function basketballLaunchFeatureVisible(now: Date) {
  if (basketballFixtureEnabled()) return true;
  const end = Date.parse(process.env.CTG_BASKETBALL_LAUNCH_FEATURE_UNTIL ?? "");
  return basketballPreviewEnabled() && Number.isFinite(end) && now.getTime() < end;
}

export const basketballSchools: Record<string, { label: string; name: string; color: string }> =
  Object.fromEntries(Object.entries(activeLineup).map(([slug, school]) => [
    slug, { ...school, color: ("color" in school ? school.color : undefined) ?? athleticsColors[slug as keyof typeof athleticsColors]?.primary[0]?.hex ?? "#234448" },
  ]));

export const basketballTeams = ["men", "women"] as const;
export const pilotExperiences = data.experiences.map((story) => ({
  ...story,
  sports: story.sports as BasketballTeam[],
}));
export const pilotArticles = Object.entries(data.articles).map(([slug, story]) => ({
  ...story,
  slug,
  team: story.sports[0] as BasketballTeam,
}));

export function hasBasketballCoverage(slug: string) {
  return basketballPreviewEnabled() && Object.hasOwn(basketballSchools, slug);
}

export function basketballLabels(sports: readonly BasketballTeam[]) {
  return sports.map((sport) => teamLabels[sport]).join(" · ");
}

export function basketballSources(keys: readonly string[]) {
  return keys.map((key) => {
    const [label, href] = data.sources[key as keyof typeof data.sources];
    return { label, href };
  });
}
