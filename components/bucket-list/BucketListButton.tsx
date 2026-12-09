"use client";

import { useState } from "react";
import { toggleBucketListItem, useBucketList, type BucketListItem } from "./store";

export default function BucketListButton({ item }: { item: BucketListItem }) {
  const saved = useBucketList().some(({ href }) => href === item.href);
  const [error, setError] = useState(false);

  return (
    <div>
      <button
        type="button"
        className="cursor-pointer rounded border border-current px-3 py-1 text-sm font-bold focus-visible:outline"
        aria-pressed={saved}
        aria-label={`Save ${item.title} to my bucket list`}
        onClick={() => setError(!toggleBucketListItem(item))}
      >
        {saved ? "Saved to my bucket list" : "Save to my bucket list"}
      </button>
      {error && <p role="status">This browser could not update your bucket list.</p>}
    </div>
  );
}
