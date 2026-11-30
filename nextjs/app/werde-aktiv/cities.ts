export type CityLink = { label: string; href: string };
export type City = { name: string; time: string; place: string; links?: CityLink[] };

// Source: https://criticalmass-zh.ch/andere-staedte.html
export const cities: City[] = [
  { name: "Affoltern am Albis", time: "18:45", place: "Marktplatz 1" },
  {
    name: "Basel",
    time: "18:30",
    place: "Petersplatz",
    links: [
      { label: "Facebook", href: "https://www.facebook.com/criticalmassBS/" },
      { label: "Telegram", href: "https://t.me/criticalmassbasel" },
    ],
  },
  {
    name: "Biel/Bienne",
    time: "18:00",
    place: "Joranplatz",
    links: [{ label: "Facebook", href: "https://www.facebook.com/criticalmassbielbienne/" }],
  },
  { name: "Bülach", time: "18:30", place: "beim HertiLabor" },
  {
    name: "Burgdorf",
    time: "18:30",
    place: "Velostation beim Bahnhof",
    links: [{ label: "Facebook", href: "https://www.facebook.com/groups/criticalmassburgdorf" }],
  },
  {
    name: "Chur",
    time: "18:00",
    place: "Turnerwiese",
    links: [{ label: "Telegram", href: "https://t.me/cmchur" }],
  },
  {
    name: "Frauenfeld",
    time: "18:18",
    place: "Lindenpark",
    links: [
      { label: "Facebook", href: "https://www.facebook.com/CriticalMassFrauenfeld/" },
      { label: "WhatsApp", href: "https://chat.whatsapp.com/EkH8FOwwTBBIlicP6LRFSI" },
    ],
  },
  {
    name: "Fribourg/Freiburg",
    time: "18:00",
    place: "Place Georges-Python",
    links: [{ label: "Facebook", href: "https://www.facebook.com/cmfribourgfreiburg/" }],
  },
  {
    name: "Genève",
    time: "18:30",
    place: "Place des Grottes",
    links: [{ label: "Facebook", href: "https://www.facebook.com/criticalmass.geneve.7/" }],
  },
  {
    name: "La Chaux-de-Fonds",
    time: "18:00",
    place: "Espacité",
    links: [
      {
        label: "Facebook",
        href: "https://www.facebook.com/Critical-Mass-La-Chaux-de-Fonds-104333251324998/",
      },
      { label: "Telegram", href: "https://t.me/joinchat/iugBIr9MJjtjZmFk" },
    ],
  },
  {
    name: "Lausanne",
    time: "18:00",
    place: "Parc de Montbenon",
    links: [{ label: "Facebook", href: "https://www.facebook.com/lsncriticalmass/" }],
  },
  {
    name: "Luzern",
    time: "19:00",
    place: "Mühlenplatz",
    links: [
      { label: "Facebook", href: "https://www.facebook.com/LuzernCriticalMass/" },
      { label: "Telegram", href: "https://t.me/criticalmassluzern" },
    ],
  },
  { name: "Martigny", time: "18:00", place: "Gare CFF" },
  {
    name: "Neuchâtel",
    time: "18:30",
    place: "Esplanade Léopold Robert",
    links: [
      { label: "Facebook", href: "https://www.facebook.com/CriticalMassNeuchatel/" },
      { label: "Telegram", href: "https://t.me/joinchat/JSECIhRtaAtVC2PLn66mCg" },
    ],
  },
  {
    name: "Olten",
    time: "18:15",
    place: "Vögeligarten",
    links: [{ label: "WhatsApp", href: "https://chat.whatsapp.com/4oiALHPTmpwG7nYGWfzqCz" }],
  },
  {
    name: "Schaffhausen",
    time: "18:45",
    place: "Herrenacker",
    links: [{ label: "Telegram", href: "https://t.me/joinchat/F5F76hWNHJiB-Zi-f29txA" }],
  },
  {
    name: "Sion",
    time: "18:00",
    place: "Place de la Planta",
    links: [{ label: "Facebook", href: "https://www.facebook.com/CriticalMassSion/" }],
  },
  { name: "Spiez", time: "19:00", place: "Tourismusbüro/Bahnhof" },
  {
    name: "St. Gallen",
    time: "18:30",
    place: "Gallusplatz",
    links: [
      {
        label: "Facebook",
        href: "https://www.facebook.com/Critical-Mass-St-Gallen-100289958419063",
      },
      { label: "Instagram", href: "https://www.instagram.com/criticalmassstgallen/" },
      { label: "Telegram", href: "https://t.me/joinchat/LypuyxcEcoW4ErLjkpG2Bw" },
    ],
  },
  { name: "Thun", time: "18:00", place: "Rathausplatz" },
  {
    name: "Uster",
    time: "18:30",
    place: "Bahnhofsbrunnen",
    links: [{ label: "Telegram", href: "https://t.me/joinchat/L3jHqBsq4MiM2zh0aUsjEg" }],
  },
  { name: "Wädenswil", time: "18:45", place: "Bushaltestelle Au ZH, Strandbad" },
  {
    name: "Wil SG",
    time: "18:45",
    place: "Hofplatz",
    links: [{ label: "Telegram", href: "https://t.me/CriticalMassWil" }],
  },
  {
    name: "Winterthur",
    time: "18:30",
    place: "Technikum-Vorplatz",
    links: [
      { label: "Telegram", href: "https://t.me/joinchat/D5N4RxXj39F9cCAcFqRxpQ" },
      { label: "Facebook", href: "https://www.facebook.com/criticalmasswinti/" },
    ],
  },
  {
    name: "Zug",
    time: "18:45",
    place: "Postplatz",
    links: [{ label: "Instagram", href: "https://www.instagram.com/criticalmasszug/" }],
  },
  {
    name: "Zürich",
    time: "18:45",
    place: "Bürkliplatz",
    links: [{ label: "Website", href: "https://criticalmass-zh.ch" }],
  },
  { name: "Zürich Nord", time: "18:45", place: "Oerlikerpark" },
];
