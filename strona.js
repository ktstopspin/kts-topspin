"use strict";

const byId = id => document.getElementById(id);
function add(parent, tag, text = "") {
  const element = document.createElement(tag);
  element.textContent = text;
  parent.append(element);
  return element;
}

function localFile(path) {
  if (!path) return "";
  try {
    const base = new URL(".", document.baseURI);
    const url = new URL(path, base);
    return url.href.startsWith(base.href) && url.pathname !== base.pathname ? url.href : "";
  } catch {
    return "";
  }
}

function renderList(id, entries, message, render) {
  const container = byId(id);
  for (const entry of entries) render(container, entry);
  if (!container.childElementCount) add(container, "p", message).className = "empty";
}

byId("oKlubieLead").textContent = dane.oKlubie.lead;
byId("oKlubieOpis").textContent = dane.oKlubie.opis;
byId("footerDetails").textContent = dane.stopka;

renderList("trainingGrid", dane.treningi, "Harmonogram treningów nie jest jeszcze dostępny.", (grid, item) => {
  const card = add(grid, "article");
  add(card, "h3", item.grupa);
  add(card, "strong", item.termin);
  if (item.miejsce) add(card, "p", item.miejsce);
  if (item.opis) add(card, "p", item.opis);
});
byId("trainingNote").textContent = dane.uwagaTreningi;

// Czytelny rozkład poszczególnych grup juniorów i seniorów — bez danych osobowych.
const scheduleList = byId("scheduleList");
for (const day of (dane.harmonogram || [])) {
  const section = add(scheduleList, "div");
  section.className = "schedule-day";
  const dayName = add(section, "h4", day.dzien);
  dayName.className = "schedule-day-name";
  const sessions = add(section, "div");
  sessions.className = "schedule-sessions";
  for (const session of day.sesje) {
    const row = add(sessions, "div");
    row.className = "schedule-session";
    const time = add(row, "strong", session.godziny);
    time.className = "schedule-time";
    const group = add(row, "div");
    add(group, "strong", session.grupa);
    add(group, "small", session.szczegoly);
  }
}

renderList("newsGrid", dane.aktualnosci, "Brak nowych komunikatów.", (grid, item) => {
  const card = add(grid, "article");
  add(card, "small", item.data);
  add(card, "h3", [item.ikona, item.tytul].filter(Boolean).join(" "));
  add(card, "p", item.opis);
});

// Sukcesy klubu, nasze plany i zasady treningów.
renderList("achievementList", dane.osiagniecia || [], "O naszych osiągnięciach napiszemy wkrótce.", (list, item) => {
  const entry = add(list, "div");
  entry.className = "achievement-item";
  const icon = add(entry, "span", item.ikona || "🏆");
  icon.className = "achievement-icon";
  const body = add(entry, "div");
  add(body, "strong", item.tytul);
  add(body, "p", item.opis);
});

for (const item of (dane.plany || [])) {
  const el = add(byId("plansList"), "li", item);
}

for (const [index, rule] of (dane.zasady || []).entries()) {
  const item = add(byId("rulesList"), "li");
  const number = add(item, "span", String(index + 1).padStart(2, "0"));
  number.className = "rule-number";
  add(item, "span", rule).className = "rule-text";
}
byId("rulesAlert").textContent = dane.ostrzezenie || "";

const viewer = add(document.body, "dialog");
viewer.setAttribute("aria-label", "Powiększenie zdjęcia");
const closeViewer = add(viewer, "button", "Zamknij ×");
closeViewer.onclick = () => viewer.close();
const fullImage = add(viewer, "img");
const caption = add(viewer, "p");
viewer.onclick = event => {
  if (event.target === viewer) viewer.close();
};

renderList("galleryGrid", dane.galeria, "Galeria zdjęć z treningów i turniejów pojawi się wkrótce.", (grid, item) => {
  const src = localFile(item.plik);
  if (!src) return;
  const button = add(grid, "button");
  const photo = add(button, "img");
  photo.alt = item.opis || "Zdjęcie klubowe";
  photo.loading = "lazy";
  photo.onerror = () => {
    button.disabled = true;
    button.textContent = "Zdjęcie niedostępne";
  };
  photo.src = src;
  if (item.opis) add(button, "span", item.opis);
  button.onclick = () => {
    fullImage.src = src;
    fullImage.alt = photo.alt;
    caption.textContent = item.opis || "";
    viewer.showModal();
  };
});

renderList("documentsList", dane.dokumenty, "Brak dokumentów do pobrania.", (list, item) => {
  const src = localFile(item.plik);
  let external = "";
  if (typeof item.url === "string") {
    try {
      const url = new URL(item.url);
      if (url.protocol === "https:" && url.hostname === "drive.google.com") external = url.href;
    } catch { /* Pomiń nieprawidłowy adres. */ }
  }
  const link = external || src;
  const row = add(list, link ? "a" : "div");
  add(row, "strong", item.tytul);
  if (link) {
    row.href = link;
    if (external) {
      row.target = "_blank";
      row.rel = "noopener noreferrer";
    } else {
      row.download = "";
    }
  }
  add(row, "span", external ? "Otwórz folder dokumentów ↗" : src ? "Pobierz PDF ↓" : "W przygotowaniu");
});

const { opis, email, telefon } = dane.kontakt;
const detail = byId("contactDetail");
if (opis || email || telefon) detail.textContent = opis;
if (email) add(byId("contactLinks"), "a", email).href = "mailto:" + email;
if (telefon) add(byId("contactLinks"), "a", telefon).href = "tel:" + telefon.replace(/[^+0-9]/g, "");

// Kontakty zarządu — nazwiska i numery są widoczne publicznie za zgodą klubu.
const personsGrid = byId("contactPersonsGrid");
for (const person of (personsGrid?.children.length ? [] : (dane.osobyKontaktowe || []))) {
  const number = String(person.telefon || "");
  const digits = number.replace(/\D/g, "");
  const card = add(personsGrid, "article");
  card.className = "contact-person-card";
  add(card, "p", person.funkcja).className = "contact-person-role";
  add(card, "h4", person.imieNazwisko);
  if (/^\d{9}$/.test(digits)) {
    const link = add(card, "a", "☎ " + number);
    link.href = "tel:+48" + digits;
    link.className = "contact-person-phone";
    link.setAttribute("aria-label", "Zadzwoń do: " + person.imieNazwisko + ", numer " + number);
  }
}

const toggle = byId("menuToggle");
const menu = byId("menu");
function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Zamknij menu" : "Otwórz menu");
  menu.classList.toggle("open", open);
}
toggle.onclick = () => setMenu(!menu.classList.contains("open"));
document.addEventListener("click", event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    setMenu(false);
    toggle.focus();
  }
});

// Stała ilustracja wektorowa. Treści z dane.js są wstawiane osobno przez textContent.
document.querySelector(".hero-art").innerHTML = `
<svg viewBox="0 0 640 540" aria-hidden="true">
  <defs>
    <linearGradient id="blue" x2=".8" y2="1">
      <stop stop-color="#418dff"/><stop offset="1" stop-color="#103dc0"/>
    </linearGradient>
    <linearGradient id="rubber" x2=".85" y2=".8">
      <stop stop-color="#ff7963"/><stop offset=".45" stop-color="#ff402f"/><stop offset="1" stop-color="#c00a22"/>
    </linearGradient>
    <linearGradient id="grip">
      <stop stop-color="#597197"/><stop offset=".2" stop-color="#223557"/><stop offset=".8" stop-color="#0a1125"/><stop offset="1" stop-color="#334469"/>
    </linearGradient>
    <radialGradient id="sphere" cx=".28" cy=".2" r=".82">
      <stop stop-color="white"/><stop offset=".55" stop-color="#fffef5"/><stop offset="1" stop-color="#a7bbdc"/>
    </radialGradient>
    <pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r=".95" fill="#670011" opacity=".34"/>
    </pattern>
    <pattern id="mesh" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="skewY(17)">
      <path d="M7 0H0V7" stroke="#9ab8ef" fill="none"/>
    </pattern>
    <path id="blade" d="M-39 99 C-46 78 -112 52 -112 -29 C-112 -178 112 -178 112 -29 C112 52 46 78 39 99Z"/>
  </defs>
  <g fill="none" stroke="#698bd5" opacity=".26">
    <circle cx="337" cy="258" r="248"/><circle cx="337" cy="258" r="201"/>
    <circle cx="337" cy="258" r="226" stroke-dasharray="2 9"/>
  </g>
  <g transform="rotate(-10 330 330)">
    <path d="M38 339 343 470 676 340V362L343 494 38 359Z" fill="#132561" stroke="#4876cc"/>
    <path d="M38 339 347 245 676 340 343 470Z" fill="url(#blue)" stroke="#d3edff" stroke-width="5" stroke-linejoin="round"/>
    <path d="M181 296 501 408" stroke="white" stroke-width="3"/>
    <path d="M196 289 520 401V337L196 229Z" fill="#0b1838"/>
    <path d="M196 289 520 401V337L196 229Z" fill="url(#mesh)"/>
    <path d="M196 229 520 337" stroke="white" stroke-width="6"/>
    <path d="M196 222V296M520 330V412" stroke="#08132b" stroke-width="12"/>
    <ellipse cx="145" cy="346" rx="33" ry="8" fill="#041441" opacity=".45"/>
  </g>
  <path d="M-8 269 Q80 193 141 360 Q175 131 365 149" fill="none" stroke="#f7c74d" stroke-width="3" stroke-dasharray="9 9"/>
  <g transform="translate(397 175) rotate(-39) skewX(-5)">
    <use href="#blade" x="-14" y="6" fill="#050b1a" stroke="#45587b" stroke-width="3"/>
    <use href="#blade" x="-8" y="3" fill="#ffc185" stroke="#e3954e" stroke-width="3"/>
    <path d="M-34 75H35L30 228Q0 241 -35 229Z" fill="#c98649"/>
    <use href="#blade" fill="url(#rubber)" stroke="#ff856d" stroke-width="2"/>
    <use href="#blade" fill="url(#dots)"/>
    <path d="M-33 94Q0 57 33 94Q21 144 34 222Q0 236 -33 222Q-21 144 -33 94Z" fill="url(#grip)" stroke="#f4ba7e" stroke-width="4"/>
    <path d="M0 85V223" stroke="#a9c1e3" stroke-width="5"/>
    <path d="M-29 206Q0 215 29 206" stroke="#f7c74d" stroke-width="7"/>
  </g>
  <circle cx="193" cy="214" r="37" fill="url(#sphere)"/>
  <path d="M80 135h22m-11 -11v22M556 96h26m-13 -13v26M450 472h18m-9 -9v18" stroke="#f7c74d" stroke-width="3"/>
</svg>`;
