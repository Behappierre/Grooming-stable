import { londonDate } from "../public/assets/update-dates.js";

// Used only in non-production builds. These are demonstrations, not salon notices.
export function exampleUpdates() {
  return {
    announcement: {
      enabled: true,
      title: "Preview only — example announcement",
      message: "Violette can put a short salon notice here. This is example content, not a live announcement.",
      linkLabel: "Contact the salon",
      linkUrl: "/contact/",
    },
    items: [
      {
        enabled: true, type: "event", title: "An event at the salon (example)",
        message: "This demonstrates an event with a date, photo and enquiry link. It is not a real event.",
        eventDate: londonDate(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)),
        image: "/assets/our-dogs-picnic-photography.webp",
        imageAlt: "Five puppies wearing rabbit-ear hats, photographed by Picnic Photography",
        linkLabel: "Ask Violette", linkUrl: "/contact/", order: 1,
      },
      {
        enabled: true, type: "news", title: "A note from the salon (example)",
        message: "The owner can share a message here and choose whether to include a photo.\n\nThis example also shows a second paragraph.",
        order: 2,
      },
      { enabled: true, type: "news", title: "Expired example", message: "Must stay hidden.", expiresOn: "2000-01-01" },
      { enabled: true, type: "news", title: "Future example", message: "Must stay hidden.", showFrom: "2099-01-01" },
      { enabled: false, type: "news", title: "Unpublished example", message: "Must not reach the HTML." },
    ],
  };
}
