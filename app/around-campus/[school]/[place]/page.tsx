import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import BucketListButton from "@/components/bucket-list/BucketListButton";
import Image from "next/image";
import { featuredPhoto } from "@/lib/experiences/featuredPhoto";
import { campusPlaceHref, campusPlaces } from "@/lib/around-campus";
import styles from "@/app/experiences/[slug]/ExperiencePage.module.css";

type Props = { params: Promise<{ school: string; place: string }> };

export function generateStaticParams() {
  return campusPlaces.map(({ schoolSlug, slug }) => ({ school: schoolSlug, place: slug }));
}

async function getPlace(params: Props["params"]) {
  const { school, place } = await params;
  const entry = campusPlaces.find((candidate) => candidate.schoolSlug === school && candidate.slug === place);
  if (!entry) notFound();
  return entry;
}

export async function generateMetadata({ params }: Props) {
  const place = await getPlace(params);
  return { title: `${place.title} | Around Campus` };
}

export default async function CampusPlacePage({ params }: Props) {
  const place = await getPlace(params);
  const { founderQuote } = place;
  const photos = place.photos ?? [];
  const cover = featuredPhoto(photos, place.featuredPhotoId);
  const shownPhotos = cover ? [cover, ...photos.filter((photo) => photo.id !== cover.id)].slice(0, 3) : [];
  const category = place.kind === "Site" ? "Sites" : "Eats";

  return (
    <main className={styles.page}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href={`/schools/${place.schoolSlug}`}>{place.school}</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/around-campus#${place.schoolSlug}`}>Around Campus</Link>
      </nav>
      <header className={`${styles.hero} ${styles.heroNoPhoto}`}>
        <div className={styles.heroText}>
          <p className={styles.heroEyebrow}>{category}{founderQuote && " · Founder’s Favorite"}</p>
          <h1>{place.title}</h1>
        </div>
      </header>
      <div className={styles.content}>
        <div className={styles.jumpLinks}>
          <a href="#visit">Plan your visit</a>
          <BucketListButton item={{ href: campusPlaceHref(place), title: place.title, category }} />
          <Link href="/bucket-list">My bucket list</Link>
        </div>
        <article className={styles.story}>
          <div className={styles.prose}>
            {place.story.map((paragraph, index) => (
              <Fragment key={paragraph}>
                <p className={index === 0 ? styles.lead : undefined}>{paragraph}</p>
                {index === 0 && founderQuote && (
                  <figure className={styles.founderQuote}>
                    <blockquote>“{founderQuote.text}”</blockquote>
                    <figcaption>{founderQuote.attribution}</figcaption>
                  </figure>
                )}
              </Fragment>
            ))}
          </div>
          {shownPhotos.length > 0 && (
            <div className={styles.campusPhotos} aria-label={`${place.title} photographs`} role="group">
              {shownPhotos.map((photo) => (
                <figure key={photo.id}>
                  <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} unoptimized />
                  <figcaption>{photo.caption}{photo.caption && photo.creator ? " · " : ""}{photo.creator}</figcaption>
                </figure>
              ))}
            </div>
          )}
          <section id="visit" className={styles.visit}>
            <h2>Plan your visit</h2>
            <p>{place.visit}</p>
          </section>
          <section className={styles.sources}>
            <h2>References</h2>
            <ul>{place.references.map(({ label, url }) => <li key={url}><a href={url}>{label}</a></li>)}</ul>
          </section>
        </article>
      </div>
    </main>
  );
}
