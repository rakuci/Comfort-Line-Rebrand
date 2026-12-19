import { CityAirportLinks } from "@/components/CityAirportLinks";
import { RouteFareTable } from "@/components/RouteFareTable";
import { useFareRate } from "@/hooks/use-fare-rate";
import { roundedByn, routeFares } from "@/data/route-fares";
import { useState } from "react";
import { motion } from "framer-motion";
import { Plane, Clock, MapPin, Car, ArrowRight, Info, CheckCircle2, PhoneCall, ShieldCheck, HelpCircle, ChevronDown, Wallet } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLang } from "@/context/language-context";
import { GlobalBookingModal } from "@/components/sections/GlobalBookingModal";
import { Seo } from "@/seo/Seo";
import { taxiServiceJsonLd, faqJsonLd } from "@/seo/jsonld";
import { SITE_URL } from "@/seo/seo-config";
import { getHomeSectionHref } from "@/lib/lang-urls";

const fareRoute = "/minsk-vilnius-transfer";

const economyEur = routeFares[fareRoute]!.outbound[0];

const content = {
  ru: {
    badge: "Подача в Минске 24/7",
    title: "Трансфер Минск — аэропорт Вильнюса (VNO)",
    subtitle: "Закажите индивидуальное такси от дома или отеля в Минске до терминала вылета. Укажите номер рейса и время вылета по Вильнюсу, чтобы согласовать подачу с запасом на границу.",
    comparisonTitle: "Способы добраться: автобус, маршрутка, трансфер",
    comparisonIntro: "Сравнение трёх основных способов уехать из Минска в аэропорт Вильнюса (VNO):",
    comparison: {
      headers: ["Транспорт", "Цена", "Время", "Кому подойдёт"],
      rows: [
        ["Рейсовый автобус", "За место по тарифу перевозчика", "По расписанию, возможны задержки на границе", "Если удобно выехать с автовокзала и рейс делает остановку в VNO"],
        ["Сборный трансфер", "За пассажира", "Зависит от числа остановок и очереди на границе", "Если вы едете один и готовы подстроиться под общий выезд"],
        ["Индивидуальный трансфер ComfortLine", `От ${economyEur} € за автомобиль`, "Подача по договорённости, время на границе меняется", "Для семей с багажом и пассажиров ранних рейсов"],
      ],
    },
    howTitle: "Как проходит трансфер",
    steps: [
      { icon: MapPin, title: "Подача от двери", desc: "Водитель приедет к вашему адресу в Минске точно в назначенное время." },
      { icon: ShieldCheck, title: "Пересечение границы", desc: "Беларусь–Литва. Водитель поможет на КПП, знает актуальные маршруты и очереди." },
      { icon: Plane, title: "У терминала вылета", desc: "Водитель высадит вас в разрешённой зоне у аэропорта и поможет с чемоданами." },
    ],
    airportTitle: "Аэропорт Вильнюса (VNO)",
    airportInfo: [
      { label: "Полное название", value: "Международный аэропорт Вильнюс" },
      { label: "IATA код", value: "VNO" },
      { label: "Куда ехать", value: "Терминал вылета (Departures)" },
      { label: "Время рейса", value: "Местное время Вильнюса" },
    ],
    photosTitle: "Аэропорт в фото",
    photos: [
      { src: "/vilnius-airport-exterior.jpg", caption: "Терминал аэропорта Вильнюса (VNO)" },
      { src: "/vilnius-airport-interior.jpg", caption: "Зал вылета аэропорта Вильнюса" },
    ],
    tipsTitle: "Когда выехать из Минска к рейсу из Вильнюса?",
    tips: [
      "Начните со времени вылета в билете. Уточните у авиакомпании, когда приехать в аэропорт и когда заканчивается приём багажа.",
      "Например, если рейс в 07:00 и авиакомпания просит приехать за два часа, к 05:00 по Вильнюсу нужно уже быть в терминале. Время на дорогу и пограничный контроль добавьте отдельно.",
      "Сверьте часы Минска и Вильнюса на дату поездки. Для утреннего рейса подача машины может понадобиться накануне. В заявке выберите дату выезда из Минска.",
      "Если пропустить рейс особенно критично, рассмотрите выезд за день и ночёвку рядом с VNO. Время ожидания на границе заранее неизвестно.",
    ],
    whyTitle: "Почему ComfortLine",
    whyItems: [
      "Фиксированная цена без счётчика и скрытых доплат",
      "Опытный водитель с навыком пограничного перехода",
      "Детские кресла по запросу",
      "Встреча с табличкой при обратном трансфере",
      "Помощь с багажом",
      "Работаем 24/7, включая праздники",
    ],
    faqTitle: "Частые вопросы — Минск → Аэропорт Вильнюса",
    faq: [
      { q: "Цена указана за место или за машину?", a: "За автомобиль в одну сторону. Чтобы сравнить с автобусом, сложите стоимость билетов для всей семьи, провоза багажа и поездки до автовокзала." },
      { q: "Сколько времени занимает поездка до VNO?", a: "К времени в дороге нужно прибавить ожидание и проверки на обеих сторонах границы. Перед выездом уточните обстановку у водителя. Даже при небольшой очереди время прибытия может измениться." },
      { q: "Как заказать такси из Минска в аэропорт Вильнюса ночью?", a: "Выберите дату подачи и укажите адрес в Минске. В комментарии напишите номер рейса, дату и местное время вылета. Подачу можно согласовать круглосуточно." },
      { q: "Поместятся ли детское кресло и большие чемоданы?", a: "Укажите возраст ребёнка, количество чемоданов и размеры коляски в сложенном виде. Так мы подберём машину и согласуем детское кресло заранее." },
      { q: "Можно ли заказать обратный трансфер в Минск?", a: "Да. Добавьте в комментарий дату и номер обратного рейса, чтобы согласовать встречу в зале прилёта и стоимость второй поездки." },
    ],
    ctaTitle: "Забронировать трансфер",
    ctaDesc: "Оставьте заявку — менеджер свяжется с вами в ближайшее время и назовёт точную стоимость.",
    ctaBtn: "Оставить заявку",
    backBtn: "← Все услуги",
  },
  en: {
    badge: "24/7 pickup in Minsk",
    title: "Minsk to Vilnius Airport (VNO) private transfer",
    subtitle: "Book a private taxi from your home or hotel in Minsk to the departures terminal. Include your flight number and local departure time in Vilnius so we can plan pickup with extra time for the border.",
    comparisonTitle: "How to get there: coach, minibus, private transfer",
    comparisonIntro: "Comparison of the three main ways to travel from Minsk to Vilnius Airport (VNO):",
    comparison: {
      headers: ["Transport", "Price", "Travel time", "Best for"],
      rows: [
        ["Scheduled coach", "Operator’s fare per seat", "Scheduled arrival, subject to border delays", "Travellers near the bus station with a coach that stops at VNO"],
        ["Shared shuttle", "Per passenger", "Depends on other pickups and border queues", "Solo travellers with a flexible schedule"],
        ["ComfortLine private transfer", `Starting at €${economyEur} per vehicle`, "Agreed pickup time, variable border wait", "Families with luggage and passengers on early flights"],
      ],
    },
    howTitle: "How the transfer works",
    steps: [
      { icon: MapPin, title: "Door pickup", desc: "Your driver arrives at your Minsk address exactly on time." },
      { icon: ShieldCheck, title: "Border crossing", desc: "Belarus–Lithuania. Your driver knows the border routines and monitors queue conditions." },
      { icon: Plane, title: "At departures", desc: "Your driver will stop at the designated airport drop-off area and help unload your bags." },
    ],
    airportTitle: "Vilnius Airport (VNO)",
    airportInfo: [
      { label: "Full name", value: "Vilnius International Airport" },
      { label: "IATA code", value: "VNO" },
      { label: "Drop-off", value: "Departures terminal" },
      { label: "Flight times", value: "Vilnius local time" },
    ],
    photosTitle: "Airport Gallery",
    photos: [
      { src: "/vilnius-airport-exterior.jpg", caption: "Vilnius Airport terminal (VNO)" },
      { src: "/vilnius-airport-interior.jpg", caption: "Vilnius Airport departures hall" },
    ],
    tipsTitle: "When should you leave Minsk for a flight from Vilnius?",
    tips: [
      "Start with the departure time on your ticket. Check your airline’s recommended arrival time and bag-drop deadline.",
      "For example, if your flight leaves at 07:00 and your airline asks you to arrive two hours early, aim to be inside the terminal by 05:00 Vilnius time. Allow separate time for driving and border checks.",
      "Compare Minsk and Vilnius local times for your travel date. An early flight may require pickup the previous evening. Select the date you leave Minsk on the booking form.",
      "If you have a tight connection or an inflexible ticket, consider travelling a day early and staying near VNO. Border delays are unpredictable.",
    ],
    whyTitle: "Why ComfortLine",
    whyItems: [
      "Fixed price — no meter, no hidden extras",
      "Driver experienced in border crossings",
      "Child seats available on request",
      "Name-board meet & greet for return transfers",
      "Luggage assistance included",
      "Available 24/7 including holidays",
    ],
    faqTitle: "Frequently asked — Minsk to Vilnius Airport",
    faq: [
      { q: "Is the fare per person or per car?", a: "The fare covers a one-way trip for the vehicle. To compare it with a coach, add up tickets for your whole group, baggage fees and the ride to the bus station." },
      { q: "How long does the drive from Minsk to VNO take?", a: "Allow for queues and checks on both sides of the border in addition to driving time. Ask your driver for an updated estimate before pickup. Even a short queue can change quickly." },
      { q: "Can I book an overnight taxi to Vilnius Airport?", a: "Yes. Choose the Minsk pickup date and enter your address. Add your flight number, flight date and local departure time in the comments. Pickup is available around the clock." },
      { q: "Will a child seat and large suitcases fit?", a: "Tell us your child’s age, the number of suitcases and the size of your folded stroller. We can then arrange a child seat and a suitable vehicle." },
      { q: "Can I arrange a return transfer to Minsk?", a: "Yes. Include your return flight number and arrival date in the comments to arrange a meeting in arrivals and a quote for the second ride." },
    ],
    ctaTitle: "Book your transfer",
    ctaDesc: "Submit a request and our manager will contact you shortly with an exact price.",
    ctaBtn: "Request a booking",
    backBtn: "← All services",
  },
};

export default function MinskVilniusAirportPage() {
  const { lang } = useLang();
  const rate = useFareRate();
  const startingByn = roundedByn(economyEur, rate.bynPerEur);
  const c = content[lang];
  const isRu = lang === "ru";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Seo
        titleRu="Трансфер Минск — аэропорт Вильнюса (VNO) | Цена такси"
        titleEn="Minsk to Vilnius Airport (VNO) | Private Taxi Transfer"
        descRu="Такси из Минска в аэропорт Вильнюса (VNO) от 249 € за машину. Подача 24/7, встреча по прилёте и расчёт времени выезда к рейсу. Оплата только в BYN."
        descEn="Private taxi from Minsk to Vilnius Airport (VNO) starting at €249 per car. Arrange 24/7 pickup in Minsk or a return transfer from arrivals. Pay in BYN only."
        pathRu="/трансфер-минск-вильнюс-аэропорт"
        pathEn="/minsk-vilnius-airport"
        keywordsRu="трансфер минск вильнюс, трансфер минск аэропорт вильнюса, такси минск вильнюс аэропорт, vno трансфер, минск vilnius трансфер, заказ авто в аэропорт вильнюса"
        keywordsEn="minsk vilnius airport transfer, minsk to vno taxi, private transfer minsk vilnius, vilnius international airport ride, belarus lithuania border transfer"
        breadcrumbsRu={[
          { name: "Главная", path: "/" },
          { name: "Трансфер Минск — Аэропорт Вильнюса (VNO)", path: "/трансфер-минск-вильнюс-аэропорт" },
        ]}
        breadcrumbsEn={[
          { name: "Home", path: "/" },
          { name: "Minsk — Vilnius Airport (VNO)", path: "/minsk-vilnius-airport" },
        ]}
        jsonLd={[
          taxiServiceJsonLd({
            lang,
            name: isRu ? "Трансфер Минск — Аэропорт Вильнюса (VNO)" : "Minsk to Vilnius Airport (VNO) Transfer",
            description: c.subtitle,
            url: SITE_URL + (isRu ? "/трансфер-минск-вильнюс-аэропорт" : "/minsk-vilnius-airport"),
            priceFrom: startingByn,
            priceCurrency: "BYN",
            fromName: isRu ? "Минск" : "Minsk",
            toName: isRu ? "Аэропорт Вильнюса (VNO)" : "Vilnius International Airport (VNO)",

          }),
          faqJsonLd(c.faq.map((f) => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <Navbar />

      {/* Hero */}
      <div className="pt-28 pb-14 border-b border-border/40 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 max-w-4xl relative">
          <a href={getHomeSectionHref(lang, "services")} className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors mb-6">
            {c.backBtn}
          </a>
          <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-primary mb-4">
            {c.badge}
          </p>
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
            {c.title}
          </h1>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mb-6">
            {c.subtitle}
          </p>
          <CityAirportLinks lang={lang} pathEn="/minsk-vilnius-airport" />
          <div className="mb-6 rounded-2xl border border-primary/30 bg-card p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="mb-1 text-sm text-muted-foreground">{isRu ? "За машину в одну сторону" : "One way, per vehicle"}</p>
                <p className="text-xl font-bold text-primary tabular-nums sm:text-2xl">
                  <span className="whitespace-nowrap">{isRu ? `От ${economyEur} €` : `Starting at €${economyEur}`}</span>
                  {" · "}
                  <span className="whitespace-nowrap">{isRu ? "от" : "starting at"} {startingByn.toLocaleString(isRu ? "ru-BY" : "en-GB")} BYN</span>
                </p>
              </div>
              <button
                onClick={() => window.dispatchEvent(new CustomEvent("open-booking-modal", {
                  detail: {
                    prefilledFrom: isRu ? "Минск" : "Minsk",
                    prefilledTo: isRu ? "Аэропорт Вильнюса (VNO)" : "Vilnius Airport (VNO)",
                  }
                }))}
                className="inline-flex items-center gap-2 justify-center px-4 py-3.5 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-primary/20 cursor-pointer"
              >
                {isRu ? "Уточнить цену и время выезда" : "Request fare and pickup time"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{isRu
              ? "Оплата только в BYN. Евро указаны для справки. Цена зависит от даты, адреса и класса машины. По вашей заявке водитель подтвердит итоговую сумму до выезда."
              : "Payment in BYN only. Euros are shown for reference. The fare depends on your date, address and vehicle. On request, your driver will confirm the final price before departure."}</p>
          </div>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-booking-modal", {
              detail: {
                prefilledFrom: isRu ? "Аэропорт Вильнюса (VNO)" : "Vilnius Airport (VNO)",
                prefilledTo: isRu ? "Минск" : "Minsk",
              },
            }))}
            className="mb-4 min-h-11 text-left text-sm font-semibold text-primary underline underline-offset-4"
          >
            {isRu ? "Заказать обратный трансфер из аэропорта Вильнюса в Минск" : "Book a return transfer from Vilnius Airport to Minsk"}
          </button>
          <RouteFareTable rate={rate} lang={lang} cityRoute={fareRoute} from={isRu ? "Минск" : "Minsk"} to="VNO" bookingDestination={isRu ? "Аэропорт Вильнюса (VNO)" : "Vilnius Airport (VNO)"} />
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-4xl py-14 space-y-16">

        {/* Price/transport comparison — AI-overview style */}
        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-2xl font-bold text-foreground mb-3 flex items-center gap-3">
            <Wallet className="h-5 w-5 text-primary" />
            {c.comparisonTitle}
          </h2>
          <p className="text-muted-foreground text-sm mb-6 max-w-2xl">{c.comparisonIntro}</p>
          <div className="overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-primary/5">
                  {c.comparison.headers.map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 text-left font-semibold text-foreground whitespace-nowrap text-xs uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.comparison.rows.map((row, i) => (
                  <tr key={i} className={`${i < c.comparison.rows.length - 1 ? "border-b border-border/50" : ""} ${i === c.comparison.rows.length - 1 ? "bg-primary/[0.04]" : ""}`}>
                    {row.map((cell, j) => (
                      <td key={j} className={`px-4 py-3 align-top ${j === 0 ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
                        {cell}{i === 2 && j === 1 && (
                          <span className="block mt-1 font-medium tabular-nums">{isRu ? "От" : "Starting at"} <span className="whitespace-nowrap">{startingByn.toLocaleString(isRu ? "ru-BY" : "en-GB")} BYN</span></span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            {isRu ? "Стоимость билета на выбранную дату уточняйте у перевозчика: " : "Check ticket prices for your travel date with "}
            <a className="underline" href="https://ecolines.by/by/ru/predlozhenie/mezhdunarodnie/avtobus-minsk-aeroport-vilnyus">ECOLINES</a>
            {isRu ? " или " : " or "}
            <a className="underline" href="https://expressbus.by/transfer-vilnus.html">ExpressBus</a>.
            {isRu ? " Оплата трансфера ComfortLine только в BYN. По вашей заявке водитель подтвердит итоговую стоимость до выезда." : " ComfortLine accepts payment only in BYN. When you request a quote, the driver confirms the final fare before departure."}
          </p>
        </motion.section>

        {/* How it works */}
        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-2xl font-bold text-foreground mb-8">{c.howTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {c.steps.map((step, i) => {
              const StepIcon = step.icon;
              return (
                <div key={i} className="bg-card border border-border rounded-2xl p-6 relative">
                  <div className="absolute top-4 right-4 w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold">
                    {i + 1}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5">
                    <StepIcon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                  {i < c.steps.length - 1 && (
                    <ArrowRight className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary/40 z-10" />
                  )}
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* Airport Info */}
        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-2xl font-bold text-foreground mb-8 flex items-center gap-3">
            <Info className="h-5 w-5 text-primary" />
            {c.airportTitle}
          </h2>
          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            {c.airportInfo.map((row, i) => (
              <div key={i} className={`flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 px-6 py-4 ${i < c.airportInfo.length - 1 ? "border-b border-border/50" : ""}`}>
                <span className="text-muted-foreground text-sm min-w-[180px] shrink-0">{row.label}</span>
                <span className="text-foreground text-sm font-medium">{row.value}</span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Airport Photos */}
        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
            <MapPin className="h-5 w-5 text-primary" />
            {c.photosTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {c.photos.map((photo, i) => (
              <div key={i} className="relative rounded-2xl overflow-hidden aspect-video bg-card border border-border">
                <img src={photo.src} alt={photo.caption} className="w-full h-full object-cover" loading="lazy" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-4 py-3">
                  <p className="text-white text-sm font-medium">{photo.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Tips */}
        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
            <Clock className="h-5 w-5 text-primary" />
            {c.tipsTitle}
          </h2>
          <ul className="space-y-3">
            {c.tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
          <a className="mt-5 block text-sm text-primary underline underline-offset-4"
            href={isRu ? "/блог/как-добраться-до-аэропорта-вильнюса" : "/blog/how-to-get-to-vilnius-airport-from-minsk"}>
            {isRu ? "Сравнить расходы на автобус и такси для одного, двух и трёх пассажиров" : "Compare coach and private taxi costs for one, two or three travellers"}
          </a>
          <a className="mt-5 inline-block text-sm text-primary underline underline-offset-4" href="https://vilnius-airport.lt/en/before-flight/check-in-and-baggage/check-in-at-the-airport/">
            {isRu ? "Регистрация на рейс на сайте аэропорта Вильнюса (англ.)" : "Check-in guidance from Vilnius Airport"}
          </a>
        </motion.section>

        {/* Related routes — internal SEO links */}
        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
            <Plane className="h-5 w-5 text-primary" />
            {isRu ? "Похожие направления" : "Related transfers"}
          </h2>
          <p className="text-muted-foreground text-sm mb-6 max-w-2xl">
            {isRu
              ? "Если из Вильнюса нет нужного рейса — рассмотрите альтернативные аэропорты с прямым трансфером из Минска:"
              : "If Vilnius doesn't have your flight, consider these alternative airports with direct transfer from Minsk:"}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a
              href={isRu ? "/трансфер-минск-варшава-шопен" : "/minsk-warsaw-airport"}
              className="block bg-card border border-border rounded-2xl p-5 hover:border-primary/50 hover:bg-primary/5 transition-colors group"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <p className="font-bold text-foreground group-hover:text-primary transition-colors">
                  {isRu ? "Трансфер Минск — Аэропорт Варшавы Шопен (WAW)" : "Minsk — Warsaw Chopin Airport (WAW)"}
                </p>
                <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-muted-foreground text-xs leading-relaxed">
                {isRu
                  ? "~550 км, 6–10 ч. Главный международный аэропорт Польши. LOT, Lufthansa, Turkish Airlines."
                  : "~550 km, 6–10 hrs. Poland's main international airport. LOT, Lufthansa, Turkish Airlines."}
              </p>
            </a>
            <a
              href={isRu ? "/трансфер-минск-варшава-модлин" : "/minsk-warsaw-modlin-airport"}
              className="block bg-card border border-border rounded-2xl p-5 hover:border-primary/50 hover:bg-primary/5 transition-colors group"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <p className="font-bold text-foreground group-hover:text-primary transition-colors">
                  {isRu ? "Трансфер Минск — Аэропорт Варшавы Модлин (WMI)" : "Minsk — Warsaw Modlin Airport (WMI)"}
                </p>
                <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-muted-foreground text-xs leading-relaxed">
                {isRu
                  ? "~600 км, 7–10 ч. Бюджетный хаб Ryanair и Wizz Air, в 35 км от центра Варшавы."
                  : "~600 km, 7–10 hrs. Ryanair and Wizz Air budget hub, 35 km from central Warsaw."}
              </p>
            </a>
          </div>
        </motion.section>

        {/* Why ComfortLine */}
        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
            <Car className="h-5 w-5 text-primary" />
            {c.whyTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {c.whyItems.map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-card border border-border rounded-xl px-5 py-4">
                <span className="text-primary mt-0.5 shrink-0">▸</span>
                <span className="text-sm text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* FAQ */}
        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
            <HelpCircle className="h-5 w-5 text-primary" />
            {c.faqTitle}
          </h2>
          <div className="space-y-3">
            {c.faq.map((entry, i) => (
              <VilniusFaqItem key={i} q={entry.q} a={entry.a} />
            ))}
          </div>
        </motion.section>


        {/* CTA */}
        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="rounded-2xl border border-primary/30 bg-primary/5 p-8 md:p-10 text-center">
            <PhoneCall className="h-8 w-8 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-3">{c.ctaTitle}</h2>
            <p className="text-muted-foreground text-sm mb-6 max-w-md mx-auto">{c.ctaDesc}</p>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent("open-booking-modal", {
                detail: {
                  prefilledFrom: lang === "ru" ? "Минск" : "Minsk",
                  prefilledTo: lang === "ru" ? "Аэропорт Вильнюса (VNO)" : "Vilnius Airport (VNO)",
                }
              }))}
              className="inline-block px-10 py-3.5 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-primary/20 cursor-pointer"
            >
              {c.ctaBtn}
            </button>
          </div>
        </motion.section>

      </div>

      <GlobalBookingModal />
      <Footer />
    </div>
  );
}

let vilniusFaqUid = 0;
function VilniusFaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const [id] = useState(() => `vno-faq-${++vilniusFaqUid}`);
  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-primary/5 transition-colors"
        aria-expanded={open}
        aria-controls={id}
      >
        <span className="text-sm font-semibold text-foreground">{q}</span>
        <ChevronDown className={`h-4 w-4 text-primary shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div id={id} role="region" className="px-5 pb-4 -mt-1 text-sm text-muted-foreground leading-relaxed">{a}</div>
      )}
    </div>
  );
}
