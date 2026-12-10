import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BookingModal } from "@/components/sections/BookingModal";
import { Seo } from "@/seo/Seo";
import { useLang } from "@/context/language-context";
import { getAlternateLangHref } from "@/lib/lang-urls";
import { journeys } from "@/data/journey-options";
import guides from "@/data/journey-guides.json";

const layouts = [
  "grid gap-5 md:grid-cols-2",
  "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
  "grid gap-5 lg:grid-cols-2",
  "grid gap-6 sm:grid-cols-2",
];
const sectionNames = [
  ["Choose an arrival airport", "Выберите аэропорт"],
  ["Lakes, estates and nature reserves", "Озёра, усадьбы и заповедники"],
  ["Where your group is headed", "Куда едет ваша группа"],
  ["Ten cities to explore on foot", "Десять городов для пеших прогулок"],
];

export default function JourneyGuide({ index }: { index: number }) {
  const { lang } = useLang();
  const ru = lang === "ru";
  const g = guides[index];
  const [selection, setSelection] = useState("");
  const [custom, setCustom] = useState("");
  const [booking, setBooking] = useState(false);
  const title = ru ? g.h1Ru : g.h1En;
  const category = journeys[index];
  const options = [...new Set([
    ...g.destinations.map(d => ru ? d.ru : d.en),
    ...(ru ? g.extraRu : g.extraEn),
    ...category.regions.flatMap(region => region[2].map(choice => choice[ru ? 2 : 1])),
  ])];
  const to = selection === "custom" ? custom.trim() : selection;
  const home = ru ? "/" : "/en";
  return <div className="min-h-screen bg-background text-foreground">
    <Seo {...g} breadcrumbsEn={[{ name: "Home", path: "/en" }, { name: g.h1En, path: g.pathEn }]} breadcrumbsRu={[{ name: "Главная", path: "/" }, { name: g.h1Ru, path: g.pathRu }]} />
    <Navbar />
    <main className="mx-auto max-w-6xl px-4 pt-24 pb-16">
      <a href={home+"#services"} className="text-sm text-primary underline">{ru ? "Все виды поездок" : "All travel guides"}</a>
      <header className="relative isolate mt-4 overflow-hidden rounded-3xl px-6 pt-32 pb-8 md:px-12 md:pt-44 text-white">
        <img src={'/img/journeys/journey-'+index+'.webp'} alt="" width="768" height="512" className="absolute inset-0 -z-20 h-full w-full object-cover"/>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/60 to-transparent"/>
        <h1 className="max-w-3xl text-3xl font-semibold sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl">{ru ? g.introRu : g.introEn}</p>
      </header>
      <section id="request" className="my-7 rounded-2xl border border-border bg-card p-5">
        <form className="flex flex-wrap items-end gap-3" onSubmit={e => { e.preventDefault(); if (to) setBooking(true); }}>
          <label className="min-w-0 grow"><span className="mb-2 block font-medium">{ru ? "Куда вы хотите поехать?" : "Where would you like to go?"}</span>
            <select className="w-full rounded-lg border border-border bg-background p-3" value={selection} required onChange={e => setSelection(e.target.value)}>
              <option value="">{ru ? "Выберите направление" : "Choose a destination"}</option>
              {options.map(o => <option key={o}>{o}</option>)}<option value="custom">{ru ? "Другое направление по запросу" : "Another destination on request"}</option>
            </select>
          </label>
          {selection === "custom" && <label className="grow">{ru ? "Город или адрес" : "City or address"}<input className="mt-2 block w-full rounded-lg border bg-background p-3" required value={custom} onChange={e => setCustom(e.target.value)} /></label>}
          <button className="rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground">{ru ? "Запросить трансфер" : "Request a transfer"}</button>
        </form>
        <p className="mt-3 text-sm text-muted-foreground">{ru ? "Укажите дату и обратное направление в заявке. Доступность маршрута и итоговую цену подтвердит водитель." : "Include your date and return journey in the enquiry. Your driver will confirm route availability and the final fare."}</p>
      </section>
      <h2 className="mt-10 mb-2 text-2xl font-bold">{sectionNames[index][ru ? 1 : 0]}</h2>
      <p className="mb-5 text-sm text-muted-foreground">{ru ? "Подборка ComfortLine · Иллюстрации направлений созданы с помощью ИИ." : "Selected by ComfortLine · Destination illustrations are AI-generated."}</p>
      <div className={layouts[index]}>{g.destinations.map((d,j) => <article key={d.wiki} className={'overflow-hidden rounded-2xl border border-border bg-card '+(index===0 || index===2 ? 'sm:flex' : '')}>
        <img src={'/img/journeys/destination-'+index+'-'+j+'.webp'} alt={ru ? d.ru : d.en} decoding="async" loading="lazy" width="420" height="340" className={'w-full object-cover '+(index===0 || index===2 ? 'h-44 sm:h-auto sm:w-2/5' : 'h-48')}/>
        <div className="p-5"><h3 className="text-xl font-semibold">{ru ? d.ru : d.en}</h3><p className="my-3 text-sm leading-relaxed text-muted-foreground">{ru ? d.noteRu : d.noteEn}</p>
          <a className="text-xs text-primary underline" href={'https://en.wikipedia.org/wiki/'+encodeURIComponent(d.wiki)}>{ru ? 'Справка в Википедии' : 'Destination background on Wikipedia'}</a>
        </div>
      </article>)}</div>
      <section className="mt-12"><h2 className="mb-4 text-2xl font-semibold">{ru ? "Маршруты и условия поездки" : "Transfer routes and booking details"}</h2>
        <div className="grid gap-4 sm:grid-cols-2">{category.regions.map(([en, rus, choices]) => <div key={en} className="rounded-xl border border-border p-4"><h3 className="font-medium">{ru ? rus : en}</h3><ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">{choices.map(([url,e,r])=><li key={url}><a className="text-sm text-primary underline" href={ru ? getAlternateLangHref(url,"ru") : url}>{ru ? r : e}</a></li>)}</ul></div>)}</div>
      </section>
      <aside className="mt-8 border-t border-border pt-4 text-sm"><h2 className="font-semibold">{ru ? "Опыт путешественников" : "Traveller perspectives"}</h2>
        <div className="mt-2 flex gap-5 text-primary underline"><a href={g.reddit}>Reddit</a><a href={g.tripadvisor}>Tripadvisor</a></div>
      </aside>
    </main><Footer />
    {booking && <BookingModal open onClose={() => setBooking(false)} prefilledFrom={ru ? "Минск" : "Minsk"} prefilledTo={to}/>}
  </div>;
}
