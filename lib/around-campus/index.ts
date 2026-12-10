import libertyDelawareUmassCharlotte from "./liberty-delaware-umass-charlotte.json";
import texasCaliforniaHawaiiVirginia from "./texas-california-hawaii-virginia.json";
import plainsHuntsville from "./plains-huntsville.json";
import georgiaTennesseeKentucky from "./georgia-tennessee-kentucky.json";
import fourAlabamaSchools from "./four-alabama-schools.json";
import illinoisMiamiOhio from "./illinois-miami-ohio.json";
import threeMichiganSchools from "./three-michigan-schools.json";
import ballStateIndiana from "./ball-state-indiana.json";
import southernCoastal from "./southern-coastal.json";
import fourNortheastSchools from "./four-northeast-schools.json";
import fourOhioSchools from "./four-ohio-schools.json";
import marshallOhio from "./marshall-ohio.json";
import louisianaUlm from "./louisiana-ulm.json";
import arkansasStateLouisianaTech from "./arkansas-state-louisiana-tech.json";
import gulfFour from "./gulf-four-schools.json";
import usfFloridaAtlantic from "./usf-florida-atlantic.json";
import texasTechNorthTexas from "./texas-tech-north-texas.json";
import baylorTcu from "./baylor-tcu.json";
import riceSmu from "./rice-smu.json";
import utepUtsa from "./utep-utsa.json";
import newMexicoSchools from "./new-mexico-schools.json";
import nevadaUnlv from "./nevada-unlv.json";
import sanDiegoSanJose from "./san-diego-san-jose.json";
import airForceWyoming from "./air-force-wyoming.json";
import armyNavy from "./army-navy.json";
import floridaCincinnatiHouston from "./florida-cincinnati-houston.json";
import secFour from "./sec-four-schools.json";
import temple from "./temple.json";
import pittsburghWestVirginia from "./pittsburgh-west-virginia.json";
import marylandRutgers from "./maryland-rutgers.json";
import entries from "./entries.json";
import georgiaSchools from "./georgia-schools.json";
import kentuckySchools from "./kentucky-schools.json";
import texasSchools from "./texas-schools.json";
import oklahomaSchools from "./oklahoma-schools.json";
import bayAreaSchools from "./bay-area-schools.json";
import upperMidwestSchools from "./upper-midwest-schools.json";
import michiganSchools from "./michigan-schools.json";
import ohioPennsylvaniaSchools from "./ohio-pennsylvania-schools.json";
import oregonSchools from "./oregon-schools.json";
import iowaSchools from "./iowa-schools.json";
import nebraskaColoradoSchools from "./nebraska-colorado-schools.json";
import losAngelesSchools from "./los-angeles-schools.json";
import washingtonSchools from "./washington-schools.json";
import tennesseeSchools from "./tennessee-schools.json";
import indianaSchools from "./indiana-schools.json";
import triangleSchools from "./triangle-schools.json";
import appalachianEastCarolinaSchools from "./appalachian-east-carolina-schools.json";
import jamesMadison from "./james-madison.json";
import virginiaSchools from "./virginia-schools.json";
import raleighWinstonSchools from "./raleigh-winston-schools.json";
import type { ExperiencePhoto } from "@/lib/experiences/byuPilots";

export type CampusPlace = (typeof entries)[number] & {
  photos?: ExperiencePhoto[];
  featuredPhotoId?: string;
  founderQuote?: { text: string; attribution: string };
};

export const campusPlaces: readonly CampusPlace[] = [...entries, ...georgiaSchools, ...kentuckySchools, ...texasSchools, ...oklahomaSchools, ...bayAreaSchools, ...upperMidwestSchools, ...michiganSchools, ...ohioPennsylvaniaSchools, ...oregonSchools, ...iowaSchools, ...nebraskaColoradoSchools, ...losAngelesSchools, ...washingtonSchools, ...tennesseeSchools, ...indianaSchools, ...triangleSchools, ...raleighWinstonSchools, ...appalachianEastCarolinaSchools, ...virginiaSchools, ...jamesMadison, ...marylandRutgers, ...pittsburghWestVirginia, ...temple, ...secFour, ...floridaCincinnatiHouston, ...armyNavy, ...airForceWyoming, ...sanDiegoSanJose, ...nevadaUnlv, ...newMexicoSchools, ...utepUtsa, ...riceSmu, ...baylorTcu, ...texasTechNorthTexas, ...usfFloridaAtlantic, ...gulfFour, ...arkansasStateLouisianaTech, ...louisianaUlm, ...marshallOhio, ...fourOhioSchools, ...fourNortheastSchools, ...southernCoastal, ...ballStateIndiana, ...threeMichiganSchools, ...illinoisMiamiOhio, ...fourAlabamaSchools, ...georgiaTennesseeKentucky, ...plainsHuntsville, ...texasCaliforniaHawaiiVirginia, ...libertyDelawareUmassCharlotte];

export function campusPlaceHref(place: CampusPlace) {
  return `/around-campus/${place.schoolSlug}/${place.slug}`;
}
