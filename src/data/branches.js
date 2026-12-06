
export const BRANCHES = [
  {
    id: "xon",
    name: "br.xon",
    addr: "br.xon.a",
    lat: 41.238753,
    lng: 69.275259,
    query: "Intellect Academy Xonobod 68-poliklinika Toshkent",
  },
  {
    id: "qoy",
    name: "br.qoy",
    addr: "br.qoy.a",
    lat: 41.244934,
    lng: 69.287739,
    query: "Intellect Academy Qo‘yliq 6-kvartal Toshkent",
  },
];

const hasCoords = (b) => typeof b.lat === "number" && typeof b.lng === "number";

const place = (b) => (hasCoords(b) ? `${b.lat},${b.lng}` : b.query);

export const embedUrl = (b) => `https://maps.google.com/maps?q=${encodeURIComponent(place(b))}&z=17&hl=uz&output=embed`;

export const openUrl = (b) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place(b))}`;

export const routeUrl = (b) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place(b))}`;