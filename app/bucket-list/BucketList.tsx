"use client";

import Link from "next/link";
import { canWatchFromAfar } from "@/components/bucket-list/watchable";
import BucketListButton from "@/components/bucket-list/BucketListButton";
import { useState } from "react";
import { useBucketList, writeBucketListItem, type BucketListItem } from "@/components/bucket-list/store";

type CatalogItem = {
  slug: string;
  name: string;
  description: string;
  school: string;
  schoolSlug: string;
  kind: string;
};

export default function BucketList({ initialDone, catalog }: { initialDone: boolean; catalog: CatalogItem[] }) {
  const items = useBucketList();
  const [showDone, setShowDone] = useState(initialDone);
  const [editing, setEditing] = useState<string>();
  const [message, setMessage] = useState("");
  const [sharing, setSharing] = useState(false);
  const [picks, setPicks] = useState<string[]>([]);
  const [title, setTitle] = useState("");
  const [shareUrl, setShareUrl] = useState("");
  const [undo, setUndo] = useState<BucketListItem>();
  const completed = items.filter((item) => item.status === "done");
  const visible = showDone ? completed : items.filter((item) => !item.status);

  const completedSchools = new Set(catalog.filter((item) => item.schoolSlug &&
    completed.some((entry) => entry.href === `/experiences/${item.slug}`)).map((item) => item.schoolSlug));
  const savedPaths = new Set(items.map((item) => item.href));
  const anchor = visible.map((item) => catalog.find((experience) => item.href === `/experiences/${experience.slug}`)).find(Boolean);
  const sameSchool = anchor?.schoolSlug && catalog.find((item) => item.schoolSlug === anchor.schoolSlug && !savedPaths.has(`/experiences/${item.slug}`));
  const related = anchor?.kind && anchor.schoolSlug && catalog.find((item) =>
    item.kind === anchor.kind && item.schoolSlug && item.schoolSlug !== anchor.schoolSlug && !savedPaths.has(`/experiences/${item.slug}`));

  async function update(href: string, item: BucketListItem | undefined, success: string, expected?: BucketListItem) {
    const saved = await writeBucketListItem(href, item, expected);
    setMessage(saved ? success : "Your list could not be updated. If the item changed, reopen it and try again.");
    return saved;
  }

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap gap-3">
        <button type="button" aria-pressed={!showDone} className="rounded border px-3 py-2 aria-pressed:font-bold" onClick={() => setShowDone(false)}>Want to do · {items.length - completed.length}</button>
        <button type="button" aria-pressed={showDone} className="rounded border px-3 py-2 aria-pressed:font-bold" onClick={() => setShowDone(true)}>I’ve done it · {completed.length}</button>
      </div>
      {items.length > 0 && <button type="button" className="underline" aria-expanded={sharing} onClick={() => setSharing(!sharing)}>Share selected Experiences</button>}
      {sharing && <fieldset className="space-y-3 rounded border p-4">
        <legend className="font-bold">Choose up to 12 Experiences to share</legend>
        <label className="block">Title<input className="block rounded border p-2" value={title} maxLength={80} placeholder="Our Ohio State Weekend" onChange={(event) => { setTitle(event.target.value); setShareUrl(""); }} /></label>
        {items.map((item) => <label key={item.href} className="block">
          <input type="checkbox" className="mr-2" checked={picks.includes(item.href)}
            disabled={picks.length >= 12 && !picks.includes(item.href)}
            onChange={(event) => {
              setPicks(event.target.checked ? [...picks, item.href] : picks.filter((path) => path !== item.href));
              setShareUrl("");
            }} />{item.title}
        </label>)}
        <button type="button" className="rounded border px-3 py-2" disabled={!picks.some((path) => savedPaths.has(path))} onClick={() => {
          const url = new URL("/bucket-list/shared", window.location.origin);
          if (title.trim()) url.searchParams.set("title", title.trim());
          for (const path of picks.filter((path) => savedPaths.has(path))) url.searchParams.append("pick", path);
          setShareUrl(url.toString());
        }}>Create share link</button>
        {shareUrl && <label className="block">Share link<input className="block w-full rounded border p-2" value={shareUrl} readOnly onFocus={(event) => event.target.select()} /></label>}
      </fieldset>}
      {message && <p role="status">{message} {undo && <button type="button" className="underline" onClick={async () => {
        if (await update(undo.href, undo, "Change undone.")) {
          setUndo(undefined);
          setShowDone(false);
        }
      }}>Undo</button>}</p>}
      {showDone && completed.length > 0 && <p className="font-semibold">{completedSchools.size > 1 ? "Experiences at more than one school" : "Your first completed Experience"}</p>}
      {visible.length === 0 && <p>{showDone ? "Mark an Experience done to start saving your memories." : "Bookmark an Experience as you explore to start your list."}</p>}
      <ul className="space-y-4">
        {visible.map((item) => (
          <li key={item.href} className="space-y-3 border-b border-current/20 pb-4">
            <div>
              <p className="text-sm">{item.category}</p>
              <Link className="font-bold underline underline-offset-4" href={item.href}>{item.title}</Link>
            </div>
            {item.memory && <>
              <p>{[item.memory.how, item.memory.when].filter(Boolean).join(" · ")}</p>
              <p className="whitespace-pre-wrap">{item.memory.note}</p>
            </>}
            <div className="flex flex-wrap gap-4">
              {!showDone ? <button type="button" className="underline" onClick={async () => {
                if (await update(item.href, { ...item, status: "done" }, "Added to I’ve done it.")) {
                  setUndo(item);
                  setShowDone(true);
                }
              }}>I’ve done it</button> : <button type="button" className="underline" onClick={() => setEditing(item.href)}>{item.memory ? "Edit memory" : "Add a memory"}</button>}
              <button type="button" className="underline" onClick={async () => {
                if (await update(item.href, undefined, "Removed from your list.")) setUndo(item);
              }}>Remove</button>
            </div>
            {editing === item.href && <MemoryEditor key={item.href} item={item} cancel={() => setEditing(undefined)} save={async (memory, original) => {
              if (await update(item.href, { ...item, memory }, "Memory saved.", original)) {
                setUndo(undefined);
                setEditing(undefined);
              }
            }} />}
          </li>
        ))}
      </ul>
      {sameSchool && <article className="space-y-2 rounded border p-4">
        <h2 className="font-bold">More to do at {sameSchool.school}</h2>
        <Link className="underline" href={`/experiences/${sameSchool.slug}`}>{sameSchool.name}</Link>
        <p>{sameSchool.description}</p>
        <BucketListButton compact item={{ href: `/experiences/${sameSchool.slug}`, title: sameSchool.name, category: "Experiences" }} />
      </article>}
      {related && <p>Explore {related.school} · <Link className="underline" href={`/experiences/${related.slug}`}>{related.name}</Link></p>}
    </section>
  );
}

function MemoryEditor({ item, cancel, save }: {
  item: BucketListItem;
  cancel: () => void;
  save: (memory: NonNullable<BucketListItem["memory"]>, original: BucketListItem) => void;
}) {
  const [original] = useState(item);
  const [when, setWhen] = useState(item.memory?.when ?? "");
  const [note, setNote] = useState(item.memory?.note ?? "");
  const [how, setHow] = useState(item.memory?.how ?? "");

  return <fieldset className="space-y-3 rounded border p-4">
    <legend className="font-bold">Add a memory</legend>
    {(item.watchable || (item.category === "Experiences" && canWatchFromAfar(item.href.split("/").at(-1) ?? ""))) && <label className="block">How did you experience it?
      <select className="block rounded border p-2" value={how} onChange={(event) => {
        const value = event.target.value;
        if (value === "" || value === "In person" || value === "Watched from afar") setHow(value);
      }}>
        <option value="">Choose if you like</option><option>In person</option><option>Watched from afar</option>
      </select>
    </label>}
    <label className="block">When<input className="block rounded border p-2" value={when} maxLength={60} placeholder="e.g. Fall 2008" onChange={(event) => setWhen(event.target.value)} /></label>
    <label className="block">Private note<textarea className="block w-full rounded border p-2" value={note} rows={3} maxLength={250} onChange={(event) => setNote(event.target.value)} /></label>
    <button type="button" className="mr-4 rounded border px-3 py-1 font-bold" onClick={() => save({ when: when.trim(), note: note.trim(), how }, original)}>Save memory</button>
    <button type="button" className="underline" onClick={cancel}>Cancel</button>
  </fieldset>;
}
