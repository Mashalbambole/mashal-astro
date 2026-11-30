// All Mashal content in ONE place: edit numbers, hours, texts and links only here.

// Site version: bump on every change.
export const VERSION = "2.9.1"; // 2.0.0 = Astro version · 2.1.0 = open/closed badge · 2.2.0 = badge texts + hours in footer · 2.3.0 = 3 guide pages · 2.4.0 = guide images + calculator · 2.5.0 = no frosted box behind cards · 2.6.0 = FAQ + map + footer in one screen, contacts above map · 2.7.0 = contacts removed from footer · 2.8.0 = ready questions in mascot chat · 2.9.0 = frosted box only behind intro · 2.9.1 = domain, facebook & sitemap pages

export type Product = { id: string; kg: number; h: number }; // h = picture height in px (bigger kg = taller)
export type Tab = "casa" | "att";

const phoneUi = "351 009 0147";
const hours = {
  label: "Aperti tutti i giorni",
  open: "09:00",
  close: "21:00",
  ui: "9:00 – 21:00",
};

export const DATA = {
  name: "Mashal Bombole Gas",

  // Your domain, e.g. "https://www.mashalbombolegas.it" (no slash at the end).
  // Needed for Google (canonical, sitemap) and link previews. Leave "" until the site is online.
  siteUrl: "https://mashalbambole.it",

  whatsapp: "393510090147",
  phone: "+393510090147",
  phoneUi,
  mobile: "+393445692112",

  // Order copy by email (so no order is lost if the customer never presses "Invia" in WhatsApp).
  // 1. Go to web3forms.com, enter the email that should receive orders, and get the free Access Key.
  // 2. Paste the key here. Leave "" to turn the email copy off.
  // Today: Mashal's Gmail. Later: change the email on Web3Forms to the professional one (e.g. ordini@...).
  orderEmailKey: "",
  orderEmailUrl: "https://api.web3forms.com/submit",

  address: "Via Alceo Cattalochino 15",
  city: "Sassari",
  zip: "07100",
  region: "SS",
  geo: { lat: 40.71772, lng: 8.56501 },
  hours,

  // Social links: icons appear automatically once a link is added.
  facebook: "https://www.facebook.com/share/1E8KB9jSLm/",
  instagram: "",

  // Footer links: leave "" to hide a link.
  links: { chiSiamo: "/chi-siamo/", privacy: "/privacy-policy/" },

  // Pages listed in sitemap.xml
  sitemapPages: [
    "/",
    "/come-capire-se-bombola-gas-sta-finendo/",
    "/quanto-dura-bombola-gpl/",
    "/quando-bombola-gas-diventa-pericolosa/",
    "/chi-siamo/",
    "/privacy-policy/",
  ],

  maps: "https://maps.google.com/?cid=2794036687926099681",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.013494151211!2d8.56500577481805!3d40.71771943726731!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12dc612be9d8f0af%3A0x26c66990713e7ee1!2sMashal%20Bombole%20Gas!5e0!3m2!1sit!2sit!4v1793446703893!5m2!1sit!2sit",

  cylinderImg: "/bombola.webp",
  background: "/bg.webp",
  logo: "/logo.webp",

  tabs: { casa: "Per la casa", att: "Bar e ristoranti" } as Record<Tab, string>,
  products: {
    casa: [
      { id: "c10", kg: 10, h: 84 },
      { id: "c15", kg: 15, h: 108 },
      { id: "c20", kg: 20, h: 130 },
      { id: "c25", kg: 25, h: 150 },
    ],
    att: [
      { id: "a25", kg: 25, h: 150 },
      { id: "a62", kg: 62, h: 176 },
    ],
  } as Record<Tab, Product[]>,

  checks: ["GPL e propano", "Ritiriamo la vuota", "Collegamento sicuro", "Pagamento alla consegna"],

  guides: [
    { label: "Bombola gas finita", href: "/come-capire-se-bombola-gas-sta-finendo/", title: "Come capire se la bombola gas sta finendo" },
    { label: "Durata bombola GPL", href: "/quanto-dura-bombola-gpl/", title: "Quanto dura una bombola GPL" },
    { label: "Bombola gas pericolosa", href: "/quando-bombola-gas-diventa-pericolosa/", title: "Quando una bombola gas diventa pericolosa" },
  ],

  // Ready questions in the mascot chat: tap one and the answer appears at once
  quickQuestions: [
    { q: "Quanto costa la consegna?", a: "La consegna è gratuita in tutta Sassari." },
    { q: "Arrivate oggi?", a: `Sì, di solito consegniamo in giornata, tutti i giorni dalle ${hours.ui.replace(" – ", " alle ")}.` },
    { q: "Quale bombola mi serve?", a: "Per la cucina di casa la più scelta è la 15 kg; per ristoranti e pizzerie la 62 kg." },
    { q: "Ritirate la vuota?", a: "Sì, ritiriamo sempre la vuota quando portiamo la piena." },
    { q: "Come pago?", a: "Paghi alla consegna, direttamente al nostro incaricato." },
  ],

  faqs: [
    { q: "Quanto tempo ci vuole per la consegna?", a: `Di solito consegniamo in giornata in tutta Sassari, dalle ${hours.ui.replace(" – ", " alle ")}.` },
    { q: "Ritirate la bombola vuota?", a: "Sì, ritiriamo sempre la vuota quando portiamo la piena." },
    { q: "Consegnate anche la domenica?", a: "Sì, siamo aperti tutti i giorni, festivi compresi." },
    { q: "Quale bombola mi serve?", a: `Per la cucina di casa la più scelta è la 15 kg, per ristoranti e pizzerie la 62 kg. Se hai dubbi chiamaci al ${phoneUi}.` },
    { q: "Come pago?", a: "Paghi alla consegna, direttamente al nostro incaricato." },
    { q: "In quali zone consegnate?", a: "Consegniamo in tutta la città di Sassari, in ogni quartiere." },
  ],
};