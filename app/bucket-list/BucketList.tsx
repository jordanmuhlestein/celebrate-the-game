"use client";

import Link from "next/link";
import BucketListButton from "@/components/bucket-list/BucketListButton";
import { useBucketList } from "@/components/bucket-list/store";

export default function BucketList() {
  const items = useBucketList();
  if (!items.length) return <p>Your bucket list is empty.</p>;

  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.href} className="flex flex-wrap items-center justify-between gap-3 border-b border-current/20 pb-4">
          <div>
            <p className="text-sm">{item.category}</p>
            <Link className="font-bold underline underline-offset-4" href={item.href}>{item.title}</Link>
          </div>
          <BucketListButton item={item} />
        </li>
      ))}
    </ul>
  );
}
