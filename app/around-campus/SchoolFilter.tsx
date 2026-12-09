"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import styles from "@/app/experiences/[slug]/ExperiencePage.module.css";

type SchoolListing = {
  slug: string;
  name: string;
  places: ReactNode;
};

export default function SchoolFilter({ schools }: { schools: SchoolListing[] }) {
  const [term, setTerm] = useState("");
  const query = term.trim().toLowerCase();
  const visible = schools.filter(({ name, slug }) =>
    name.toLowerCase().includes(query) || slug.replaceAll("-", " ").includes(query)
  );

  return (
    <>
      <div className={`${styles.jumpLinks} items-end`}>
        <label className="flex w-full max-w-sm flex-col gap-1 font-bold">
          Find a school
          <input
            className="rounded border border-current/40 bg-white px-3 py-2 font-normal"
            type="search"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
          />
        </label>
        <Link href="/bucket-list" className="py-2">My bucket list</Link>
      </div>
      {visible.length === 0 && <p className="pt-6" role="status">No schools match your search.</p>}
      {visible.map(({ slug, name, places }) => (
        <section className={styles.more} key={slug} id={slug}>
          <h2>{name}</h2>
          {places}
        </section>
      ))}
    </>
  );
}
