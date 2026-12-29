import test from "node:test";
import assert from "node:assert/strict";
import { WAIT_MS, formatCountdown, getChapterState } from "../timeline.js";

const now = Date.UTC(2026, 11, 29, 12);

test("el capítulo 1 está disponible desde el inicio", () => {
  assert.equal(getChapterState(0, [null, null, null], now).kind, "ready");
});

test("el capítulo 2 se desbloquea exactamente 24 horas después de abrir el primero", () => {
  const opened = [now, null, null];
  assert.equal(getChapterState(1, opened, now + WAIT_MS - 1).kind, "countdown");
  assert.equal(getChapterState(1, opened, now + WAIT_MS).kind, "ready");
});

test("el capítulo 3 espera a la apertura del segundo y otras 24 horas", () => {
  const firstOpened = now - WAIT_MS * 2;
  assert.equal(getChapterState(2, [firstOpened, null, null], now).kind, "waiting-for-previous");
  const secondOpened = now - WAIT_MS + 1;
  assert.equal(getChapterState(2, [firstOpened, secondOpened, null], now).kind, "countdown");
  assert.equal(getChapterState(2, [firstOpened, secondOpened, null], now + 1).kind, "ready");
});

test("el contador muestra horas, minutos y segundos sin adelantar el desbloqueo", () => {
  assert.equal(formatCountdown(WAIT_MS), "24:00:00");
  assert.equal(formatCountdown(1001), "00:00:02");
  assert.equal(formatCountdown(0), "00:00:00");
});
