export const WAIT_MS = 24 * 60 * 60 * 1000;

export function getChapterState(index, openings, now = Date.now()) {
  if (!Number.isInteger(index) || index < 0 || index > 2) {
    throw new RangeError("El capítulo debe estar entre 0 y 2");
  }

  if (Number.isFinite(openings[index]) && openings[index] > 0) {
    return { kind: "opened", remainingMs: 0 };
  }
  if (index === 0) {
    return { kind: "ready", remainingMs: 0 };
  }

  const previousOpening = openings[index - 1];
  if (!Number.isFinite(previousOpening) || previousOpening <= 0) {
    return { kind: "waiting-for-previous", remainingMs: null };
  }

  const remainingMs = previousOpening + WAIT_MS - now;
  return remainingMs > 0
    ? { kind: "countdown", remainingMs }
    : { kind: "ready", remainingMs: 0 };
}

export function formatCountdown(remainingMs) {
  const seconds = Math.max(0, Math.ceil(remainingMs / 1000));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const lastSeconds = seconds % 60;
  return [hours, minutes, lastSeconds].map((part) => String(part).padStart(2, "0")).join(":");
}
