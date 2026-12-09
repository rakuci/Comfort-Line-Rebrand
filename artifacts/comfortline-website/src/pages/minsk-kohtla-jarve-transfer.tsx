import { MapPin, ShieldCheck, Building2 } from "lucide-react";
import { RouteLandingPage, type RoutePageData } from "./route-landing-page";

const data: RoutePageData = {
  showReverseBooking: true,
  ru: {
  badge: "Индивидуальный трансфер · Эстония",
  title: "Трансфер Минск — Кохтла-Ярве и Кохтла-Ярве — Минск",
  subtitle: "Закажите индивидуальное такси Минск — Кохтла-Ярве или Кохтла-Ярве — Минск с водителем, от адреса до адреса. В городе доступны районы Ярве и Ахтме, а также соседний Йыхви по согласованию. Маршрут и допуск транспорта согласуем до поездки.",
  stats: [
    {
      label: "Стоимость за автомобиль",
      value: "По запросу"
    },
    {
      label: "Время в пути",
      value: "По маршруту и границе"
    },
    {
      label: "Направление",
      value: "Минск ↔ Кохтла-Ярве"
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
      desc: "Водитель встретит вас по согласованному адресу в Минске или городе Кохтла-Ярве."
    },
    {
      icon: ShieldCheck,
      title: "Пересечение границы",
      desc: "Перед подтверждением проверяем доступный маршрут через Латвию или Литву, допуск пассажиров и автомобиля. Сроки зависят от очередей."
    },
    {
      icon: Building2,
      title: "Доставка по адресу",
      desc: "Доставка до согласованного адреса: районы Ярве и Ахтме, а также соседний Йыхви по согласованию."
    }
  ],
  infoTitle: "Маршрут, стоимость и оплата",
  infoRows: [
    {
      label: "Стоимость",
      value: "По запросу"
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
  faqTitle: "Вопросы о такси Минск — Кохтла-Ярве",
  faq: [
    {
      q: "Сколько стоит такси Минск — Кохтла-Ярве?",
      a: "По запросу. Оплата только в белорусских рублях (BYN). EUR — справочный эквивалент. Окончательная стоимость зависит от даты, адресов, класса автомобиля, багажа и условий поездки; подтверждается до выезда по запросу."
    },
    {
      q: "Можно заказать Кохтла-Ярве — Минск?",
      a: "Да, обратное направление согласовывается отдельно; укажите точный адрес, дату и число пассажиров."
    },
    {
      q: "Как долго длится поездка?",
      a: "Время зависит от доступного КПП, дорожной обстановки и очередей; точное время не гарантируется."
    },
    {
      q: "Можно ли заказать трансфер до отеля или вокзала?",
      a: "Да, укажите адрес и номер рейса или время отправления при бронировании."
    }
  ],
  ctaTitle: "Заказать трансфер Минск — Кохтла-Ярве",
  ctaDesc: "Оплата только в белорусских рублях (BYN). EUR — справочный эквивалент. Окончательная стоимость зависит от даты, адресов, класса автомобиля, багажа и условий поездки; подтверждается до выезда по запросу.",
  ctaBtn: "Оставить заявку",
  prefilledFrom: "Минск",
  prefilledTo: "Кохтла-Ярве",
  backBtn: "← Все услуги"
},
  en: {
  badge: "Private transfer · Estonia",
  title: "Minsk — Kohtla-Järve private transfer & return",
  subtitle: "Book a private taxi or chauffeur from Minsk to Kohtla-Järve, or Kohtla-Järve to Minsk, with door-to-door pickup. Destinations include Järve and Ahtme districts, with nearby Jõhvi by arrangement. Route and vehicle eligibility are confirmed before travel.",
  stats: [
    {
      label: "Fare per vehicle",
      value: "On request"
    },
    {
      label: "Journey time",
      value: "Route and border dependent"
    },
    {
      label: "Direction",
      value: "Minsk ↔ Kohtla-Järve"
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
      desc: "Your driver meets you at the agreed address in Minsk or Kohtla-Järve."
    },
    {
      icon: ShieldCheck,
      title: "Border crossing",
      desc: "Before confirmation we check eligible routes via Latvia or Lithuania, passenger and vehicle admission. Timing depends on border queues."
    },
    {
      icon: Building2,
      title: "Arrival at your address",
      desc: "Drop-off at the agreed address, including Järve and Ahtme districts, with nearby Jõhvi by arrangement."
    }
  ],
  infoTitle: "Route, fare and payment",
  infoRows: [
    {
      label: "Starting fare",
      value: "On request"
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
  faqTitle: "Minsk–Kohtla-Järve transfer FAQs",
  faq: [
    {
      q: "How much is a taxi from Minsk to Kohtla-Järve?",
      a: "On request. Payment is exclusively in Belarusian rubles (BYN). EUR is indicative only. The final fare depends on travel date, addresses, vehicle class, luggage and trip conditions and is confirmed before departure upon request."
    },
    {
      q: "Can I book a Kohtla-Järve to Minsk transfer?",
      a: "Yes, return journeys are arranged separately; provide the address, date and passenger count."
    },
    {
      q: "How long does the journey take?",
      a: "Timing depends on eligible checkpoints, traffic and border queues; exact arrival times cannot be guaranteed."
    },
    {
      q: "Can I book a transfer to a hotel or station?",
      a: "Yes, specify the address and flight number or departure time when booking."
    }
  ],
  ctaTitle: "Book a Minsk–Kohtla-Järve transfer",
  ctaDesc: "Payment is exclusively in Belarusian rubles (BYN). EUR is indicative only. The final fare depends on travel date, addresses, vehicle class, luggage and trip conditions and is confirmed before departure upon request.",
  ctaBtn: "Request a booking",
  prefilledFrom: "Minsk",
  prefilledTo: "Kohtla-Järve",
  backBtn: "← All services"
},
  seo: {
  titleRu: "Такси Минск — Кохтла-Ярве | Трансфер ComfortLine",
  titleEn: "Minsk to Kohtla-Järve Taxi & Private Transfer | ComfortLine",
  descRu: "Индивидуальный трансфер Минск — Кохтла-Ярве и обратно. Такси с водителем, подача по адресу, седаны и минивэны. Оплата только BYN.",
  descEn: "Private Minsk to Kohtla-Järve taxi and chauffeur transfer, also in reverse. Door-to-door pickup, sedan or minivan. Payment in BYN only.",
  pathRu: "/трансфер-минск-кохтла-ярве",
  pathEn: "/minsk-kohtla-jarve-transfer",
  fromName: "Минск",
  toName: "Кохтла-Ярве",
  reverseFromName: "Кохтла-Ярве",
  reverseToName: "Минск",
  breadcrumbRu: "Минск — Кохтла-Ярве",
  breadcrumbEn: "Minsk — Kohtla-Järve"
},
};

export default function MinskKohtlaJarveTransferPage() { return <RouteLandingPage data={data} />; }
