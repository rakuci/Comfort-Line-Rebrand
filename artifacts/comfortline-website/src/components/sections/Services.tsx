import { useState } from "react";
import { ArrowRight, ArrowRightLeft, ChevronDown, MoveUpRight } from "lucide-react";
import { useLang } from "@/context/language-context";
import { getAlternateLangHref } from "@/lib/lang-urls";
import { BookingModal } from "./BookingModal";

type Choice = [path: string, en: string, ru: string];
type Region = [en: string, ru: string, choices: Choice[]];
interface Journey {
  title: [string, string];
  description: [string, string];
  regions: Region[];
}

const capitals: Choice[] = [
  ["/warsaw-transfer", "Warsaw", "Варшава"],
  ["/riga-transfer", "Riga", "Рига"],
  ["/minsk-vilnius-transfer", "Vilnius", "Вильнюс"],
  ["/minsk-tallinn-transfer", "Tallinn", "Таллин"],
];

const journeys: Journey[] = [
  {
    title: ["Airport Transfers", "Трансферы в аэропорт"],
    description: ["Choose your terminal for a private pickup or drop-off.", "Выберите аэропорт для встречи после рейса или поездки к вылету."],
    regions: [
      ["Lithuania", "Литва", [["/minsk-vilnius-airport","Vilnius · VNO","Вильнюс · VNO"],["/minsk-kaunas-airport","Kaunas · KUN","Каунас · KUN"]]],
      ["Poland", "Польша", [["/minsk-warsaw-airport","Warsaw Chopin · WAW","Варшава Шопен · WAW"],["/minsk-warsaw-modlin-airport","Warsaw Modlin · WMI","Варшава Модлин · WMI"]]],
      ["Latvia & Estonia", "Латвия и Эстония", [["/minsk-riga-airport","Riga · RIX","Рига · RIX"],["/minsk-tallinn-transfer","Tallinn · TLL","Таллин · TLL"]]],
    ],
  },
  {
    title: ["Belarus & Resorts", "Беларусь и здравницы"],
    description: ["Travel across Minsk, between regional cities or to the lakeside resorts of Naroch and Braslav.", "Поездки по Минску, между областными городами и к озёрам Нарочи и Браслава."],
    regions: [["City & countryside", "Город и загород", [["/minsk-city-transfer","Within Minsk","По Минску"],["/belarus-transfer","Across Belarus","По Беларуси"],["/sanatorium-transfer","Sanatoriums & resorts","Санатории и курорты"],["/belarus-city-transfers","Regional city connections","Маршруты по городам Беларуси"]]]],
  },
  {
    title: ["Group, VIP & Specialty", "Группа, VIP и спецуслуги"],
    description: ["Plan for extra passengers, business meetings or a ski weekend with equipment.", "Выберите транспорт для компании, деловой встречи или поездки с лыжным снаряжением."],
    regions: [["Travel services", "Услуги", [["/group-transfer","Group & family transfers","Для групп и семей"],["/vip-transfer","VIP chauffeur service","VIP-трансфер с водителем"],["/ski-transfer","Ski resort transfers","На горнолыжные курорты"]]]],
  },
  {
    title: ["Across Europe", "По всей Европе"],
    description: ["Explore cross-border routes by country, from Baltic capitals to Central Europe.", "Выберите страну и город для поездки из Минска или обратного трансфера."],
    regions: [
      ["Lithuania", "Литва", [["/lithuania-transfer","All Lithuanian routes","Все маршруты по Литве"],capitals[2],["/minsk-kaunas-transfer","Kaunas","Каунас"],["/minsk-klaipeda-transfer","Klaipėda","Клайпеда"],["/minsk-palanga-transfer","Palanga","Паланга"],["/minsk-trakai-transfer","Trakai","Тракай"],["/minsk-druskininkai-transfer","Druskininkai","Друскининкай"]]],
      ["Poland", "Польша", [["/poland-transfer","All Polish routes","Все маршруты по Польше"],capitals[0],["/minsk-krakow-transfer","Kraków","Краков"],["/minsk-gdansk-transfer","Gdańsk","Гданьск"],["/minsk-wroclaw-transfer","Wrocław","Вроцлав"],["/minsk-lodz-transfer","Łódź","Лодзь"],["/minsk-poznan-transfer","Poznań","Познань"],["/minsk-katowice-transfer","Katowice","Катовице"]]],
      ["Latvia", "Латвия", [["/latvia-transfer","All Latvian routes","Все маршруты по Латвии"],capitals[1],["/minsk-jurmala-transfer","Jūrmala","Юрмала"],["/minsk-daugavpils-transfer","Daugavpils","Даугавпилс"],["/minsk-liepaja-transfer","Liepāja","Лиепая"],["/minsk-ventspils-transfer","Ventspils","Вентспилс"]]],
      ["Estonia", "Эстония", [capitals[3],["/minsk-tartu-transfer","Tartu","Тарту"],["/minsk-narva-transfer","Narva","Нарва"],["/minsk-parnu-transfer","Pärnu","Пярну"],["/minsk-kohtla-jarve-transfer","Kohtla-Järve","Кохтла-Ярве"]]],
      ["Further into Europe", "Другие страны Европы", [["/berlin-transfer","Berlin","Берлин"],["/germany-transfer","Germany","Германия"],["/prague-transfer","Prague","Прага"],["/france-transfer","France","Франция"],["/europe-transfer","European transfers","Трансферы по Европе"]]],
    ],
  },
];

export function Services() {
  const { t, lang } = useLang();
  const ru = lang === "ru";
  const i = ru ? 1 : 0;
  const href = (path: string) => ru ? getAlternateLangHref(path, "ru") : path;
  const [requested, setRequested] = useState<string[] | null>(null);
  const cities = capitals.map(city => city[ru ? 2 : 1]);
  return (
    <section id="services" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <h2 className="mb-7 text-3xl md:text-4xl font-bold">{t.services.heading}</h2>
        <div className="grid gap-4 sm:grid-cols-2 items-start">
          {journeys.map(({ title, description, regions }, index) => (
            <details key={title[0]} className="group rounded-2xl border border-border bg-card">
              <summary className="relative isolate flex aspect-[2/1] cursor-pointer items-end overflow-hidden rounded-2xl p-5 sm:p-7 text-white list-none [&::-webkit-details-marker]:hidden focus-visible:outline-primary">
                <img src={'/img/journeys/journey-'+index+'.webp'} alt="" width="768" height="512" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
                <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <h3 className="flex-1 text-xl sm:text-2xl font-semibold">{title[i]}</h3>
                <ChevronDown aria-hidden="true" className="ml-2 rounded-full border border-white/60 p-1 size-8 group-open:rotate-180" />
              </summary>
              <div className="p-5 sm:p-7">
                <p className="text-sm leading-relaxed text-muted-foreground mb-4">{description[i]}</p>
                {regions.map(([en, rus, choices]) => (
                  <details key={en} open={regions.length === 1 || undefined} className="border-t border-border">
                    <summary className="cursor-pointer py-3 font-semibold">{ru ? rus : en}</summary>
                    <ul className="grid gap-1 pb-3">{choices.map(([path, english, russian]) => (
                      <li key={path}><a className="flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm hover:bg-primary/10 hover:text-primary" href={href(path)}>{ru ? russian : english}<MoveUpRight aria-hidden="true" size={15}/></a></li>
                    ))}</ul>
                  </details>
                ))}
              </div>
            </details>
          ))}
        </div>
        <h3 className="mt-12 mb-5 text-2xl font-bold">{ru ? "Трансферы из Минска и обратно" : "Transfers to and from Minsk"}</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {capitals.map(([path, en, rus], index) => (
            <a key={path} href={href(path)} className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-card px-2 py-5 text-center hover:border-primary">
              <img loading="lazy" alt="" width="84" height="84" className="rounded-full" src={'/img/journeys/landmark-'+index+'.webp'}/>
              <span className="flex items-center justify-center gap-2 font-semibold text-sm sm:text-base"><span>{ru ? "Минск" : "Minsk"}</span><ArrowRightLeft aria-label={ru ? "в обе стороны" : "both ways"} size={16} className="text-primary"/>{ru ? rus : en}</span>
              <span className="flex items-center gap-1 text-xs text-primary">{ru ? "Маршрут и цены" : "Route and fares"}<MoveUpRight aria-hidden="true" size={13}/></span>
            </a>
          ))}
        </div>
        <details className="mt-5 border-b border-border pb-3">
          <summary className="cursor-pointer py-2 font-medium">{ru ? "Запросить поездку между столицами" : "Request a transfer between capitals"}</summary>
          <div className="flex flex-wrap gap-2 py-2">{cities.flatMap(from => cities.filter(to => to !== from).map(to => (
            <button type="button" key={from+to} onClick={() => setRequested([from,to])} className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-2 text-sm hover:border-primary">{from}<ArrowRight aria-hidden="true" size={14}/>{to}</button>
          )))}</div>
        </details>
        <a href={href("/en/terms")} className="inline-block mt-4 text-sm underline text-muted-foreground">{ru ? "Условия бронирования, оплаты и отмены" : "Booking, payment and cancellation terms"}</a>
        {requested && <BookingModal open onClose={() => setRequested(null)} prefilledFrom={requested[0]} prefilledTo={requested[1]} />}
      </div>
    </section>
  );
}
