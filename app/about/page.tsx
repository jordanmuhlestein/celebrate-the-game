import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import styles from "../WelcomeHome.module.css";
import SocialLinks from "@/components/SocialLinks";
export const metadata: Metadata={title:"About | Celebrate The Game",description:"Why we celebrate the game, respect the opponent, and welcome every fan."};
export default function AboutPage(){
return <main className={styles.page}>
 <header className={styles.aboutIntro}><div className={styles.shell}><div className={styles.aboutGrid}>
   <div><p className={styles.eyebrow}>Our story & our promise</p>
    <h1 className={styles.headline} style={{textAlign:"left",fontSize:"clamp(2.8rem,5vw,4.7rem)"}}>Every school has a story. Every fan belongs.</h1>
    <p className={styles.aboutLead}>There&apos;s something wonderful about being a college sports fan. The traditions. The rivalries. The marching bands. The colors. The people who fill stadiums and arenas, generation after generation, because they love being part of something special.</p></div>
   <figure className={styles.aboutPhoto}>
    <Image src="/images/founder-family-about.webp" alt="The founder with two of his children enjoying a BYU game, with stadium food nearby" width={800} height={1000} sizes="(max-width: 760px) 90vw, 40vw" priority className={styles.aboutPhotoImage} />
    <figcaption className={styles.aboutPhotoCaption}>Some of my favorite college sports memories involve my family, a good game, and something delicious from the concession stand.</figcaption>
    <div className={styles.founderIdentity}><strong>Jordan Muhlestein</strong><span>Founder, Celebrate The Game</span><span>Orem, Utah</span></div>
   </figure>
 </div></div></header>
 <section className={styles.section}><div className={styles.shell}><div className={styles.aboutProse}>
  <p>I grew up surrounded by that love of college sports. My parents taught me to appreciate the stories behind the teams and, even more importantly, to respect the people wearing the other colors.</p>
  <p>Those lessons stayed with me.</p>
  <p>I created Celebrate The Game to help fans discover and appreciate the remarkable traditions, histories, cultures, and experiences that make every university special.</p>
  <p>Come here to celebrate your own school. Discover a rivalry. Learn about a tradition you&apos;ve never experienced. Find a place you&apos;d love to visit. Maybe learn something wonderful about a team you&apos;ve cheered against your entire life.</p>
  <p>And bring your family. There&apos;s plenty to discover together.</p>
  <p><strong>This is a place for everyone who loves college sports—and everyone who might discover that they do.</strong></p>
  <Link className={styles.storyLink} href="/about/founders-story"><p className={styles.eyebrow}>A note from the founder</p><h2>There&apos;s More to Love Than the Final Score</h2><p>My love of college sports began with my parents, grew through experiences at Duke, BYU, and Ohio State, and eventually became a dream of helping people enjoy the game together.</p><p>I&apos;d love to share that story with you.</p><span>Read my story ↗</span></Link>
  <section className={styles.socialInvite} aria-labelledby="social-follow-heading">
    <h2 id="social-follow-heading" className={styles.socialInviteTitle}>The conversation continues beyond game day.</h2>
    <p className={styles.socialInviteCopy}>Follow along as we discover remarkable traditions, share stories from every school, and celebrate what brings fans together.</p>
    <SocialLinks placement="about" />
  </section>
 </div></div></section>
 <section className={styles.invitation}><h2>Cheer for your team. Respect your opponent. Celebrate the game.</h2><p>You&apos;re welcome here. Start with the school you love, then discover something wonderful about another.</p><Link href="/schools">Explore the schools ↗</Link></section>
 </main>
}