import { CityAirportLinks } from "@/components/CityAirportLinks";
import { RouteFareTable } from "@/components/RouteFareTable";
import { useFareRate } from "@/hooks/use-fare-rate";
import { roundedByn, routeFares } from "@/data/route-fares";
import { motion } from "framer-motion";
import { Plane, Clock, MapPin, Car, ArrowRight, Info, CheckCircle2, PhoneCall, ShieldCheck, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { BorderOfficialSources } from "@/components/layout/DisclaimerBanner";
import { Footer } from "@/components/layout/Footer";
import { useLang } from "@/context/language-context";
import { GlobalBookingModal } from "@/components/sections/GlobalBookingModal";
import { Seo } from "@/seo/Seo";
import { taxiServiceJsonLd, faqJsonLd } from "@/seo/jsonld";
import { SITE_URL } from "@/seo/seo-config";
import { getHomeSectionHref } from "@/lib/lang-urls";

const fareRoute = "/warsaw-transfer";

const content = {
  ru: {
    badge: "Индивидуальный трансфер-такси",
    title: "Трансфер Минск — аэропорт Шопена в Варшаве (WAW)",
    subtitle: "Для поездки из Минска укажите адрес, номер рейса и время вылета по Варшаве. Если прилетаете в WAW, выберите обратный маршрут и сообщите время прилёта.",
    stats: [
      { label: "Расстояние", value: "~550 км" },
      { label: "Граница", value: "Время меняется" },
      { label: "Класс авто", value: "Комфорт / Бизнес" },
      { label: "Подача машины", value: "До двери" },
    ],
    howTitle: "Как работает индивидуальный трансфер Минск–Варшава",
    steps: [
      { icon: MapPin, title: "Подача от двери", desc: "Водитель приедет к вашему адресу в Минске точно в назначенное время." },
      { icon: ShieldCheck, title: "Граница Беларусь–Польша", desc: "Водитель знает все КПП, отслеживает очереди и выбирает оптимальный пропускной пункт." },
      { icon: Plane, title: "Прибытие в аэропорт", desc: "Водитель высадит вас у зоны вылета WAW. Стойку регистрации проверьте по номеру рейса на табло." },
    ],
    airportTitle: "Аэропорт Варшавы Шопен (WAW)",
    airportInfo: [
      { label: "Полное название", value: "Аэропорт Варшавы им. Фредерика Шопена" },
      { label: "IATA код", value: "WAW" },
      { label: "Адрес", value: "Żwirki i Wigury 1, 00-906 Варшава, Польша" },
      { label: "Высадка", value: "Зона вылета WAW" },
      { label: "Основные авиакомпании", value: "LOT, Ryanair, Wizz Air, Lufthansa, British Airways, Emirates" },
      { label: "При встрече", value: "Сообщите номер рейса" },
    ],
    altTitle: "Также обслуживаем",
    photosTitle: "Аэропорт в фото",
    photos: [
      { src: "/img/warsaw/chopin-terminal.png", caption: "Терминал аэропорта Шопен (WAW)" },
      { src: "/img/warsaw/chopin-international.png", caption: "Аэропорт имени Шопена" },
    ],
    tipsTitle: "Важно знать перед поездкой",
    tips: [
      "Уточните у авиакомпании время окончания регистрации и приёма багажа. От него отсчитайте время на дорогу, остановки и границу.",
      "Для утреннего рейса сравните два варианта — ночной выезд из Минска или приезд в Варшаву накануне.",
      "Уточняйте: рейс из Варшавы-Шопен (WAW) или Варшавы-Модлин (WMI) — это разные аэропорты.",
      "Если поездка начинается до полуночи, в заявке выберите дату подачи машины в Минске. Дату рейса укажите отдельно.",

    ],
    whyTitle: "Почему ComfortLine — индивидуальный трансфер, а не автобус",
    whyItems: [
      "Стоимость за машину с подтверждением до выезда",
      "Опытный водитель, знающий все погранпереходы",
      "Детские кресла по запросу",
      "Встреча с табличкой при обратном трансфере",
      "Помощь с багажом",
      "Работаем 24/7, включая праздники",
    ],
    faqTitle: "Частые вопросы о трансфере Минск–Варшава",
    faqs: [
      {
        question: "Сколько стоит индивидуальный трансфер-такси из Минска до аэропорта Варшавы Шопен?",
        answer: "От 399 € за машину в одну сторону. Сумма в евро приведена для справки. Оплата только в BYN. Цена зависит от даты, адреса и класса машины. По запросу водитель подтвердит итоговую сумму до выезда.",
      },
      {
        question: "Сколько времени занимает такси из Минска до аэропорта Варшавы?",
        answer: "Расстояние составляет около 550 км. К времени в пути добавьте остановки и ожидание на границе. Перед выездом уточните очередь у водителя. Если опоздание на рейс критично, рассмотрите ночёвку в Варшаве.",
      },
      {
        question: "Как заказать индивидуальный трансфер-такси Минск–Варшава?",
        answer: "Оставьте заявку на сайте, напишите в WhatsApp или позвоните по номеру +375 (44) 762-06-49. Менеджер уточнит адрес подачи, дату и время вылета, класс авто, а затем подтвердит бронирование. Предоплата не требуется.",
      },
      {
        question: "Включена ли помощь на границе Беларусь–Польша в стоимость трансфера?",
        answer: "Водитель учитывает очереди при выборе доступного перехода. Время проверки зависит от пограничных служб.",
      },
      {
        question: "Чем отличается аэропорт Шопен (WAW) от аэропорта Модлин (WMI)?",
        answer: "WAW — аэропорт имени Шопена, WMI — Модлин. Проверьте код в билете на каждый рейс. Обратный вылет может быть из другого аэропорта.",
      },
      {
        question: "Можно ли взять детское кресло или перевезти крупный багаж?",
        answer: "Да, детские кресла доступны по запросу — уточните при бронировании. Для крупного багажа (лыжи, самокаты, коляски) рекомендуем минивэн Kia Carnival или Mercedes V-Class: 7–8 мест и большой багажник.",
      },
    ],
    ctaTitle: "Забронировать трансфер",
    ctaDesc: "Оставьте заявку — менеджер свяжется с вами в ближайшее время и назовёт точную стоимость.",
    ctaBtn: "Оставить заявку",
    backBtn: "← Все услуги",
  },
  en: {
    badge: "Private Transfer",
    title: "Minsk to Warsaw Chopin Airport (WAW) private transfer",
    subtitle: "For a taxi from Minsk, send your pickup address, flight number and departure time in Warsaw local time. Flying into WAW? Select the return direction and include your arrival time.",
    stats: [
      { label: "Distance", value: "~550 km" },
      { label: "Border wait", value: "Varies" },
      { label: "Vehicle class", value: "Comfort / Business" },
      { label: "Pickup", value: "Door-to-door" },
    ],
    howTitle: "How your private transfer from Minsk to Warsaw works",
    steps: [
      { icon: MapPin, title: "Door pickup", desc: "Your driver arrives at your Minsk address exactly on time." },
      { icon: ShieldCheck, title: "Belarus–Poland border", desc: "Your driver checks current queues when choosing a crossing." },
      { icon: Plane, title: "Airport arrival", desc: "Your driver drops you at WAW departures. Find your check-in desk by flight number on the board." },
    ],
    airportTitle: "Warsaw Chopin Airport (WAW)",
    airportInfo: [
      { label: "Full name", value: "Warsaw Frederic Chopin Airport" },
      { label: "IATA code", value: "WAW" },
      { label: "Address", value: "Żwirki i Wigury 1, 00-906 Warsaw, Poland" },
      { label: "Drop-off", value: "WAW departures" },
      { label: "Main airlines", value: "LOT, Ryanair, Wizz Air, Lufthansa, British Airways, Emirates" },
      { label: "For pickups", value: "Send flight number" },
    ],
    altTitle: "We also serve",
    photosTitle: "Airport Gallery",
    photos: [
      { src: "/img/warsaw/chopin-terminal.png", caption: "Warsaw Chopin Airport terminal (WAW)" },
      { src: "/img/warsaw/chopin-international.png", caption: "Chopin Airport" },
    ],
    tipsTitle: "What to know before your trip",
    tips: [
      "Work back from your airline’s check-in and bag drop deadlines. Allow separately for driving, breaks and the border queue.",
      "For a morning flight, compare an overnight drive with arriving in Warsaw the day before.",
      "Check carefully: is your flight from Warsaw Chopin (WAW) or Warsaw Modlin (WMI)? They are different airports.",
      "If pickup is before midnight, select the date you leave Minsk and add the flight date separately.",

    ],
    whyTitle: "Why choose a private transfer instead of a coach",
    whyItems: [
      "A fare per vehicle confirmed before departure",
      "Driver experienced in all Belarus–Poland border crossings",
      "Child seats available on request",
      "Name-board meet & greet for return transfers",
      "Luggage assistance included",
      "Available 24/7 including holidays",
    ],
    faqTitle: "Frequently asked questions about the Minsk–Warsaw transfer",
    faqs: [
      {
        question: "How much does a private transfer from Minsk to Warsaw Chopin Airport cost?",
        answer: "One-way fares start at €399 per vehicle. Euros are for reference. Payment is in BYN only. Your date, pickup address and vehicle class affect the price. On request, your driver will confirm the final amount before departure.",
      },
      {
        question: "How long does the taxi ride from Minsk to Warsaw Chopin Airport take?",
        answer: "The drive covers about 550 km. Allow extra time for stops and border checks. Ask your driver about queues before leaving. For a flight you cannot afford to miss, consider staying in Warsaw overnight.",
      },
      {
        question: "How do I book a private transfer from Minsk to Warsaw?",
        answer: "Submit a request on the website, message us on WhatsApp, or call +375 (44) 762-06-49. Our manager will confirm the pickup address, flight date/time, and vehicle class, then send a booking confirmation. No prepayment required.",
      },
      {
        question: "Is border assistance at Belarus–Poland included in the transfer price?",
        answer: "Your driver considers queues when choosing an available crossing. Border authorities determine how long checks take.",
      },
      {
        question: "What is the difference between Warsaw Chopin Airport (WAW) and Warsaw Modlin Airport (WMI)?",
        answer: "WAW is Chopin Airport and WMI is Modlin. Check the code for each leg of your trip, as your return flight may use a different airport.",
      },
      {
        question: "Can I request a child seat or transport oversized luggage?",
        answer: "Yes, child seats are available on request — just mention it when booking. For large items such as skis, bicycles, or strollers, we recommend the Kia Carnival or Mercedes V-Class minivan, which accommodates 7–8 passengers and has a generous luggage compartment.",
      },
    ],
    ctaTitle: "Book your transfer",
    ctaDesc: "Submit a request and our manager will contact you shortly with an exact price.",
    ctaBtn: "Request a booking",
    backBtn: "← All services",
  },
};

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-start justify-between gap-4 px-5 py-4 text-left bg-card hover:bg-primary/5 transition-colors"
        aria-expanded={open}
      >
        <span className="font-semibold text-foreground text-sm leading-snug">{question}</span>
        <ChevronDown
          className={`h-4 w-4 text-primary shrink-0 mt-0.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 pt-2 bg-card border-t border-border/40">
          <p className="text-muted-foreground text-sm leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}

function WarsawAirportSeo({ rate }: { rate: ReturnType<typeof useFareRate> }) {
  const { lang } = useLang();
  const isRu = lang === "ru";

  const faqsRu = content.ru.faqs;
  const faqsEn = content.en.faqs;

  return (
    <Seo
      titleRu="Трансфер Минск — аэропорт Шопена в Варшаве (WAW) от 399 €"
      titleEn="Minsk to Warsaw Chopin Airport (WAW) | Private Taxi"
      descRu="Такси из Минска в аэропорт Шопена и обратно от 399 € за машину. Выберите класс авто и согласуйте выезд к рейсу с учётом границы. Оплата только в BYN."
      descEn="Book a private transfer between Minsk and Warsaw Chopin Airport (WAW) starting at €399 per car. Plan pickup around your flight and the border. Pay in BYN only."
      pathRu="/трансфер-минск-варшава-шопен"
      pathEn="/minsk-warsaw-airport"
      keywordsRu="минск варшава индивидуальный трансфер такси, трансфер минск варшава, трансфер минск варшава аэропорт, такси минск варшава шопен, waw трансфер, индивидуальный трансфер минск варшава шопен, такси минск варшава цена"
      keywordsEn="minsk warsaw private transfer taxi, minsk warsaw airport transfer, minsk to waw taxi, warsaw chopin airport private transfer, minsk warsaw transfer price, belarus poland border transfer"
      breadcrumbsRu={[
        { name: "Главная", path: "/" },
        { name: "Трансфер Минск — Аэропорт Варшавы Шопен (WAW)", path: "/трансфер-минск-варшава-шопен" },
      ]}
      breadcrumbsEn={[
        { name: "Home", path: "/" },
        { name: "Minsk — Warsaw Chopin Airport (WAW)", path: "/minsk-warsaw-airport" },
      ]}
      jsonLd={[
        taxiServiceJsonLd({
          lang,
          name: content[lang].title,
          description: content[lang].subtitle,
          url: SITE_URL + (isRu ? "/трансфер-минск-варшава-шопен" : "/minsk-warsaw-airport"),
          priceFrom: roundedByn(routeFares[fareRoute]!.outbound[0], rate.bynPerEur),
          priceCurrency: "BYN",
          fromName: isRu ? "Минск" : "Minsk",
          toName: isRu ? "Аэропорт Варшавы Шопен (WAW)" : "Warsaw Chopin Airport (WAW)",
          distanceKm: "550",
        }),
        faqJsonLd(isRu ? faqsRu : faqsEn),
      ]}
    />
  );
}

export default function MinskWarsawAirportPage() {
  const { lang } = useLang();
  const rate = useFareRate();
  const c = content[lang];
  const isRu = lang === "ru";
  const airport = isRu ? "Аэропорт Шопена (WAW)" : "Warsaw Chopin Airport (WAW)";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <WarsawAirportSeo rate={rate} />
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
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mb-10">
            {c.subtitle}
          </p>
          <CityAirportLinks lang={lang} pathEn="/minsk-warsaw-airport" />

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {c.stats.map((s) => (
              <div key={s.label} className="bg-card border border-border rounded-xl p-4">
                <p className="text-primary font-bold text-lg">{s.value}</p>
                <p className="text-muted-foreground text-xs mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
          <RouteFareTable rate={rate} lang={lang} cityRoute={fareRoute}
            from={isRu ? "Минск" : "Minsk"} to="WAW" bookingDestination={airport} />
          <a className="mt-5 inline-block text-sm text-primary underline underline-offset-4"
            href={isRu ? "/блог/аэропорт-варшавы-вав" : "/blog/warsaw-chopin-airport-guide-from-belarus"}>
            {isRu ? "Как спланировать выезд из Минска и встречу в WAW" : "Planning your departure from Minsk and pickup at WAW"}
          </a>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-4xl py-14 space-y-16">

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
          <div className="bg-card border border-border rounded-2xl overflow-hidden mb-6">
            {c.airportInfo.map((row, i) => (
              <div key={i} className={`flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 px-6 py-4 ${i < c.airportInfo.length - 1 ? "border-b border-border/50" : ""}`}>
                <span className="text-muted-foreground text-sm min-w-[180px] shrink-0">{row.label}</span>
                <span className="text-foreground text-sm font-medium">{row.value}</span>
              </div>
            ))}
          </div>

          {/* Also serves */}
          <a
            href={lang === "ru" ? "/трансфер-минск-варшава-модлин" : "/minsk-warsaw-modlin-airport"}
            className="flex items-center justify-between gap-4 bg-card border border-border/60 rounded-2xl px-5 py-4 hover:border-primary/50 hover:bg-primary/5 transition-colors group"
          >
            <div>
              <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">{c.altTitle}</p>
              <p className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">
                {lang === "ru" ? "Аэропорт Варшава-Модлин (WMI)" : "Warsaw Modlin Airport (WMI)"}
              </p>
              <p className="text-muted-foreground text-xs mt-0.5">
                {lang === "ru"
                  ? "Ryanair, Wizz Air. В 35 км от центра Варшавы."
                  : "Ryanair, Wizz Air. 35 km north of Warsaw city centre."}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-primary shrink-0 group-hover:translate-x-1 transition-transform" />
          </a>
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
          <h2 className="text-2xl font-bold text-foreground mb-6">{c.faqTitle}</h2>
          <div className="space-y-3">
            {c.faqs.map((faq, i) => (
              <FaqItem key={i} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </motion.section>

        {/* Related routes — internal SEO links */}
        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
            <Plane className="h-5 w-5 text-primary" />
            {lang === "ru" ? "Похожие направления" : "Related transfers"}
          </h2>
          <p className="text-muted-foreground text-sm mb-6 max-w-2xl">
            {lang === "ru"
              ? "Альтернативные аэропорты с прямым трансфером из Минска — иногда выгоднее по цене билета и расписанию:"
              : "Alternative airports with direct transfer from Minsk — sometimes a better deal on ticket price or schedule:"}
          </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <a
              href={lang === "ru" ? "/трансфер-минск-вильнюс-аэропорт" : "/minsk-vilnius-airport"}
              className="block bg-card border border-border rounded-2xl p-5 hover:border-primary/50 hover:bg-primary/5 transition-colors group"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <p className="font-bold text-foreground group-hover:text-primary transition-colors">
                  {lang === "ru" ? "Трансфер Минск — Аэропорт Вильнюса (VNO)" : "Minsk — Vilnius Airport (VNO)"}
                </p>
                <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-muted-foreground text-xs leading-relaxed">
                {lang === "ru"
                  ? "~175 км, 2,5–5 ч. Ближайший аэропорт ЕС. Ryanair, Wizz Air, LOT, Turkish Airlines."
                  : "~175 km, 2.5–5 hrs. The nearest EU airport. Ryanair, Wizz Air, LOT, Turkish Airlines."}
              </p>
            </a>
            <a
              href={lang === "ru" ? "/трансфер-минск-варшава-модлин" : "/minsk-warsaw-modlin-airport"}
              className="block bg-card border border-border rounded-2xl p-5 hover:border-primary/50 hover:bg-primary/5 transition-colors group"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <p className="font-bold text-foreground group-hover:text-primary transition-colors">
                  {lang === "ru" ? "Трансфер Минск — Аэропорт Варшавы Модлин (WMI)" : "Minsk — Warsaw Modlin Airport (WMI)"}
                </p>
                <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-muted-foreground text-xs leading-relaxed">
                {lang === "ru"
                  ? "~600 км, 7–10 ч. Бюджетный хаб Ryanair и Wizz Air, в 35 км от центра Варшавы."
                  : "~600 km, 7–10 hrs. Ryanair and Wizz Air budget hub, 35 km from central Warsaw."}
              </p>
            </a>
            <a
              href={lang === "ru" ? "/трансфер-варшава" : "/warsaw-transfer"}
              className="block bg-card border border-border rounded-2xl p-5 hover:border-primary/50 hover:bg-primary/5 transition-colors group"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <p className="font-bold text-foreground group-hover:text-primary transition-colors">
                  {lang === "ru"
                    ? "Такси Минск — Варшава, центр города"
                    : "Minsk — Warsaw city transfer"}
                </p>

                <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
              </div>

              <p className="text-muted-foreground text-xs leading-relaxed">
                {lang === "ru"
                  ? "До отеля, квартиры, офиса, Warszawa Centralna или Warszawa Zachodnia. Поездка без попутчиков."
                  : "Door-to-door service to a hotel, apartment, office, Warszawa Centralna or Warszawa Zachodnia."}
              </p>
            </a>
          </div>
        </motion.section>

        {/* Official sources */}
        <motion.section id="official-sources" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <BorderOfficialSources isRu={isRu} />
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
                  prefilledTo: airport,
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
