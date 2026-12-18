import type { FareRate } from "@/hooks/use-fare-rate";
import { useEffect, useState } from "react";
import { fareKeys, fareClasses, roundedByn, routeFares } from "@/data/route-fares";

interface Props {
  lang: "ru" | "en";
  cityRoute: string;
  rate: FareRate;
  from: string;
  to: string;
  bookingDestination?: string;
}

export function RouteFareTable({ lang, cityRoute, from, to, rate, bookingDestination }: Props) {
  const [reverse, setReverse] = useState(false);
  useEffect(() => {
    if (!bookingDestination) return;
    const syncDirection = () => setReverse(window.location.hash === "#return");
    syncDirection();
    window.addEventListener("hashchange", syncDirection);
    return () => window.removeEventListener("hashchange", syncDirection);
  }, [bookingDestination]);
  const fares = routeFares[cityRoute];
  if (!fares) return null;
  const isRu = lang === "ru";
  const locale = isRu ? "ru-BY" : "en-GB";
  const same = fares.outbound.every((value, i) => value === fares.inbound[i]);
  const bookable = Boolean(bookingDestination && same);
  const directions = same ? [fares.outbound] : [fares.outbound, fares.inbound];
  const outwardLabel = `${from} → ${to}`;
  const returnLabel = `${to} → ${from}`;
  const labels = same ? [`${from} ↔ ${to}`] : [outwardLabel, returnLabel];
  if (bookable) labels[0] = reverse ? returnLabel : outwardLabel;
  return (
    <section className="mt-8 max-w-3xl">
      <h2 className="mb-3 text-xl font-semibold">{isRu ? "Стоимость поездки" : "Transfer fares"}</h2>
      {bookable && (
        <div id="return" role="group" aria-label={isRu ? "Направление" : "Direction"} className="mb-3 grid scroll-mt-24 grid-cols-2 gap-2">
          {[false, true].map(inbound => (
            <button key={String(inbound)} type="button" aria-pressed={reverse === inbound}
              onClick={() => setReverse(inbound)}
              className="min-h-11 rounded-xl border border-primary/40 p-2 text-sm font-semibold aria-pressed:bg-primary aria-pressed:text-primary-foreground">
              {inbound ? returnLabel : outwardLabel}
            </button>
          ))}
        </div>
      )}
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <table className="w-full table-fixed text-left text-sm">
          <caption className="px-3 py-3 text-left text-muted-foreground sm:px-5">
            {isRu ? "Начальные цены за автомобиль в одну сторону" : "Starting fares per vehicle, one way"}
          </caption>
          <thead className="border-y border-border bg-primary/10"><tr>
            <th scope="col" className="w-[30%] [overflow-wrap:anywhere] px-2 py-3 sm:px-5">{isRu ? "Класс" : "Vehicle class"}</th>
            {labels.map(label => <th key={label} scope="col" className="px-2 py-3 sm:px-4">{label}</th>)}
          </tr></thead>
          <tbody className="divide-y divide-border">{fareClasses[lang].map((label, i) => (
            <tr key={label}>
              <th scope="row" className="[overflow-wrap:anywhere] px-2 py-3 font-medium sm:px-5">{label}</th>
              {directions.map((direction, j) => (
                <td key={labels[j]} className="px-2 py-3 sm:px-4">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 leading-snug tabular-nums">
                    <strong className="text-primary">{isRu ? "От" : "Starting at"} <span className="whitespace-nowrap">{isRu ? `${direction[i]} €` : `€${direction[i]}`}</span></strong>{" "}
                    <span className="font-medium">({isRu ? "от" : "starting at"} <span className="whitespace-nowrap">{roundedByn(direction[i], rate.bynPerEur).toLocaleString(locale)} BYN</span>)</span>
                  </div>
                  {bookable && (
                    <button type="button"
                      aria-label={`${isRu ? "Выбрать" : "Select"} ${label}, ${labels[j]}`}
                      className="mt-1 min-h-11 rounded-lg border border-primary/50 px-3 text-sm font-semibold text-primary hover:bg-primary/10"
                      onClick={() => window.dispatchEvent(new CustomEvent("open-booking-modal", {
                        detail: {
                          prefilledFrom: reverse ? bookingDestination : from,
                          prefilledTo: reverse ? from : bookingDestination,
                          prefilledClass: fareKeys[i],
                        },
                      }))}>
                      {isRu ? "Выбрать" : "Select"}
                    </button>
                  )}
                </td>
              ))}
            </tr>
          ))}</tbody>
        </table>
      </div>
      {bookable && (
        <details className="mt-4 rounded-xl border border-border p-4 text-sm">
          <summary className="cursor-pointer font-semibold">{isRu ? "Сколько багажа поместится?" : "How many bags will fit?"}</summary>
          <p className="mt-3 leading-relaxed">
            <a className="text-primary underline" href={isRu ? "/трансфер-мерседес-е-класс" : "/mercedes-e-class-transfer"}>Mercedes-Benz E-Class</a>
            {isRu ? " — до 3 пассажиров и 3 чемоданов. " : " seats up to 3 with up to 3 suitcases. "}
            <a className="text-primary underline" href={isRu ? "/трансфер-киа-карнавал" : "/kia-carnival-transfer"}>Kia Carnival</a>
            {isRu ? " — до 5 пассажиров и 5 чемоданов. Укажите размеры крупного багажа и время ночной подачи, чтобы водитель подтвердил модель и цену."
              : " seats up to 5 with up to 5 suitcases. Include large bag dimensions and any overnight pickup time so your driver can confirm the vehicle and fare."}
          </p>
        </details>
      )}
      <p className="mt-3 text-sm text-muted-foreground">{isRu
        ? "Оплата только в белорусских рублях (BYN). По вашей заявке водитель подтвердит окончательную стоимость в BYN до выезда. Суммы в евро приведены для справки. Цена зависит от даты и времени, адресов, класса автомобиля, числа пассажиров, багажа и дополнительных остановок."
        : "Payment is accepted only in Belarusian rubles (BYN). When you request a quote, your driver will confirm the final fare in BYN before departure. Euro amounts are for reference. The fare depends on the date and time, addresses, vehicle class, passengers, luggage and extra stops."}</p>
    </section>
  );
}
