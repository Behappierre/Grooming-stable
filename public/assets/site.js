// The pages and enquiry form work without JavaScript. This only enhances the menu
// and stops a local preview from pretending to send a real enquiry.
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

if (["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)) {
  document
    .querySelector('form[name="contact"]')
    ?.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = event.currentTarget.querySelector(".form-status");
      status.textContent =
        "This is a preview; your message has not been sent. Please use the phone number in the footer to discuss an appointment.";
      status.hidden = false;
      status.focus();
    });
}
