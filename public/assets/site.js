// The content and enquiry form work without JavaScript. These are small,
// optional enhancements for navigation and local previews.
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#main-nav");

if (toggle && nav) {
  toggle.hidden = false;
  document.documentElement.classList.add("menu-ready");

  function closeMenu(returnFocus = false) {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    if (returnFocus) toggle.focus();
  }

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      toggle.getAttribute("aria-expanded") === "true"
    )
      closeMenu(true);
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".site-header")) closeMenu();
  });
  matchMedia("(min-width: 761px)").addEventListener("change", () =>
    closeMenu(),
  );
}

const service = document.querySelector("#service");
const requested = new URLSearchParams(location.search).get("service");
if (service && !service.value && requested &&
    Array.from(service.options).some((option) => option.value === requested)) {
  service.value = requested;
}

if (["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)) {
  document
    .querySelector('form[name="contact"]')
    ?.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = event.currentTarget.querySelector(".form-status");
      status.textContent =
        "Local preview only. Your message has not been sent.";
      status.hidden = false;
      status.focus();
    });
}
