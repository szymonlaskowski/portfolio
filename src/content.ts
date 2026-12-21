export type Work = {
  name: string;
  summary: string;
  url: string;
};

export const projects: Work[] = [
  { name: "RynkoRadar", summary: "Ceny mieszkań w Polsce na mapie.", url: "https://rynkoradar.pl" },
  { name: "Co Przeszło", summary: "Ustawy po ludzku. I kto jak głosował.", url: "https://coprzeszlo.pl/" },
  { name: "Klasykoteka", summary: "Ogłoszenia klasycznych aut.", url: "https://www.klasykoteka.pl/" },
];

export const businessSites: Work[] = [
  { name: "Wertes", summary: "Sklep BHP na headless WooCommerce.", url: "https://wertes.vercel.app" },
  { name: "Unity Stomatologiczne", summary: "Montaż unitów dentystycznych.", url: "https://unity-stomatologiczne.vercel.app" },
];

export const commercialWork: Work[] = [
  { name: "Discidius", summary: "Dashboardy do monitoringu sieci.", url: "https://discidius.com/" },
  { name: "Bielsko-Biała", summary: "Portal miasta.", url: "https://bielsko-biala.pl/" },
  { name: "Mateusz Socha", summary: "Strona komika. Bilety i nagrania.", url: "https://mateuszsocha.com/" },
];

export const experiments: Work[] = [
  { name: "JustTodo", summary: "Lista zadań w pasku menu macOS.", url: "https://github.com/szymonlaskowski/justtodo" },
  { name: "Kalkulator JDG", summary: "Ile zapłacisz ZUS i PIT w 2026.", url: "https://jdg-calculator.vercel.app" },
  { name: "freeresumefrfr", summary: "Kreator CV bez paywalla.", url: "https://freeresumefrfr.vercel.app" },
  { name: "Teammate Bot", summary: "Bot na Teamsie, który zna firmę.", url: "https://github.com/szymonlaskowski/teammate-bot" },
  { name: "Otomoto Notifier", summary: "SMS o dobrej ofercie.", url: "https://github.com/szymonlaskowski/otomoto-notifier" },
  { name: "Clocky", summary: "Timer pomodoro na desktop.", url: "https://github.com/szymonlaskowski/clocky" },
];

export const archivedRepos = [
  "interiors",
  "plant-app",
  "coffe-news",
  "shoping-list",
  "First_wordpress_app",
  "terminal",
  "search",
  "insurance-consultant-app",
  "maze",
  "weather-app",
  "movies-app",
  "gpt-3-website",
  "todo-list",
  "password-validator",
  "C-F-converter",
  "current-day",
  "text-modifications",
  "image-closing-opening",
  "lighting",
  "power-switch",
  "calculator",
  "phone-number-form",
];

export const aboutParagraphs = [
  "Robię front-end.",
  "Najczęściej React, Next.js i TypeScript.",
  "Po godzinach piszę narzędzia dla siebie.",
];

export const contactLinks = [
  { label: "Mail", href: "mailto:szymon@szymonlaskowski.pl" },
  { label: "GitHub", href: "https://github.com/szymonlaskowski" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/szymon-laskowski-5b866920a/" },
];
