import featuresWaveOne from "./featuresWaveOne.json";
import featuresWaveTwo from "./featuresWaveTwo.json";
import featuresWaveThree from "./featuresWaveThree.json";

export const fullRivalryArticles: Readonly<Record<string, readonly string[]>> = {
  ...featuresWaveOne,
  ...featuresWaveTwo,
  ...featuresWaveThree,
};

export function getFullRivalryArticle(id: string): readonly string[] | null {
  return Object.prototype.hasOwnProperty.call(fullRivalryArticles, id)
    ? fullRivalryArticles[id]
    : null;
}
