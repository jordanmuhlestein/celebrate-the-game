"use client";

import { useState } from "react";
import { toggleBucketListItem, writeBucketListItem, useBucketList, type BucketListItem } from "./store";

export default function BucketListButton({ item, compact = false }: { item: BucketListItem; compact?: boolean }) {
  const current = useBucketList().find(({ href }) => href === item.href);
  const [error, setError] = useState(false);

  return (
    <div>
      <button
        type="button"
        className="cursor-pointer rounded border border-current px-3 py-1 text-sm font-bold focus-visible:outline"
        aria-pressed={Boolean(current)}
        disabled={current?.status === "done"}
        aria-label={`${current?.status === "done" ? "Completed" : current ? "Remove bookmark for" : "Bookmark"} ${item.title}`}
        onClick={async () => setError(!await toggleBucketListItem(item))}
      >
        {current?.status === "done" ? "I’ve done it" : compact ? (current ? "Bookmarked" : "Bookmark") : (current ? "Saved to my bucket list" : "Want to do")}
      </button>
      {!compact && current?.status !== "done" && <button
        type="button"
        className="ml-2 cursor-pointer rounded border border-current px-3 py-1 text-sm font-bold"
        onClick={async () => setError(!await writeBucketListItem(item.href, { ...item, status: "done" }))}
      >I’ve done it</button>}
      {!compact && current?.status === "done" && <a href="/bucket-list?view=done" className="ml-2 underline">Add a memory</a>}
      {error && <p role="status">This browser could not update your bucket list.</p>}
    </div>
  );
}
