import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "CTG Contributor Pilot",
  description: "Private community-contribution and editorial review pilot for Celebrate The Game.",
  robots: {index:false,follow:false},
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  const publicIntakeOnly=process.env.CTG_CONTRIBUTOR_PUBLIC_INTAKE_ONLY==="1";
  return <html lang="en"><body>
    <header className="pilot-navigation"><strong>Celebrate The Game · Contributor Pilot</strong>
      <nav aria-label="Pilot pages"><Link href="/">Share a story</Link>{!publicIntakeOnly&&<Link href="/admin">Editorial review</Link>}<Link href="/status">Check status</Link></nav>
    </header>
    {children}
    <footer className="pilot-footer">Private pilot · Cheer for your team. Respect your opponent. Celebrate the game.</footer>
  </body></html>;
}
