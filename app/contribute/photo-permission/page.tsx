import type { Metadata } from "next";
import PhotoPermission from "./PhotoPermission";

export const metadata: Metadata = {
  title: "Photo permission | Celebrate The Game",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function Page() {
  return <PhotoPermission />;
}
