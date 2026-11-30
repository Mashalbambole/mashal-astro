// Small pop-up menus (guides, contact, cart): only ONE can be open at a time.
// Opening one closes the others. Outside tap or Escape closes it.
// A menu is any element with data-menu="name", a [data-toggle] button and an aria-controls target.

export const MENU_EVENT = "mh-menu";

export function closeOtherMenus(id: string) {
  window.dispatchEvent(new CustomEvent(MENU_EVENT, { detail: id }));
}

document.querySelectorAll<HTMLElement>("[data-menu]").forEach((menu) => {
  const id = menu.dataset.menu || "";
  const btn = menu.querySelector<HTMLButtonElement>("[data-toggle]");
  const panel = btn && document.getElementById(btn.getAttribute("aria-controls") || "");
  if (!btn || !panel) return;

  const set = (on: boolean) => {
    panel.hidden = !on;
    btn.setAttribute("aria-expanded", String(on));
    menu.classList.toggle("is-open", on);
  };

  btn.addEventListener("click", () => {
    const on = panel.hidden;
    if (on) closeOtherMenus(id);
    set(on);
  });
  window.addEventListener(MENU_EVENT, (e) => {
    if ((e as CustomEvent<string>).detail !== id) set(false);
  });
  document.addEventListener("pointerdown", (e) => {
    if (!panel.hidden && !menu.contains(e.target as Node)) set(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") set(false);
  });
});
