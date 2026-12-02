import featuresWaveOne from "./featuresWaveOne.json";
import featuresWaveTwo from "./featuresWaveTwo.json";
import featuresWaveThree from "./featuresWaveThree.json";
import featuresWaveFour from "./featuresWaveFour.json";
import featuresWaveFive from "./featuresWaveFive.json";
import featuresFinal36A from "./featuresFinal36A.json";
import featuresFinal36B from "./featuresFinal36B.json";

export const fullRivalryArticles: Readonly<Record<string, readonly string[]>> = {
  ...featuresWaveOne,
  ...featuresWaveTwo,
  ...featuresWaveThree,
  ...featuresWaveFour,
  ...featuresWaveFive,
  ...featuresFinal36A,
  ...featuresFinal36B,
};

export function getFullRivalryArticle(id: string): readonly string[] | null {
  return Object.prototype.hasOwnProperty.call(fullRivalryArticles, id)
    ? fullRivalryArticles[id]
    : null;
}
