import { getChapterState, formatCountdown } from "./timeline.js";

const STORAGE_KEY = "alvama-ice:chapter-openings:v1";
const CHAPTERS = [
  { id: "13bW1C6RbwlkMSukOPpXVbYdP06N6yY51", title: "CAPÍTULO 01" },
  { id: "1awvMGv6YU42pSgWRO9_gCtmIQYliZ_u1", title: "CAPÍTULO 02" },
  { id: "1Wa1lPtmQ13yIRlb19SeeN0zaaih8zBek", title: "CAPÍTULO 03" },
];

const chapterCards = [...document.querySelectorAll("[data-chapter]")];
const poster = document.querySelector("#poster");
const videoFrame = document.querySelector("#video-frame");
const playButton = document.querySelector("#play-button");
const featureIndex = document.querySelector("#feature-index");
const featureTitle = document.querySelector("#feature-title");
const featureState = document.querySelector("#feature-state");
const posterChapter = document.querySelector("#poster-chapter");
const openOriginal = document.querySelector("#open-original");
const announcement = document.querySelector("#announcement");
const storageWarning = document.querySelector("#storage-warning");

let selectedChapter = 0;
let openings = [null, null, null];
let storageAvailable = true;
let priorKinds = [];

function readProgress() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!Array.isArray(raw)) return [null, null, null];
    return CHAPTERS.map((_, index) => {
      const value = raw[index];
      return Number.isFinite(value) && value > 0 ? value : null;
    });
  } catch {
    storageAvailable = false;
    return [null, null, null];
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(openings));
  } catch {
    storageAvailable = false;
    storageWarning.hidden = false;
  }
}

function selectChapter(index) {
  const state = getChapterState(index, openings);
  if (state.kind !== "ready" && state.kind !== "opened") return;

  selectedChapter = index;
  videoFrame.hidden = true;
  videoFrame.removeAttribute("src");
  openOriginal.hidden = true;
  openOriginal.removeAttribute("href");
  poster.hidden = false;
  featureIndex.textContent = `${String(index + 1).padStart(2, "0")} / 03`;
  featureTitle.textContent = CHAPTERS[index].title;
  posterChapter.textContent = CHAPTERS[index].title;
  playButton.setAttribute("aria-label", `Reproducir capítulo ${index + 1}`);
  render();
  document.querySelector(".feature").scrollIntoView({ behavior: "smooth", block: "start" });
}

function playSelectedChapter() {
  const state = getChapterState(selectedChapter, openings);
  if (state.kind !== "ready" && state.kind !== "opened") return;

  if (openings[selectedChapter] === null) {
    openings[selectedChapter] = Date.now();
    saveProgress();
    announcement.textContent = `Capítulo ${selectedChapter + 1} abierto. La espera del siguiente capítulo ha comenzado.`;
  }

  const videoUrl = `https://drive.google.com/file/d/${CHAPTERS[selectedChapter].id}/preview`;
  videoFrame.src = videoUrl;
  videoFrame.title = `Alvama Ice, capítulo ${selectedChapter + 1}`;
  poster.hidden = true;
  videoFrame.hidden = false;
  openOriginal.href = videoUrl;
  openOriginal.hidden = false;
  render();
}

function render() {
  const now = Date.now();
  const states = CHAPTERS.map((_, index) => getChapterState(index, openings, now));

  chapterCards.forEach((card, index) => {
    const state = states[index];
    const selectButton = card.querySelector("[data-select]");
    const status = card.querySelector("[data-status]");
    const available = state.kind === "ready" || state.kind === "opened";

    card.classList.toggle("is-locked", !available);
    card.classList.toggle("is-selected", index === selectedChapter);
    card.classList.toggle("is-opened", state.kind === "opened");
    selectButton.disabled = !available;
    selectButton.innerHTML = available ? 'VER CAPÍTULO <span aria-hidden="true">↗</span>' : 'EN ESPERA <span aria-hidden="true">↗</span>';

    if (state.kind === "opened") status.textContent = "Ya puedes volver a verlo";
    else if (state.kind === "ready") status.textContent = "Disponible ahora";
    else if (state.kind === "countdown") status.textContent = `Disponible en ${formatCountdown(state.remainingMs)}`;
    else status.textContent = `Abre el capítulo ${index} para iniciar la espera`;

    if (priorKinds[index] === "countdown" && state.kind === "ready") {
      announcement.textContent = `El capítulo ${index + 1} ya está disponible.`;
    }
  });

  const selectedState = states[selectedChapter];
  featureState.textContent = selectedState.kind === "opened" ? "ABIERTO" : "DISPONIBLE";
  priorKinds = states.map((state) => state.kind);
}

document.querySelectorAll("[data-select]").forEach((button) => {
  button.addEventListener("click", () => selectChapter(Number(button.dataset.select)));
});
playButton.addEventListener("click", playSelectedChapter);
window.addEventListener("storage", (event) => {
  if (event.key !== STORAGE_KEY) return;
  openings = readProgress();
  if (!["ready", "opened"].includes(getChapterState(selectedChapter, openings).kind)) {
    selectChapter(0);
  } else {
    render();
  }
});

openings = readProgress();
storageWarning.hidden = storageAvailable;
render();
window.setInterval(render, 1000);
