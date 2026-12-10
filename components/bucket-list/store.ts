"use client";

import { useSyncExternalStore } from "react";
import { createClient } from "@supabase/supabase-js";

export type BucketListItem = {
  href: string;
  status?: "done";
  memory?: { when: string; note: string; how: "" | "In person" | "Watched from afar" };
  watchable?: boolean;
  title: string;
  category: "Experiences" | "Sites" | "Eats";
};

const storageKey = "ctg-bucket-list-v1";

const accountEnabled = process.env.NEXT_PUBLIC_CTG_BUCKET_LIST_SYNC === "1" &&
  (process.env.NEXT_PUBLIC_CTG_FIXTURE_MODE !== "1" ||
    process.env.NEXT_PUBLIC_CTG_BUCKET_LIST_AUTH_PREVIEW === "1");
const url = process.env.NEXT_PUBLIC_CTG_BUCKET_LIST_SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_CTG_BUCKET_LIST_SUPABASE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const client = accountEnabled && url && key ? createClient(url, key, {
  auth: { storageKey: "ctg-fan-bucket-list-auth", flowType: "pkce" },
}) : null;

type AccountRow = { href: string; revision: string; item: BucketListItem };
let accountId: string | undefined;
let accountRows: AccountRow[] = [];
let accountItems = "[]";
let accountState = client ? "loading" : "disabled";
let accountMessage = "";
let accountSnapshot = JSON.stringify({ state: accountState, message: accountMessage });
let refreshVersion = 0;

function notify() {
  accountItems = JSON.stringify(accountRows.map((row) => row.item));
  accountSnapshot = JSON.stringify({ state: accountState, message: accountMessage });
  window.dispatchEvent(new Event(storageKey));
}

function readGuestSnapshot() {
  try {
    return localStorage.getItem(storageKey) ?? "[]";
  } catch {
    return "[]";
  }
}

function readSnapshot() {
  return accountId ? accountItems : readGuestSnapshot();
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

function saveGuestItems(items: BucketListItem[]) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(items));
    window.dispatchEvent(new Event(storageKey));
    return true;
  } catch {
    return false;
  }
}

export async function writeBucketListItem(href: string, item?: BucketListItem, expected?: BucketListItem) {
  if (expected) {
    const current = parseItems(readSnapshot()).find((entry) => entry.href === href);
    if (!current || !sameGuestItem(expected, current)) return false;
  }
  if (client && accountState === "loading") return false;
  if (client && accountId) {
    const userId = accountId;
    if (accountState !== "connected") return false;
    const existing = accountRows.find((row) => row.href === href);
    if (!item && !existing) return true;

    try {
      const table = client.from("fan_bucket_list");
      const payload = { item, revision: crypto.randomUUID() };
      const result = item
        ? await (existing
            ? table.update(payload).eq("user_id", userId).eq("href", href).eq("revision", existing.revision)
            : table.insert({ ...payload, user_id: userId, href }))
          .select("href,revision,item").maybeSingle()
        : await table.delete().eq("user_id", userId).eq("href", href).eq("revision", existing!.revision)
          .select("href,revision,item").maybeSingle();
      if (userId !== accountId) return false;
      if (result.error || !result.data) {
        accountMessage = "This item could not be synced. If it changed on another device, reopen it before trying again.";
        notify();
        return false;
      }
      refreshVersion++;
      accountRows = accountRows.filter((row) => row.href !== href);
      if (item) accountRows.push(result.data as AccountRow);
      notify();
      return true;
    } catch {
      return false;
    }
  }

  const items = parseItems(readGuestSnapshot()).filter((entry) => entry.href !== href);
  if (item) items.push(item);
  return saveGuestItems(items);
}

export async function toggleBucketListItem(item: BucketListItem) {
  const current = parseItems(readSnapshot()).find(({ href }) => href === item.href);
  if (current?.status === "done") return true;
  return writeBucketListItem(item.href, current ? undefined : item);
}

function sameGuestItem(left: BucketListItem, right: BucketListItem) {
  return left.href === right.href && left.title === right.title && left.category === right.category &&
    left.status === right.status && left.memory?.when === right.memory?.when &&
    left.memory?.note === right.memory?.note && left.memory?.how === right.memory?.how;
}

export async function refreshBucketList(importGuest = false) {
  if (!client || !accountId) return;
  const userId = accountId;
  const version = ++refreshVersion;
  const stillCurrent = () => accountId === userId && refreshVersion === version;
  const guest = importGuest ? parseItems(readGuestSnapshot()) : [];
  try {
    if (guest.length) {
      const { error } = await client.from("fan_bucket_list").upsert(
        guest.map((item) => ({ user_id: userId, href: item.href, item })),
        { onConflict: "user_id,href", ignoreDuplicates: true },
      );
      if (error) throw error;
    }
    const { data, error } = await client.from("fan_bucket_list").select("href,revision,item").eq("user_id", userId);
    if (error) throw error;
    if (!stillCurrent()) return;
    accountRows = (data ?? []) as AccountRow[];
    accountState = "connected";
    if (guest.length) {
      const imported = guest.filter((item) => accountRows.some((row) => sameGuestItem(item, row.item)));
      const remaining = parseItems(readGuestSnapshot()).filter((item) => !imported.some((entry) => sameGuestItem(item, entry)));
      if (imported.length) saveGuestItems(remaining);
      accountMessage = remaining.length
        ? "Some browser items differ from your account list. Your browser copies are still available after you sign out."
        : "";
    }
    notify();
  } catch {
    if (!stillCurrent()) return;
    accountState = "error";
    accountMessage = "Your account list could not sync. Retry to reconnect.";
    notify();
  }
}

export function startBucketListAccount() {
  if (!client) return;
  const { data: { subscription } } = client.auth.onAuthStateChange((event, session) => {
    const nextId = session?.user.id;
    if (nextId === accountId && event !== "INITIAL_SESSION") return;
    refreshVersion++;
    accountId = nextId;
    accountRows = [];
    accountMessage = "";
    accountState = nextId ? "loading" : "guest";
    notify();
    if (nextId) queueMicrotask(() => { void refreshBucketList(true); });
  });
  const onFocus = () => {
    if (accountState === "connected") void refreshBucketList();
  };
  window.addEventListener("focus", onFocus);
  return () => {
    subscription.unsubscribe();
    window.removeEventListener("focus", onFocus);
  };
}

export function useBucketListAccount(): { state: string; message: string } {
  return JSON.parse(useSyncExternalStore(subscribe, () => accountSnapshot, () => '{"state":"disabled","message":""}'));
}

export async function signInToBucketList() {
  if (!client) return false;
  const { error } = await client.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: new URL("/bucket-list", window.location.origin).toString() },
  });
  return !error;
}

export async function signOutOfBucketList() {
  if (!client) return false;
  const { error } = await client.auth.signOut({ scope: "local" });
  return !error;
}
