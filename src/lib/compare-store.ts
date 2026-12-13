"use client";

/**
 * Client-side compare list (max 4 products), persisted in localStorage.
 * Falls back to in-memory state if storage is blocked (private mode etc.).
 */
import { useSyncExternalStore } from "react";

export const MAX_COMPARE = 4;
const KEY = "shopchina:compare";

let memory: string[] = [];
let cache: string[] | null = null;
const listeners = new Set<() => void>();

function read(): string[] {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    cache = Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string" && x.length < 200).slice(0, MAX_COMPARE)
      : [];
  } catch {
    cache = memory;
  }
  return cache;
}

function write(next: string[]) {
  cache = next;
  memory = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable: memory copy keeps it working for this session */
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

const EMPTY: string[] = [];

export function useCompareList(): string[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function toggleCompare(id: string): "added" | "removed" | "full" {
  const cur = read();
  if (cur.includes(id)) {
    write(cur.filter((x) => x !== id));
    return "removed";
  }
  if (cur.length >= MAX_COMPARE) return "full";
  write([...cur, id]);
  return "added";
}

export function removeFromCompare(id: string) {
  write(read().filter((x) => x !== id));
}

export function clearCompare() {
  write([]);
}
