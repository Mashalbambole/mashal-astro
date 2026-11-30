// Homepage: tabs, cylinder cart, order form (WhatsApp + email copy), FAQ, map.
import { DATA, type Product, type Tab } from "../data/mashal";
import { MENU_EVENT, closeOtherMenus } from "./menus";

type Cart = Record<string, number>;
type Item = Product & { type: string };

const KEY = "mashalCart";
const MAP_KEY = "mashalMap";
const MAX = 20; // max cylinders of one size per order (same value in pages/index.astro)
const TABS = Object.keys(DATA.products) as Tab[];
const ALL: Item[] = TABS.flatMap((t) => DATA.products[t].map((p) => ({ ...p, type: DATA.tabs[t] })));
const IDS = new Set(ALL.map((p) => p.id));

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const countEl = $("mh-count");
const cartBtn = $("mh-cart-btn");
const drawer = $("mh-drawer");
const overlay = $("mh-overlay");
const closeBtn = $("mh-close");
const itemsEl = $("mh-items");
const emptyEl = $("mh-empty");
const doneEl = $("mh-done");
const errorEl = $("mh-error");
const form = $<HTMLFormElement>("mh-form");

/* ---------- Cart data ---------- */
// Keep only valid, known products (protects against old saved carts).
function cleanCart(raw: unknown): Cart {
  const out: Cart = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [id, q] of Object.entries(raw as Record<string, unknown>)) {
    if (IDS.has(id) && typeof q === "number" && Number.isInteger(q) && q > 0) out[id] = Math.min(q, MAX);
  }
  return out;
}

let cart: Cart = {};
try { cart = cleanCart(JSON.parse(localStorage.getItem(KEY) || "{}")); } catch {}
let done = false;

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {}
}

function change(id: string, d: number) {
  if (!IDS.has(id)) return;
  const q = Math.min(MAX, Math.max(0, (cart[id] || 0) + d));
  if (q) cart[id] = q;
  else delete cart[id];
  save();
  if (d > 0) {
    done = false;
    countEl.classList.remove("mh-bump");
    void countEl.offsetWidth; // restart the bump animation
    countEl.classList.add("mh-bump");
  }
  render();
}

function render() {
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  countEl.textContent = String(count);
  countEl.setAttribute("aria-label", `${count} bombole`);

  document.querySelectorAll<HTMLElement>(".mh-card").forEach((card) => {
    const q = cart[card.dataset.id || ""] || 0;
    card.classList.toggle("is-in", q > 0);
    (card.querySelector(".mh-add") as HTMLElement).hidden = q > 0;
    (card.querySelector(".mh-step") as HTMLElement).hidden = q === 0;
    (card.querySelector(".mh-qty b") as HTMLElement).textContent = String(q);
    (card.querySelector(".mh-plus") as HTMLButtonElement).disabled = q >= MAX;
  });

  const items = ALL.filter((p) => cart[p.id]);
  itemsEl.replaceChildren(...items.map((p) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div><strong>${p.kg} kg</strong><small>${p.type}</small></div>
      <div class="mh-row-step">
        <button type="button" class="mh-minus" aria-label="Togli una bombola da ${p.kg} kg" data-minus="${p.id}">−</button>
        <span>${cart[p.id]}</span>
        <button type="button" class="mh-plus" aria-label="Aggiungi una bombola da ${p.kg} kg" data-add="${p.id}"${cart[p.id] >= MAX ? " disabled" : ""}>+</button>
      </div>`;
    return li;
  }));

  itemsEl.hidden = items.length === 0;
  emptyEl.hidden = count > 0 || done;
  form.hidden = count === 0;
  doneEl.hidden = !(done && count === 0);
}

/* ---------- Cart drawer ---------- */
let lastFocus: HTMLElement | null = null;

function openCart() {
  lastFocus = document.activeElement as HTMLElement;
  closeOtherMenus("cart");
  drawer.hidden = false;
  overlay.hidden = false;
  document.body.classList.add("mh-lock");
  closeBtn.focus();
}

function closeCart() {
  if (drawer.hidden) return;
  drawer.hidden = true;
  overlay.hidden = true;
  document.body.classList.remove("mh-lock");
  lastFocus?.focus();
}

cartBtn.addEventListener("click", openCart);
closeBtn.addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCart(); });
window.addEventListener(MENU_EVENT, (e) => { if ((e as CustomEvent<string>).detail !== "cart") closeCart(); });

// Keep keyboard focus inside the cart while it is open
drawer.addEventListener("keydown", (e) => {
  if (e.key !== "Tab") return;
  const f = Array.from(drawer.querySelectorAll<HTMLElement>("button, input, a[href]"))
    .filter((el) => !el.closest("[hidden]") && el.tabIndex >= 0 && !(el as HTMLButtonElement).disabled);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

// + and − buttons (cards and drawer)
document.addEventListener("click", (e) => {
  const t = e.target as HTMLElement;
  const add = t.closest<HTMLElement>("[data-add]");
  const minus = t.closest<HTMLElement>("[data-minus]");
  if (add) change(add.dataset.add || "", 1);
  else if (minus) change(minus.dataset.minus || "", -1);
});

/* ---------- Tabs ---------- */
const tabBtns = Array.from(document.querySelectorAll<HTMLButtonElement>(".mh-tab"));
function selectTab(i: number, focus = false) {
  tabBtns.forEach((b, j) => {
    const on = j === i;
    b.classList.toggle("is-on", on);
    b.setAttribute("aria-selected", String(on));
    b.tabIndex = on ? 0 : -1;
    $(`mh-list-${b.dataset.tab}`).hidden = !on;
    if (on && focus) b.focus();
  });
}
tabBtns.forEach((b, i) => {
  b.addEventListener("click", () => selectTab(i));
  b.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    selectTab((i + (e.key === "ArrowRight" ? 1 : -1) + tabBtns.length) % tabBtns.length, true);
  });
});

/* ---------- Order form → WhatsApp + email copy ---------- */
// Short order code like "K7M2" (no 0/O or 1/I, so it is easy to read on the phone).
function orderCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const n = new Uint32Array(4);
  crypto.getRandomValues(n);
  return Array.from(n, (x) => chars[x % chars.length]).join("");
}

type OrderMail = { code: string; list: string[]; nome: string; tel: string; address: string; note: string };

// Sends a copy of the order to Mashal's email via Web3Forms (free). Skipped when no key is set.
function sendOrderEmail(o: OrderMail) {
  const key = DATA.orderEmailKey;
  if (!key) return;
  const body = new URLSearchParams({
    access_key: key,
    subject: `Nuovo ordine #${o.code} · ${o.nome}`,
    from_name: "Sito Mashal Bombole Gas",
    Ordine: `#${o.code}`,
    Bombole: o.list.join(", "),
    Nome: o.nome,
    Telefono: o.tel,
    Indirizzo: o.address,
    Note: o.note || "-",
    Pagamento: "Alla consegna",
    Attenzione: "Il cliente è stato mandato su WhatsApp. Se il messaggio WhatsApp con questo codice non arriva, chiamalo.",
  });
  // keepalive: the email still goes out even if the page changes to WhatsApp.
  fetch(DATA.orderEmailUrl, { method: "POST", body, headers: { Accept: "application/json" }, keepalive: true }).catch(() => {});
}

function setInvalid(name: string, bad: boolean) {
  form.querySelector(`input[name="${name}"]`)?.setAttribute("aria-invalid", String(bad));
}

// Clear a field's red border as soon as the customer types in it
form.addEventListener("input", (e) => {
  const input = e.target as HTMLInputElement;
  if (input.getAttribute("aria-invalid") === "true") setInvalid(input.name, false);
  errorEl.hidden = !form.querySelector('[aria-invalid="true"]');
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const get = (k: string) => String(fd.get(k) || "").trim();
  const f = { nome: get("nome"), tel: get("tel"), indirizzo: get("indirizzo"), note: get("note") };
  const bad = { nome: !f.nome, tel: f.tel.replace(/\D/g, "").length < 8, indirizzo: !f.indirizzo };

  for (const [name, isBad] of Object.entries(bad)) setInvalid(name, isBad);
  const firstBad = Object.keys(bad).find((k) => bad[k as keyof typeof bad]);
  errorEl.hidden = !firstBad;
  if (firstBad) {
    form.querySelector<HTMLInputElement>(`input[name="${firstBad}"]`)?.focus();
    return;
  }

  // Spam robots fill the hidden "website" field; real people never see it.
  if (get("website")) return;

  const code = orderCode(); // same code in WhatsApp and email, so Mashal can match them
  const list = ALL.filter((p) => cart[p.id]).map((p) => `${cart[p.id]} × ${p.kg} kg (${p.type})`);
  const address = `${f.indirizzo}, ${DATA.city}`;

  const lines = [`*Nuovo ordine dal sito* #${code}`, ""];
  list.forEach((l) => lines.push(`• ${l}`));
  lines.push("", `Nome: ${f.nome}`, `Telefono: ${f.tel}`, `Indirizzo: ${address}`);
  if (f.note) lines.push(`Note: ${f.note}`);
  lines.push("", "Pagamento alla consegna");

  // 1. Open WhatsApp in a new tab and keep the site open in this one.
  const url = `https://wa.me/${DATA.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
  const win = window.open(url, "_blank");
  if (win) win.opener = null;

  // 2. Email a copy to Mashal, so the order is not lost if the customer never presses "Invia".
  sendOrderEmail({ code, list, nome: f.nome, tel: f.tel, address, note: f.note });

  if (!win) window.location.href = url; // pop-up blocked: open WhatsApp here instead

  cart = {};
  save();
  form.reset();
  done = true;
  render();
});

/* ---------- FAQ: all closed at start, only one open at a time ---------- */
const faqs = Array.from(document.querySelectorAll<HTMLDetailsElement>(".mh-faq"));
faqs.forEach((d) => {
  d.querySelector("summary")?.addEventListener("click", (e) => {
    e.preventDefault();
    const willOpen = !d.open;
    faqs.forEach((x) => { x.open = false; });
    d.open = willOpen;
  });
});

/* ---------- Map: Google loads only after the visitor clicks (privacy + speed) ---------- */
const mapBox = $("mh-map");
function showMap() {
  const iframe = document.createElement("iframe");
  iframe.src = mapBox.dataset.src || "";
  iframe.title = mapBox.dataset.title || "Mappa";
  iframe.loading = "lazy";
  iframe.allowFullscreen = true;
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  mapBox.replaceChildren(iframe);
}
$("mh-map-btn").addEventListener("click", () => {
  showMap();
  try { localStorage.setItem(MAP_KEY, "1"); } catch {}
});
try { if (localStorage.getItem(MAP_KEY) === "1") showMap(); } catch {}

render();
