"use client";

import { useSyncExternalStore } from "react";

const prefix = "grand-line-dsa:work-draft:v1:";
const change = "grand-line-dsa:work-draft-change";
const transient = new Map<string, string | null>();

function readDraft(key: string) {
  if (transient.has(key)) return transient.get(key) ?? null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function subscribe(notify: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === null || event.key.startsWith(prefix)) notify();
  }
  window.addEventListener(change, notify);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(change, notify);
    window.removeEventListener("storage", onStorage);
  };
}

export function useBrowserDraft(owner: string | null, kind: "lab" | "challenge" | "quiz", id: string) {
  const key = prefix + [owner ? "account:" + owner : "guest", kind, id].map(encodeURIComponent).join(":");
  const draft = useSyncExternalStore(subscribe, () => readDraft(key), () => null);

  function save(value: string | null, expected?: string | null) {
    if (expected !== undefined && readDraft(key) !== expected) return;
    try {
      if (value === null) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, value);
      transient.delete(key);
    } catch {
      transient.set(key, value);
    }
    window.dispatchEvent(new Event(change));
  }

  return [draft, save] as const;
}
