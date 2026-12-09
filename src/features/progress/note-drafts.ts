const draftPrefix = "grand-line-dsa:note-draft:";
const draftChanged = "grand-line-dsa:note-draft-changed";

export function noteDraftKey(userId: string, topicId: string) {
  return `${draftPrefix}${encodeURIComponent(userId)}:${encodeURIComponent(topicId)}`;
}

export function readNoteDraft(key: string) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeNoteDraft(key: string, value: string | null, expected?: string | null) {
  try {
    const storage = window.localStorage;
    if (expected !== undefined && storage.getItem(key) !== expected) return true;
    if (value === null) storage.removeItem(key);
    else storage.setItem(key, value);
    window.dispatchEvent(new Event(draftChanged));
    return true;
  } catch {
    return false;
  }
}

export function subscribeToNoteDrafts(notify: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === null || event.key.startsWith(draftPrefix)) notify();
  }
  window.addEventListener("storage", onStorage);
  window.addEventListener(draftChanged, notify);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(draftChanged, notify);
  };
}
