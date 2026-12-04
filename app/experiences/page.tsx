import Link from "next/link";
import type {Metadata} from "next";
import {fixtureTables} from "@/lib/preview/fixtures";
import styles from "../WelcomeHome.module.css";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"Experience a Tradition | Celebrate The Game",description:"Explore game-day traditions, beloved treats, and unforgettable experiences from college campuses across the country."};
type Experience={slug:string;name:string;description:string;school:string};
async function getExperiences():Promise<Experience[]>{
 if(process.env.CTG_PREVIEW_FIXTURES==="1"||process.env.NEXT_PUBLIC_CTG_FIXTURE_MODE==="1"){
   return fixtureTables.experiences.map(x=>({slug:x.experience_slug,name:x.experience_name,description:x.short_description??"",school:x.schools?.SchoolName??""}));
 }
 try{
   const {supabase}=await import("@/lib/supabase");
   const {data,error}=await supabase.from("experiences").select("experience_slug,experience_name,short_description,schools(SchoolName)").order("experience_name");
   if(error)throw error;
   return (data??[]).filter(x=>x.experience_slug).map(x=>{const school=x.schools as unknown as {SchoolName:string}|{SchoolName:string}[]|null;return {slug:x.experience_slug,name:x.experience_name,description:x.short_description??"",school:(Array.isArray(school)?school[0]?.SchoolName:school?.SchoolName)??""};});
 }catch(error){console.error("Unable to load experiences",error);return []}
}
export default async function ExperiencesPage(){
 const experiences=await getExperiences();
 return <main className={styles.page}>
  <header className={styles.aboutIntro}><div className={styles.shell}>
   <p className={styles.eyebrow}>Your collegiate field guide</p>
   <h1 className={styles.sectionHeading} style={{maxWidth:730,fontSize:"clamp(2.8rem,5vw,4.8rem)"}}>Step into a tradition.</h1>
   <p className={styles.intro}>From the first notes of a marching band to the favorite snack shared with family, every campus has moments worth experiencing. Wherever you are, you&apos;re invited.</p>
   <Link className={styles.backLink} href="/schools">Explore traditions by school ↗</Link>
  </div></header>
  <section className={styles.section}><div className={styles.shell}>
   <p className={styles.eyebrow}>The experiences</p><h2 className={styles.sectionHeading}>Find something wonderful.</h2>
   {experiences.length?<div className={styles.doorGrid}>{experiences.map(ex=><Link href={"/experiences/"+ex.slug} key={ex.slug} className={styles.door}>
    <span className={styles.doorIcon} aria-hidden="true">✦</span>
    <p className={styles.eyebrow}>{ex.school || "College tradition"}</p>
    <h3>{ex.name}</h3><p>{ex.description||"Discover the people and traditions that make this experience special."}</p><span>Experience this tradition ↗</span>
   </Link>)}</div>:<p className={styles.intro}>The experience collection is temporarily unavailable. In the meantime, <Link href="/schools">explore school traditions</Link>.</p>}
  </div></section>
 </main>
}