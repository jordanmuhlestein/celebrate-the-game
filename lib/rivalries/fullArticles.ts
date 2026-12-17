import { winterArticles } from "./winter-basketball";
import { hawaiiHiloBasketball, hawaiiHiloBasketballArticle, niuUicBasketball, niuUicBasketballArticle, niuWesternIllinoisBasketball, niuWesternIllinoisBasketballArticle } from "./fbs-completion-basketball";
import { airForceArmyBasketball, airForceArmyBasketballArticle, airForceNavyBasketball, airForceNavyBasketballArticle, wyomingColoradoStateBasketball, wyomingColoradoStateBasketballArticle } from "./fbs-air-force-wyoming-basketball";
import { samHoustonSfaBasketball, samHoustonSfaBasketballArticle } from "./sam-houston-sfa-basketball";
import { libertyRadfordBasketball, libertyRadfordBasketballArticle } from "./liberty-radford-basketball";
import { delawareRouteOne, delawareRouteOneArticle, missouriWomensBasketball, missouriWomensBasketballArticle, missouriStateSouthernIllinois, missouriStateSouthernIllinoisArticle } from "./cusa-newcomers-basketball";
import { umassRhodeIslandBasketball, umassRhodeIslandBasketballArticle } from "./umass-rhode-island-basketball";
import { michiganMacBasketball, michiganMacBasketballArticle } from "./michigan-mac-basketball";
import { ballStateMiamiBasketball, ballStateMiamiBasketballArticle, buffaloCanisiusBasketball, buffaloCanisiusBasketballArticle } from "./mac-cardinals-bulls";
import { southernMissLouisianaBasketball, southernMissLouisianaBasketballArticle } from "./southern-miss-louisiana-basketball";
import { i20Showdown, i20ShowdownArticle } from "./i-20-showdown";
import { louisianaLouisianaTechBasketball, louisianaLouisianaTechBasketballArticle } from "./louisiana-louisiana-tech-basketball";
import { jamesMadisonGeorgeMason, jamesMadisonGeorgeMasonArticle, marshallOhioBasketball, marshallOhioBasketballArticle } from "./sun-belt-final-basketball";
import { coastalCharlestonSouthernBasketball, coastalCharlestonSouthernBasketballArticle, coastalWinthropBasketball, coastalWinthropBasketballArticle } from "./coastal-basketball";
import { arkansasStateCentralArkansasBasketball, arkansasStateCentralArkansasBasketballArticle, arkansasStateLittleRockBasketball, arkansasStateLittleRockBasketballArticle } from "./arkansas-state-basketball";
import { wichitaTulsaBasketball, wichitaTulsaBasketballArticle } from "./wichita-tulsa-basketball";
import { ecuUncwBasketball, ecuUncwBasketballArticle, hornetsNestBasketball, hornetsNestBasketballArticle } from "./carolina-basketball";
import { cincinnatiXavierBasketball, cincinnatiXavierBasketballArticle } from "./cincinnati-xavier-basketball";
import { baylorTcuBasketball, baylorTcuBasketballArticle } from "./baylor-tcu-basketball";
import { battleOfTheBrothers, battleOfTheBrothersArticle } from "./battleOfTheBrothers";
import featuresWaveOne from "./featuresWaveOne.json";
import featuresWaveTwo from "./featuresWaveTwo.json";
import featuresWaveThree from "./featuresWaveThree.json";
import featuresWaveFour from "./featuresWaveFour.json";
import featuresWaveFive from "./featuresWaveFive.json";
import featuresFinal36A from "./featuresFinal36A.json";
import featuresFinal36B from "./featuresFinal36B.json";
import featuresShortOnly12 from "./featuresShortOnly12.json";
import featuresCurated from "./featuresCurated.json";

export const fullRivalryArticles: Readonly<Record<string, readonly string[]>> = {
  ...winterArticles,
  ...featuresWaveOne,
  ...featuresWaveTwo,
  ...featuresWaveThree,
  ...featuresWaveFour,
  ...featuresWaveFive,
  ...featuresFinal36A,
  ...featuresFinal36B,
  ...featuresShortOnly12,
  ...featuresCurated,
  [hawaiiHiloBasketball.id]: hawaiiHiloBasketballArticle,
  [niuUicBasketball.id]: niuUicBasketballArticle,
  [niuWesternIllinoisBasketball.id]: niuWesternIllinoisBasketballArticle,
  [airForceArmyBasketball.id]: airForceArmyBasketballArticle,
  [airForceNavyBasketball.id]: airForceNavyBasketballArticle,
  [wyomingColoradoStateBasketball.id]: wyomingColoradoStateBasketballArticle,
  [samHoustonSfaBasketball.id]: samHoustonSfaBasketballArticle,
  [libertyRadfordBasketball.id]: libertyRadfordBasketballArticle,
  [delawareRouteOne.id]: delawareRouteOneArticle,
  [missouriStateSouthernIllinois.id]: missouriStateSouthernIllinoisArticle,
  [missouriWomensBasketball.id]: missouriWomensBasketballArticle,
  [umassRhodeIslandBasketball.id]: umassRhodeIslandBasketballArticle,
  [michiganMacBasketball.id]: michiganMacBasketballArticle,
  [ballStateMiamiBasketball.id]: ballStateMiamiBasketballArticle,
  [buffaloCanisiusBasketball.id]: buffaloCanisiusBasketballArticle,
  [southernMissLouisianaBasketball.id]: southernMissLouisianaBasketballArticle,
  [i20Showdown.id]: i20ShowdownArticle,
  [louisianaLouisianaTechBasketball.id]: louisianaLouisianaTechBasketballArticle,
  [jamesMadisonGeorgeMason.id]: jamesMadisonGeorgeMasonArticle,
  [marshallOhioBasketball.id]: marshallOhioBasketballArticle,
  [coastalWinthropBasketball.id]: coastalWinthropBasketballArticle,
  [coastalCharlestonSouthernBasketball.id]: coastalCharlestonSouthernBasketballArticle,
  [arkansasStateLittleRockBasketball.id]: arkansasStateLittleRockBasketballArticle,
  [arkansasStateCentralArkansasBasketball.id]: arkansasStateCentralArkansasBasketballArticle,
  [wichitaTulsaBasketball.id]: wichitaTulsaBasketballArticle,
  [hornetsNestBasketball.id]: hornetsNestBasketballArticle,
  [ecuUncwBasketball.id]: ecuUncwBasketballArticle,
  [cincinnatiXavierBasketball.id]: cincinnatiXavierBasketballArticle,
  [baylorTcuBasketball.id]: baylorTcuBasketballArticle,
  [battleOfTheBrothers.id]: battleOfTheBrothersArticle,
};

export function getFullRivalryArticle(id: string): readonly string[] | null {
  return Object.prototype.hasOwnProperty.call(fullRivalryArticles, id)
    ? fullRivalryArticles[id]
    : null;
}
