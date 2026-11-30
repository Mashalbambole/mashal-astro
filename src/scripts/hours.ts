// Open / closed badge in the hours box. Uses Italian time (Europe/Rome), whatever the visitor's timezone.
const box = document.getElementById("mh-hours");
const badge = document.getElementById("mh-status");

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};
const show = (hhmm: string) => hhmm.replace(/^0/, ""); // "09:00" → "9:00"

function update() {
  if (!box || !badge) return;
  const open = box.dataset.open || "09:00";
  const close = box.dataset.close || "21:00";

  const parts = new Intl.DateTimeFormat("it-IT", {
    timeZone: "Europe/Rome", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value || 0);
  const now = get("hour") * 60 + get("minute");

  const isOpen = now >= toMin(open) && now < toMin(close);
  const closingSoon = isOpen && toMin(close) - now <= 60; // last hour before closing

  badge.className = `mh-status ${isOpen ? "is-open" : "is-closed"}`;
  badge.textContent = isOpen ? (closingSoon ? "Chiude a breve" : "Aperto") : "Chiuso";
  badge.title = isOpen ? `Aperto fino alle ${show(close)}` : `Apre alle ${show(open)}`;
  badge.hidden = false;
  box.classList.add("has-status");
}

update();
setInterval(update, 60_000);
