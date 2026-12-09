"use client";

import { useSyncExternalStore } from "react";

export type BucketListItem = {
  href: string;
  title: string;
  category: "Experiences" | "Sites" | "Eats";
};

const storageKey = "ctg-bucket-list-v1";

function readSnapshot() {
  try {
    return localStorage.getItem(storageKey) ?? "[]";
  } catch {
    return "[]";
  }
}

function subscribe(listener: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === storageKey || event.key === null) listener();
  }

  window.addEventListener(storageKey, listener);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(storageKey, listener);
    window.removeEventListener("storage", onStorage);
  };
}

function parseItems(raw: string): BucketListItem[] {
  try {
    const items: unknown = JSON.parse(raw);
    if (!Array.isArray(items)) return [];
    return items.filter((item): item is BucketListItem =>
      item && typeof item.href === "string" && /^\/(experiences|around-campus)\/[^/]/.test(item.href) &&
      typeof item.title === "string" && ["Experiences", "Sites", "Eats"].includes(item.category)
    );
  } catch {
    return [];
  }
}

export function useBucketList() {
  return parseItems(useSyncExternalStore(subscribe, readSnapshot, () => "[]"));
}

export function toggleBucketListItem(item: BucketListItem) {
  const items = parseItems(readSnapshot());
  const next = items.some(({ href }) => href === item.href)
    ? items.filter(({ href }) => href !== item.href)
    : [...items, item];

  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
    window.dispatchEvent(new Event(storageKey));
    return true;
  } catch {
    return false;
  }
}
