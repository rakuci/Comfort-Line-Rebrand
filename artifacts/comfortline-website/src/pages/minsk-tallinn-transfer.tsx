import { MapPin, ShieldCheck, Building2 } from "lucide-react";
import { RouteLandingPage, type RoutePageData } from "./route-landing-page";

const data: RoutePageData = {
  showReverseBooking: true,
  heroImage: { src: "/img/estonia/minsk-tallinn-transfer.webp", altRu: "Минск и Таллин — художественная панорама городов и автомобиль для индивидуального трансфера", altEn: "Minsk and Tallinn artistic cityscape with a private chauffeur car" },
  ru: {
  badge: "Индивидуальный трансфер · Эстония",
  title: "Трансфер Минск — Таллин и Таллин — Минск",
  subtitle: "Закажите индивидуальное такси Минск — Таллин или Таллин — Минск с водителем, от адреса до адреса. В городе Таллинн доступны аэропорт (TLL), Старый город, паромный порт и деловой район Ülemiste. Маршрут и допуск транспорта согласуем до поездки.",
  stats: [
    {
      label: "Стоимость за автомобиль",
      value: "От 549 € за автомобиль"
    },
    {
      label: "Время в пути",
      value: "По маршруту и границе"
    },
    {
      label: "Направление",
      value: "Минск ↔ Таллин"
    },
    {
      label: "Класс авто",
      value: "Седан / минивэн"
    }
  ],
  photosTitle: "Иллюстрация маршрута",
  photos: [],
  howTitle: "Как проходит поездка",
  steps: [
    {
      icon: MapPin,
      title: "Подача по адресу",
      desc: "Водитель встретит вас по согласованному адресу в Минске или городе Таллин."
    },
    {
      icon: ShieldCheck,
      title: "Пересечение границы",
      desc: "Перед подтверждением проверяем доступный маршрут через Латвию или Литву, допуск пассажиров и автомобиля. Сроки зависят от очередей."
    },
    {
      icon: Building2,
      title: "Доставка по адресу",
      desc: "Доставка до согласованного адреса: Таллиннский аэропорт (TLL), Старый город, паромный порт и деловой район Ülemiste."
    }
  ],
  infoTitle: "Маршрут, стоимость и оплата",
  infoRows: [
    {
      label: "Стоимость",
      value: "От 549 € за автомобиль"
    },
    {
      label: "Валюта и условия",
      value: "Оплата только в белорусских рублях (BYN). EUR — справочный эквивалент. Окончательная стоимость зависит от даты, адресов, класса автомобиля, багажа и условий поездки; подтверждается до выезда по запросу."
    },
    {
      label: "Маршрут",
      value: "Через доступный КПП Беларусь–ЕС, далее через страны Балтии. Уточняется перед поездкой."
    },
    {
      label: "Документы",
      value: "Действительный паспорт и необходимые основания для въезда или транзита в зависимости от гражданства и статуса."
    }
  ],
  includedTitle: "Что входит в сервис",
  included: [
    "Индивидуальная поездка",
    "Подача по согласованному адресу",
    "Помощь с багажом",
    "Детские кресла по запросу",
    "Выбор автомобиля по числу пассажиров",
    "Подтверждение условий до выезда"
  ],
  whyTitle: "Почему ComfortLine",
  whyItems: [
    "Работаем с 2015 года",
    "Индивидуальный маршрут",
    "Обратные поездки по запросу",
    "Согласуем условия для семей и групп"
  ],
  faqTitle: "Вопросы о такси Минск — Таллин",
  faq: [
    {
      q: "Сколько стоит такси Минск — Таллин?",
      a: "От 549 € за автомобиль. Оплата только в белорусских рублях (BYN). EUR — справочный эквивалент. Окончательная стоимость зависит от даты, адресов, класса автомобиля, багажа и условий поездки; подтверждается до выезда по запросу."
    },
    {
      q: "Можно заказать Таллин — Минск?",
      a: "Да, обратное направление согласовывается отдельно; укажите точный адрес, дату и число пассажиров."
    },
    {
      q: "Как долго длится поездка?",
      a: "Время зависит от доступного КПП, дорожной обстановки и очередей; точное время не гарантируется."
    },
    {
      q: "Можно ли заказать трансфер до аэропорта TLL или паромного терминала?",
      a: "Да, укажите адрес и номер рейса или время отправления при бронировании."
    }
  ],
  ctaTitle: "Заказать трансфер Минск — Таллин",
  ctaDesc: "Оплата только в белорусских рублях (BYN). EUR — справочный эквивалент. Окончательная стоимость зависит от даты, адресов, класса автомобиля, багажа и условий поездки; подтверждается до выезда по запросу.",
  ctaBtn: "Оставить заявку",
  prefilledFrom: "Минск",
  prefilledTo: "Таллин",
  backBtn: "← Все услуги"
},
  en: {
  badge: "Private transfer · Estonia",
  title: "Minsk — Tallinn private transfer & return",
  subtitle: "Book a private taxi or chauffeur from Minsk to Tallinn, or Tallinn to Minsk, with door-to-door pickup. Destinations include Tallinn Airport (TLL), Old Town, ferry terminals and Ülemiste business district. Route and vehicle eligibility are confirmed before travel.",
  stats: [
    {
      label: "Fare per vehicle",
      value: "Starting at €549 per vehicle"
    },
    {
      label: "Journey time",
      value: "Route and border dependent"
    },
    {
      label: "Direction",
      value: "Minsk ↔ Tallinn"
    },
    {
      label: "Vehicle class",
      value: "Sedan / minivan"
    }
  ],
  photosTitle: "Route illustration",
  photos: [],
  howTitle: "How your transfer works",
  steps: [
    {
      icon: MapPin,
      title: "Door-to-door pickup",
      desc: "Your driver meets you at the agreed address in Minsk or Tallinn."
    },
    {
      icon: ShieldCheck,
      title: "Border crossing",
      desc: "Before confirmation we check eligible routes via Latvia or Lithuania, passenger and vehicle admission. Timing depends on border queues."
    },
    {
      icon: Building2,
      title: "Arrival at your address",
      desc: "Drop-off at the agreed address, including Tallinn Airport (TLL), Old Town, ferry terminals and Ülemiste business district."
    }
  ],
  infoTitle: "Route, fare and payment",
  infoRows: [
    {
      label: "Starting fare",
      value: "Starting at €549 per vehicle"
    },
    {
      label: "Currency and conditions",
      value: "Payment is exclusively in Belarusian rubles (BYN). EUR is indicative only. The final fare depends on travel date, addresses, vehicle class, luggage and trip conditions and is confirmed before departure upon request."
    },
    {
      label: "Route",
      value: "Via an eligible Belarus–EU checkpoint and onward through the Baltic states. Confirmed before travel."
    },
    {
      label: "Travel documents",
      value: "Valid passport and any required entry or transit authorization depending on nationality and status."
    }
  ],
  includedTitle: "Service features",
  included: [
    "Private ride",
    "Pickup at agreed address",
    "Luggage assistance",
    "Child seats on request",
    "Vehicle matched to passenger count",
    "Trip conditions confirmed before departure"
  ],
  whyTitle: "Why ComfortLine",
  whyItems: [
    "Operating since 2015",
    "Individual itinerary",
    "Return journeys on request",
    "Family and group arrangements"
  ],
  faqTitle: "Minsk–Tallinn transfer FAQs",
  faq: [
    {
      q: "How much is a taxi from Minsk to Tallinn?",
      a: "Fares start at €549 per vehicle. Payment is exclusively in Belarusian rubles (BYN). EUR is indicative only. The final fare depends on travel date, addresses, vehicle class, luggage and trip conditions and is confirmed before departure upon request."
    },
    {
      q: "Can I book a Tallinn to Minsk transfer?",
      a: "Yes, return journeys are arranged separately; provide the address, date and passenger count."
    },
    {
      q: "How long does the journey take?",
      a: "Timing depends on eligible checkpoints, traffic and border queues; exact arrival times cannot be guaranteed."
    },
    {
      q: "Can I book a transfer to Tallinn Airport TLL or the ferry terminal?",
      a: "Yes, specify the address and flight number or departure time when booking."
    }
  ],
  ctaTitle: "Book a Minsk–Tallinn transfer",
  ctaDesc: "Payment is exclusively in Belarusian rubles (BYN). EUR is indicative only. The final fare depends on travel date, addresses, vehicle class, luggage and trip conditions and is confirmed before departure upon request.",
  ctaBtn: "Request a booking",
  prefilledFrom: "Minsk",
  prefilledTo: "Tallinn",
  backBtn: "← All services"
},
  seo: {
  titleRu: "Такси Минск — Таллин | Трансфер ComfortLine",
  titleEn: "Minsk to Tallinn Taxi & Private Transfer | ComfortLine",
  descRu: "Индивидуальный трансфер Минск — Таллин и обратно. Такси с водителем, подача по адресу, седаны и минивэны. Оплата только BYN.",
  descEn: "Private Minsk to Tallinn taxi and chauffeur transfer, also in reverse. Door-to-door pickup, sedan or minivan. Payment in BYN only.",
  pathRu: "/трансфер-минск-таллин",
  pathEn: "/minsk-tallinn-transfer",
  fromName: "Минск",
  toName: "Таллин",
  reverseFromName: "Таллин",
  reverseToName: "Минск",
  breadcrumbRu: "Минск — Таллин",
  breadcrumbEn: "Minsk — Tallinn"
},
};

export default function MinskTallinnTransferPage() { return <RouteLandingPage data={data} />; }
