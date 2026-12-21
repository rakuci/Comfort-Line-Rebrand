export const SITE_URL = "https://comfortline.by";

export const DEFAULT_OG_IMAGE = `${SITE_URL}/opengraph.jpg`;

export const GOOGLE_REVIEW_URL =
  "https://www.google.com/maps?cid=8221901216004637668";

export const YANDEX_REVIEW_URL =
  "https://yandex.by/profile/225346737717";

export const TRIPADVISOR_REVIEW_URL =
  "https://www.tripadvisor.com/Attraction_Review-g294448-d34505679-Reviews-ComfortLine-Minsk_Minsk_Region.html";

export const BUSINESS = {
  name: "ComfortLine",
  legalName: "ComfortLine Transfer",
  phone: "+375447620649",
  phoneDisplay: "+375 (44) 762-06-49",
  email: "info@comfortline.by",
  city: "Minsk",
  country: "BY",
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.svg`,
  image: `${SITE_URL}/opengraph.jpg`,
  sameAs: [
    GOOGLE_REVIEW_URL,
    TRIPADVISOR_REVIEW_URL,
    YANDEX_REVIEW_URL,
    "https://t.me/+375447620649",
    "https://wa.me/375447620649",
    "https://www.instagram.com/transfer_comfortline/",
    "https://m.me/103816619260365",
  ],
  serviceArea: ["Minsk", "Belarus", "Lithuania", "Poland", "Latvia", "Estonia", "Germany", "Czech Republic"],
  geo: { lat: 53.9006, lng: 27.5590 },
  foundingDate: "2018",
  slogan: {
    ru: "Комфортный трансфер из Минска в аэропорты Вильнюса и Варшавы",
    en: "Comfortable transfers from Minsk to Vilnius and Warsaw airports",
  },
  paymentAccepted: ["Cash", "Credit Card"],
  currenciesAccepted: "BYN",
};

export const INDEXNOW_KEY = "c8f3d2a1b94e47f6ae7c1d0b5a8e3c92";
