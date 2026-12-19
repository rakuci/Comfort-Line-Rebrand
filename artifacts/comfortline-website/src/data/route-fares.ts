// One-way EUR reference fares per vehicle.
// Class order matches the labels below. Airport pages reuse the matching city fares.
export const routeFares: Record<string, { outbound: number[]; inbound: number[] } | undefined> = {
  "/minsk-tallinn-transfer": {
    outbound: [549, 699, 849, 1149, 699, 899],
    inbound: [549, 699, 849, 1149, 699, 899],
  },
  "/minsk-vilnius-transfer": {
    outbound: [249, 299, 399, 549, 399, 499],
    inbound: [249, 299, 399, 549, 399, 499],
  },
  "/minsk-kaunas-transfer": {
    outbound: [239, 299, 399, 549, 349, 499],
    inbound: [239, 299, 399, 549, 349, 499],
  },
  "/minsk-klaipeda-transfer": {
    outbound: [349, 399, 499, 649, 449, 599],
    inbound: [349, 399, 499, 649, 449, 599],
  },
  "/riga-transfer": {
    outbound: [349, 449, 549, 649, 499, 649],
    inbound: [349, 449, 549, 649, 499, 649],
  },
  "/minsk-daugavpils-transfer": {
    outbound: [249, 299, 399, 599, 299, 449],
    inbound: [249, 299, 399, 599, 299, 449],
  },
  "/warsaw-transfer": {
    outbound: [399, 499, 649, 799, 549, 699],
    inbound: [399, 499, 649, 799, 549, 699],
  },
  "/minsk-krakow-transfer": {
    outbound: [699, 849, 849, 1149, 899, 899],
    inbound: [599, 699, 849, 1149, 699, 899],
  },
  "/minsk-gdansk-transfer": {
    outbound: [599, 699, 849, 1149, 699, 899],
    inbound: [599, 699, 849, 1149, 699, 899],
  },
  "/minsk-lodz-transfer": {
    outbound: [449, 549, 699, 949, 549, 749],
    inbound: [449, 549, 699, 949, 549, 749],
  },
  "/minsk-poznan-transfer": {
    outbound: [649, 749, 899, 1199, 749, 949],
    inbound: [649, 749, 899, 1199, 749, 949],
  },
  "/berlin-transfer": {
    outbound: [899, 1099, 1399, 1999, 999, 1299],
    inbound: [899, 1099, 1399, 1999, 999, 1299],
  },
  "/prague-transfer": {
    outbound: [999, 1199, 1549, 2199, 1199, 1499],
    inbound: [999, 1199, 1549, 2199, 1199, 1499],
  },
};

export const fareClasses = {
  ru: ["Эконом", "Комфорт", "Бизнес", "VIP", "Минивэн Комфорт", "Минивэн Бизнес"],
  en: ["Economy", "Comfort", "Business", "VIP", "Comfort minivan", "Business minivan"],
};

export const fareKeys = ["economy", "comfort", "business", "vip", "comfort_minivan", "business_minivan"] as const;
export type FareClass = typeof fareKeys[number];
export type VehicleClass = "any" | "premium" | FareClass;

export function bookingClasses(lang: "ru" | "en", anyLabel: string, premiumLabel: string) {
  return [
    { key: "any" as const, label: anyLabel },
    ...fareKeys.map((key, i) => ({ key, label: fareClasses[lang][i] })),
    { key: "premium" as const, label: premiumLabel },
  ];
}

export function roundedByn(eur: number, bynPerEur: number): number {
  // NBRB quotes EUR to four decimal places. Use integer units at the ceiling boundary.
  return Math.ceil(eur * Math.round(bynPerEur * 10000) / 100000) * 10;
}

const destinations = [
  { id: "vilnius_city", route: "/minsk-vilnius-transfer", names: ["Вильнюс", "Vilnius"] },
  { id: "vilnius_airport", route: "/minsk-vilnius-transfer", names: ["Аэропорт Вильнюса (VNO)", "Vilnius Airport (VNO)", "VNO"] },
  { id: "riga_city", route: "/riga-transfer", names: ["Рига", "Riga"] },
  { id: "warsaw_airport", route: "/warsaw-transfer", names: ["Аэропорт Шопена (WAW)", "Warsaw Chopin Airport (WAW)", "WAW", "Аэропорт Варшавы-Шопен (WAW)", "Аэропорт Варшава-Шопен (WAW)"] },
  { id: "warsaw_city", route: "/warsaw-transfer", names: ["Варшава", "Warsaw"] },
];

// Only known route identifiers enter analytics. Free-form addresses stay in the booking.
export function matchFareRoute(from: string, to: string) {
  const isMinsk = (place: string) => ["Минск", "Minsk"].includes(place.trim());
  const direction = isMinsk(from) ? "outbound" : isMinsk(to) ? "inbound" : null;
  if (!direction) return;
  const place = direction === "outbound" ? to : from;
  const destination = destinations.find(item => item.names.includes(place.trim()));
  if (!destination) return;
  return { id: destination.id, direction, fares: routeFares[destination.route]?.[direction] };
}
