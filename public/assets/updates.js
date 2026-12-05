import { londonDate, visibleOn } from "./update-dates.js";

const datedItems = [...document.querySelectorAll("[data-salon-update]")];
const news = document.querySelector("[data-news-section]");

function refreshUpdates() {
  const today = londonDate();
  for (const item of datedItems) item.hidden = !visibleOn(item.dataset, today);
  if (news) news.hidden = !news.querySelector("[data-salon-update]:not([hidden])");
}

if (datedItems.length) {
  refreshUpdates();
  // Also expire items in an open tab and refresh after returning to the page.
  setInterval(refreshUpdates, 60_000);
  document.addEventListener("visibilitychange", refreshUpdates);
  window.addEventListener("pageshow", refreshUpdates);
}
