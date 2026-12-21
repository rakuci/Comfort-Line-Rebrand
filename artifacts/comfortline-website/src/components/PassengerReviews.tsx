import { gtagEvent } from "@/lib/gtag";
import { Star } from "lucide-react";
import { useLang } from "@/context/language-context";
import { getHomeSectionHref } from "@/lib/lang-urls";

const destinations = {
  vilnius: {
    ru: ["Вильнюс — Минск", "/трансфер-минск-вильнюс"],
    en: ["Vilnius to Minsk", "/minsk-vilnius-transfer"],
    reverse: true,
  },
  warsaw: {
    ru: ["Варшава — Минск", "/трансфер-варшава"],
    en: ["Warsaw to Minsk", "/warsaw-transfer"],
    reverse: true,
  },
  kaunas: {
    ru: ["Минск — Каунас и обратно", "/трансфер-минск-каунас"],
    en: ["Minsk to Kaunas and back", "/minsk-kaunas-transfer"],
  },
  kaunasReturn: {
    ru: ["Каунас — Минск", "/трансфер-минск-каунас"],
    en: ["Kaunas to Minsk", "/minsk-kaunas-transfer"],
  },
  airports: {
    ru: ["Трансферы в аэропорты", "/путеводитель-аэропорты"],
    en: ["Airport transfers", "/airport-transfer-guide"],
  },
  europe: {
    ru: ["Поездки по Европе", "/путеводитель-трансферы-по-европе"],
    en: ["European transfers", "/europe-private-transfer-guide"],
  },
} as const;

interface Review {
  author: string;
  date: string;
  source: "Google Maps" | "Tripadvisor";
  url: string;
  stars: number;
  destination: keyof typeof destinations | "fleet" | "services";
  ru: string;
  en: string;
}

// Editorial summaries. Only match a city pair when both endpoints are in the original.
const reviews: Review[] = [
  {
    author: "Darya Ch",
    date: "2026-12-19",
    source: "Google Maps",
    url: "https://maps.app.goo.gl/hztRhcD2HRr9UWM99",
    stars: 5,
    destination: "vilnius",
    ru: "Дарья поблагодарила Евгения за аккуратное вождение на пути из Вильнюса в Минск. Границу прошли без задержек.",
    en: "Darya appreciated Evgeny’s careful driving from Vilnius to Minsk. She reported no delays at the border.",
  },
  {
    author: "Малена Асе",
    date: "2026-12-21",
    source: "Google Maps",
    url: "https://maps.app.goo.gl/d6fJ9kN2gs1Dz8aj6",
    stars: 5,
    destination: "airports",
    ru: "Когда Малена вышла из аэропорта, водитель уже ждал. После пересечения границы Евгений довёз пассажиров прямо до дома.",
    en: "Malena’s driver was waiting when she arrived at the airport. After crossing the border, Evgeny took the passengers straight home.",
  },
  {
    author: "Vitali B",
    date: "2026-08-05",
    source: "Tripadvisor",
    url: "https://www.tripadvisor.com/ShowUserReviews-g294448-d34505679-r1071614783-ComfortLine-Minsk_Minsk_Region.html",
    stars: 5,
    destination: "warsaw",
    ru: "После долгого перелёта через Атлантику Виталий особенно оценил комфорт поездки из Варшавы в Минск с семьёй.",
    en: "After a tiring transatlantic flight, Vitali appreciated the chance to relax on the ride from Warsaw to Minsk with his family.",
  },
  {
    author: "Анна Максимович",
    date: "2026-09-13",
    source: "Google Maps",
    url: "https://maps.app.goo.gl/S1dgMHL9kcpksocf9",
    stars: 5,
    destination: "kaunas",
    ru: "Анна заранее договорилась с Андреем об обратной поездке из Каунаса. Машина была на месте вовремя, и семье не пришлось ждать.",
    en: "Anna arranged the return pickup from Kaunas with Andrey in advance. The car was there on time and her family didn’t have to wait.",
  },
  {
    author: "Sandra Glinka",
    date: "2026-12-14",
    source: "Google Maps",
    url: "https://maps.app.goo.gl/BjspMH8ikg5hzsb87",
    stars: 5,
    destination: "fleet",
    ru: "Сандра отметила чистоту автомобиля и то, что во время поездки ей помогли и ответили на вопросы.",
    en: "Sandra liked the clean car and appreciated the help and explanations she received during the trip.",
  },
  {
    author: "Mike S",
    date: "2026-11-20",
    source: "Tripadvisor",
    url: "https://www.tripadvisor.com/ShowUserReviews-g294448-d34505679-r1086175411-ComfortLine-Minsk_Minsk_Region.html",
    stars: 5,
    destination: "europe",
    ru: "В отзыве о деловой поездке Майк отметил пунктуальность и быстрое прохождение границы.",
    en: "Mike highlighted the punctual pickup and a quick border crossing on his business trip.",
  },
  {
    author: "Максим Максимович",
    date: "2026-09-13",
    source: "Google Maps",
    url: "https://maps.app.goo.gl/QjPq6JqZZRrTeoUA7",
    stars: 5,
    destination: "kaunas",
    ru: "Семья Максима из четырёх человек ездила из Минска в Каунас и обратно. Андрей следил за очередью на границе, помог с багажом и вовремя делал остановки.",
    en: "Maxim’s family of four travelled from Minsk to Kaunas and back. Andrey monitored the border queue, helped with luggage and made timely stops.",
  },
  {
    author: "Максим М",
    date: "2026-09-12",
    source: "Tripadvisor",
    url: "https://www.tripadvisor.com/ShowUserReviews-g294448-d34505679-r1077496087-ComfortLine-Minsk_Minsk_Region.html",
    stars: 5,
    destination: "services",
    ru: "Максим рассказал, что поездка прошла комфортно и пассажиры успели вовремя.",
    en: "Maxim said the ride was comfortable and the group arrived on time.",
  },
  {
    author: "Arnold P",
    date: "2026-07-06",
    source: "Tripadvisor",
    url: "https://www.tripadvisor.com/ShowUserReviews-g294448-d34505679-r1067254519-ComfortLine-Minsk_Minsk_Region.html",
    stars: 5,
    destination: "kaunasReturn",
    ru: "На пути из Каунаса в Минск Арнольду пригодились советы водителя о провозе вещей и наличных через границу.",
    en: "On the way from Kaunas to Minsk, Arnold found the driver’s advice about taking goods and cash across the border helpful.",
  },
  {
    author: "Arnold Petkow",
    date: "2026-07-01",
    source: "Google Maps",
    url: "https://maps.app.goo.gl/kvhbYzfc81XKWkZk8",
    stars: 5,
    destination: "europe",
    ru: "Арнольд отметил приятное общение с водителем и быстрое прохождение пограничного контроля.",
    en: "Arnold appreciated the friendly service and reported a quick passage through border control.",
  },
];

function destinationLink(key: Review["destination"], lang: "ru" | "en") {
  if (key === "fleet" || key === "services") {
    const label = key === "fleet"
      ? (lang === "ru" ? "Наши автомобили" : "Our vehicles")
      : (lang === "ru" ? "Все направления" : "All destinations");
    return { label, href: getHomeSectionHref(lang, key) };
  }
  const destination = destinations[key];
  const [label, path] = destination[lang];
  return { label, href: path + ("reverse" in destination ? "#return" : "") };
}

function ReviewCard({ review, showDestination }: { review: Review; showDestination: boolean }) {
  const { lang } = useLang();
  const link = destinationLink(review.destination, lang);
  const date = new Intl.DateTimeFormat(lang === "ru" ? "ru" : "en-GB", {
    dateStyle: "medium", timeZone: "UTC",
  }).format(new Date(review.date));
  return (
    <article className="flex min-w-0 flex-col rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold">{review.author}</h3>
        <span className="inline-flex gap-0.5 text-primary" role="img" aria-label={`${review.stars}/5`}>
          {Array.from({ length: review.stars }, (_, i) => <Star key={i} aria-hidden="true" className="size-4 fill-current" />)}
        </span>
      </div>
      <time dateTime={review.date} className="mt-1 text-xs text-muted-foreground">{date}</time>
      <p className="my-4 flex-1 text-sm leading-relaxed">{review[lang]}</p>
      <div className="flex flex-wrap items-center justify-between gap-x-4 border-t border-border/60 pt-2 text-sm">
        {showDestination && <a href={link.href} className="py-2 font-semibold text-primary hover:underline">{link.label}</a>}
        <a href={review.url} target="_blank" rel="noopener noreferrer"
          onClick={() => gtagEvent("review_source_click", { platform: review.source, destination: review.destination })}
          aria-label={`${review.source} · ${review.author}`}
          className="py-2 text-muted-foreground underline underline-offset-4 hover:text-foreground">{review.source}</a>
      </div>
    </article>
  );
}

export function PassengerReviews({ pathEn }: { pathEn?: string }) {
  const { lang } = useLang();
  const home = !pathEn;
  const items = home ? reviews : reviews.filter(({ destination }) =>
    destination !== "fleet" && destination !== "services" && destinations[destination].en[1] === pathEn);
  if (!items.length) return null;
  const cards = items.map(review => <ReviewCard key={review.url} review={review} showDestination={home} />);
  return (
    <section className="space-y-4">
      {!home && <h2 className="text-2xl font-bold">{lang === "ru" ? "Отзывы о маршруте" : "Passenger reviews on this route"}</h2>}
      <p className={`text-sm text-muted-foreground ${home ? "text-center" : ""}`}>
        {lang === "ru" ? "Краткий пересказ отзывов. По ссылке на источник откроется оригинал." : "Review summaries. Select the source to read the original."}
      </p>
      <div className={items.length === 1 ? "" : "grid gap-4 md:grid-cols-2"}>{home ? cards.slice(0, 4) : cards}</div>
      {home && cards.length > 4 && (
        <details>
          <summary className="cursor-pointer py-3 text-center font-semibold text-primary">
            {lang === "ru" ? "Ещё отзывы" : "More reviews"} ({cards.length - 4})
          </summary>
          <div className="mt-3 grid gap-4 md:grid-cols-2">{cards.slice(4)}</div>
        </details>
      )}
    </section>
  );
}
