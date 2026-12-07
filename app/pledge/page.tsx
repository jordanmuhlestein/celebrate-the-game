import type { Metadata } from "next";
import PledgeExperience from "./PledgeExperience";

export const metadata: Metadata = {
  title: "Take the Celebrate The Game Pledge | Celebrate The Game",
  description: "A simple promise to cheer for the teams you love, welcome every fan, and celebrate the game.",
};

export default function PledgePage() {
  return <PledgeExperience />;
}
