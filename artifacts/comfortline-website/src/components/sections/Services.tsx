import { useState } from "react";
import { ArrowRight, ArrowRightLeft, PlaneTakeoff } from "lucide-react";
import { useLang } from "@/context/language-context";
import { getAlternateLangHref } from "@/lib/lang-urls";
import { BookingModal } from "./BookingModal";

import { capitals, journeys } from "@/data/journey-options";
import guides from "@/data/journey-guides.json";

export function Services() {
  const { t, lang } = useLang();
  const ru = lang === "ru";
  const i = ru ? 1 : 0;
  const href = (path: string) => ru ? getAlternateLangHref(path, "ru") : path;
  const [requested, setRequested] = useState<string[] | null>(null);
  const cities = capitals.map(city => city[ru ? 2 : 1]);
  return (
    <section id="services" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl 2xl:max-w-6xl">
          <h2 className="mb-7 text-3xl md:text-4xl font-bold">{t.services.heading}</h2>
          <div className="grid gap-4 sm:grid-cols-2 items-start">
            {journeys.map(({ title, description }, index) => (
              <a key={title[0]} href={ru ? guides[index].pathRu : guides[index].pathEn}
                className="group relative isolate flex aspect-[2/1] items-end overflow-hidden rounded-2xl p-5 sm:p-7 text-white focus-visible:outline-primary">
                <img src={'/img/journeys/journey-'+index+'.webp'} alt="" width="768" height="512" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
                <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/95 via-black/35 to-transparent" />
                <div className="flex-1"><h3 className="text-xl sm:text-2xl font-semibold">{title[i]}</h3><p className="mt-1 max-w-md text-sm">{description[i]}</p></div>
              </a>
            ))}
          </div>
          <h3 className="mt-12 mb-5 text-2xl font-bold">{ru ? "Трансферы из Минска и обратно" : "Transfers to and from Minsk"}</h3>
          <div className="mb-3 grid gap-3 sm:grid-cols-2">
            {([
              ["/minsk-vilnius-airport", ru ? "аэропорт Вильнюса (VNO)" : "Vilnius Airport (VNO)"],
              ["/minsk-warsaw-airport", ru ? "аэропорт Шопена в Варшаве (WAW)" : "Warsaw Chopin Airport (WAW)"],
            ] as const).map(([path, airport]) => (
              <a key={path} href={href(path)} className="flex items-center gap-4 rounded-2xl border border-primary/30 bg-primary/5 p-4 transition-colors hover:border-primary sm:p-5">
                <PlaneTakeoff aria-hidden="true" className="shrink-0 text-primary" />
                <span>
                  <span className="block font-semibold">{ru ? "Минск — " : "Minsk to "}{airport}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{ru ? "Трансфер к рейсу и встреча по прилёте" : "Private transfer to departures or pickup on arrival"}</span>
                </span>
              </a>
            ))}
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {capitals.map(([path, en, rus], index) => (
              <a key={path} href={href(path)} className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-card px-2 py-5 text-center hover:border-primary">
                <img loading="lazy" alt="" width="84" height="84" className="rounded-full" src={'/img/journeys/landmark-'+index+'.webp'}/>
                <span className="flex items-center justify-center gap-2 font-semibold text-sm sm:text-base"><span>{ru ? "Минск" : "Minsk"}</span><ArrowRightLeft aria-label={ru ? "в обе стороны" : "both ways"} size={16} className="text-primary"/>{ru ? rus : en}</span>
                <span className="flex items-center gap-1 text-xs text-primary">{ru ? "Маршрут и цены" : "Route and fares"}</span>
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
      </div>
    </section>
  );
}
