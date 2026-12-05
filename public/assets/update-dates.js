// Salon dates always use UK time, regardless of the visitor's timezone.
export function londonDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const part = (type) => parts.find((value) => value.type === type).value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}

export function visibleOn({ showFrom = "", expiresOn = "" }, today) {
  return (!showFrom || today >= showFrom) && (!expiresOn || today <= expiresOn);
}
