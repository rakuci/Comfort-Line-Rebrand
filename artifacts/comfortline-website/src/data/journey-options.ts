type Choice = [path: string, en: string, ru: string];
type Region = [en: string, ru: string, choices: Choice[]];
interface Journey {
  title: [string, string];
  description: [string, string];
  regions: Region[];
}

export const capitals: Choice[] = [
  ["/warsaw-transfer", "Warsaw", "Варшава"],
  ["/riga-transfer", "Riga", "Рига"],
  ["/minsk-vilnius-transfer", "Vilnius", "Вильнюс"],
  ["/minsk-tallinn-transfer", "Tallinn", "Таллин"],
];

export const journeys: Journey[] = [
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

