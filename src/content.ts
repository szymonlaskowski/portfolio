export type Project = {
  name: string;
  summary: string;
  url?: string;
  commits?: number;
  screenshot?: string;
};

export type ProjectGroup = {
  kind: string;
  projects: Project[];
};

export type Grave = {
  name: string;
  years: string;
};

export const ownWork: ProjectGroup = {
  kind: "własne",
  projects: [
    { name: "Grafeo", summary: "Grafiki i czas pracy dla sieci lokali.", url: "https://grafeo.pro", commits: 2732, screenshot: "grafeo" },
    { name: "RynkoRadar", summary: "Ceny mieszkań w Polsce na mapie.", url: "https://rynkoradar.pl", commits: 1219, screenshot: "rynkoradar" },
    { name: "Klasykoteka", summary: "Ogłoszenia klasycznych aut.", url: "https://www.klasykoteka.pl/", commits: 340, screenshot: "klasykoteka" },
    { name: "Co Przeszło", summary: "Ustawy po ludzku. I kto jak głosował.", url: "https://coprzeszlo.pl/", commits: 310, screenshot: "co-przeszlo" },
    { name: "Who's Delusional", summary: "Wrzucasz kłótnię, obcy głosują.", url: "https://whosdelusional.com", commits: 168, screenshot: "whos-delusional" },
    { name: "freeresumefrfr", summary: "Kreator CV bez paywalla.", url: "https://freeresumefrfr.vercel.app", commits: 55, screenshot: "freeresumefrfr" },
    { name: "Hold the Crown", summary: "Jedna korona. Nosi ją ten, kto zapłacił ostatni.", url: "https://holdthecrown.bid", commits: 46, screenshot: "hold-the-crown" },
    { name: "Teammate Bot", summary: "Bot na Teamsie, który zna firmę.", url: "https://github.com/szymonlaskowski/teammate-bot", commits: 44 },
    { name: "Kalkulator JDG", summary: "Ile zapłacisz ZUS i PIT w 2026.", url: "https://ilezostanie.com", commits: 21, screenshot: "kalkulator-jdg" },
    { name: "JustTodo", summary: "Lista zadań w pasku menu macOS.", url: "https://github.com/szymonlaskowski/justtodo", commits: 20 },
    { name: "Clocky", summary: "Timer pomodoro na desktop.", url: "https://github.com/szymonlaskowski/clocky", commits: 13 },
    { name: "Otomoto Notifier", summary: "SMS o dobrej ofercie.", url: "https://github.com/szymonlaskowski/otomoto-notifier", commits: 7 },
  ],
};

export const softwareThingsWork: ProjectGroup = {
  kind: "agencja",
  projects: [
    { name: "Eticod", summary: "Producent etykiet.", url: "https://eticod.pl", commits: 281, screenshot: "eticod" },
    { name: "Avantpage", summary: "Tłumaczenia dla branż regulowanych.", url: "https://avantpage.com", commits: 278, screenshot: "avantpage" },
    { name: "Discidius", summary: "Dashboardy do monitoringu sieci.", url: "https://discidius.com/", commits: 123, screenshot: "discidius" },
    { name: "Paczki Mikołajkowe", summary: "Gotowe paczki dla przedszkoli i szkół.", url: "https://paczkimikolajkowe.pl", commits: 83, screenshot: "paczki-mikolajkowe" },
    { name: "NoviaMed", summary: "Przychodnia.", url: "https://noviamed.com.pl", commits: 68, screenshot: "noviamed" },
    { name: "Bielsko-Biała", summary: "Portal miasta.", url: "https://bielsko-biala.pl/", screenshot: "bielsko-biala" },
    { name: "RCKiK Katowice", summary: "Centrum krwiodawstwa.", url: "https://rckik-katowice.pl", screenshot: "rckik-katowice" },
    { name: "Clinex", summary: "Środki czystości.", url: "https://clinex.com.pl", screenshot: "clinex" },
    { name: "IAA", summary: "WordPress." },
    { name: "Power2Future", summary: "WordPress na Bedrocku." },
  ],
};

export const clientWork: ProjectGroup = {
  kind: "zlecenie",
  projects: [
    { name: "Wertes", summary: "Sklep BHP na headless WooCommerce.", url: "https://wertes.vercel.app", commits: 429, screenshot: "wertes" },
    { name: "Trychomed", summary: "Gabinet trychologiczny.", commits: 384 },
    { name: "Somea", summary: "Sklep z kosmetykami z Hiszpanii.", url: "https://someacosmetics.pl", commits: 307, screenshot: "somea" },
    { name: "Restownia", summary: "Sauny i balie ogrodowe.", commits: 226 },
    { name: "Aktywni", summary: "WordPress.", commits: 119 },
    { name: "Merkury Gliwice", summary: "Salon łazienek i hurtownia.", commits: 30 },
    { name: "Mateusz Socha", summary: "Strona komika. Bilety i nagrania.", url: "https://mateuszsocha.com/", screenshot: "mateusz-socha" },
    { name: "Unity Stomatologiczne", summary: "Montaż unitów dentystycznych.", url: "https://unity-stomatologiczne.vercel.app", screenshot: "unity-stomatologiczne" },
  ],
};

export const jobWork: ProjectGroup = {
  kind: "etat",
  projects: [
    { name: "Adescom VApp", summary: "Front-end aplikacji operatora.", commits: 514 },
    { name: "FlowCRM", summary: "CRM dla biur nieruchomości.", commits: 298 },
    { name: "Wystawka", summary: "Sklep Shoper na Allegro, z magazynem.", commits: 121 },
  ],
};

export const graveyard: Grave[] = [
  { name: "Flint", years: "2026" },
  { name: "Junama", years: "2026" },
  { name: "Restaurant POS", years: "2026" },
  { name: "Loyalty", years: "2026" },
  { name: "Into the Mud", years: "2026" },
  { name: "One Prompt Page", years: "2026" },
  { name: "Coffe News", years: "2026" },
  { name: "Book Tracker", years: "2026" },
  { name: "Job Tracker", years: "2026" },
  { name: "Cookbook", years: "2026" },
  { name: "Potion of Emotion", years: "2026" },
  { name: "Carvibe", years: "2026" },
  { name: "Finpay", years: "2026" },
  { name: "Wpisani", years: "2026" },
  { name: "Interiors", years: "2026" },
  { name: "Plant App", years: "2024–2026" },
  { name: "Conduit", years: "2021–2026" },
  { name: "Movies App", years: "2024" },
  { name: "GPT-3 Website", years: "2024" },
  { name: "Phone Number Form", years: "2024" },
  { name: "Shoping List", years: "2024" },
  { name: "First WordPress App", years: "2024" },
  { name: "Terminal", years: "2024" },
  { name: "Search", years: "2024" },
  { name: "Insurance Consultant", years: "2024" },
  { name: "Lighting", years: "2023" },
  { name: "Power Switch", years: "2023" },
  { name: "Calculator", years: "2023" },
  { name: "Weather App", years: "2022" },
  { name: "Todo List", years: "2022" },
  { name: "Password Validator", years: "2022" },
  { name: "C-F Converter", years: "2022" },
  { name: "Current Day", years: "2022" },
  { name: "Text Modifications", years: "2022" },
  { name: "Image Closing Opening", years: "2022" },
  { name: "Maze", years: "2021" },
];

export const contactLinks = [
  { label: "Mail", href: "mailto:szymon@szymonlaskowski.pl" },
  { label: "GitHub", href: "https://github.com/szymonlaskowski" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/szymon-laskowski-5b866920a/" },
];
