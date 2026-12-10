"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import styles from "@/app/experiences/[slug]/ExperiencePage.module.css";

import directory from "@/app/schools/SchoolsDirectory.module.css";
import SchoolIdentityMark from "@/components/schools/SchoolIdentityMark";

type SchoolListing = {
  slug: string;
  name: string;
  primary: string;
  secondary: string;
};

export default function SchoolDirectory({ schools, section, actions }: { schools: SchoolListing[]; section: "school-experiences-heading" | "school-off-campus"; actions?: ReactNode }) {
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
        {actions}
        <Link href="/bucket-list" className="py-2">My bucket list</Link>
      </div>
      {visible.length === 0 && <p className="pt-6" role="status">No schools match your search.</p>}
      <div className={`${directory.grid} pt-5`}>
        {visible.map(({ slug, name, primary, secondary }) => (
          <Link key={slug} id={slug} href={`/schools/${slug}#${section}`} className={directory.card}>
            <span className={directory.cardRail} aria-hidden="true">
              <span style={{ backgroundColor: primary }} />
              <span style={{ backgroundColor: secondary }} />
            </span>
            <span className="flex min-h-20 items-center gap-3 p-4">
              <SchoolIdentityMark schoolSlug={slug} schoolName={name} primary={primary} secondary={secondary} context="directory" variant="directory" />
              <span className="font-serif text-xl font-semibold">{name}</span>
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
