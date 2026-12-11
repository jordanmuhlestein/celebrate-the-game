import Link from "next/link";
import { sportChoices, type SportFilter } from "@/lib/basketball/sports";

export default function SportFilterLinks({ base, sport }: { base: string; sport: SportFilter }) {
  return <nav className="flex flex-wrap gap-2 my-4" aria-label="Browse by sport">
    {sportChoices.map(([value, label]) => <Link key={value}
      href={value === "all" ? base : `${base}?sport=${value}`}
      aria-current={sport === value ? "page" : undefined}
      className={`inline-flex min-h-11 items-center rounded-full border px-3 text-sm ${sport === value ? "bg-[#234448] text-white" : ""}`}
    >{label}</Link>)}
  </nav>;
}
