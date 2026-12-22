export type Project = {
  name: string;
  summary: string;
  url?: string;
  lines?: number;
  lastChange?: string;
};

export type Grave = {
  name: string;
  years: string;
};

export const portals: Project[] = [
  { name: "Grafeo", summary: "Grafiki i czas pracy dla sieci lokali", url: "https://grafeo.pro", lines: 178490, lastChange: "2026-12-21" },
  { name: "RynkoRadar", summary: "Ceny mieszkań w Polsce na mapie", url: "https://rynkoradar.pl", lines: 51357, lastChange: "2026-12-22" },
  { name: "Co Przeszło", summary: "Ustawy po ludzku. I kto jak głosował", url: "https://coprzeszlo.pl/", lines: 8094, lastChange: "2026-09-21" },
  { name: "Klasykoteka", summary: "Ogłoszenia klasycznych aut", url: "https://www.klasykoteka.pl/", lines: 16686, lastChange: "2026-10-13" },
  { name: "freeresumefrfr", summary: "Kreator CV bez paywalla", url: "https://freeresumefrfr.vercel.app", lines: 13979, lastChange: "2026-09-06" },
  { name: "Who's Delusional", summary: "Wrzucasz kłótnię, obcy głosują", url: "https://whosdelusional.com", lines: 26054, lastChange: "2026-11-06" },
  { name: "Hold the Crown", summary: "Jedna korona. Nosi ją ten, kto zapłacił ostatni", url: "https://holdthecrown.bid", lines: 6455, lastChange: "2026-11-14" },
  { name: "Kalkulator JDG", summary: "Ile zapłacisz ZUS i PIT", url: "https://ilezostanie.com", lines: 4195, lastChange: "2026-06-07" },
];

export const tools: Project[] = [
  { name: "JustTodo", summary: "Lista zadań w pasku menu macOS", url: "https://github.com/szymonlaskowski/justtodo", lines: 581, lastChange: "2026-10-04" },
  { name: "Teammate Bot", summary: "Bot na Teamsie, który zna firmę", url: "https://github.com/szymonlaskowski/teammate-bot", lastChange: "2026-03-22" },
  { name: "Clocky", summary: "Timer pomodoro na desktop", url: "https://github.com/szymonlaskowski/clocky", lines: 1447, lastChange: "2026-01-16" },
  { name: "Otomoto Notifier", summary: "SMS o dobrej ofercie", url: "https://github.com/szymonlaskowski/otomoto-notifier", lastChange: "2025-02-10" },
];

export const inProgress: Project[] = [
  { name: "Flint", summary: "Survival na wielu graczy w Unity", lines: 104655, lastChange: "2026-11-03" },
  { name: "Into the Mud", summary: "Płacisz i wrzucasz to w błoto", lines: 11963, lastChange: "2026-11-14" },
  { name: "One Prompt Page", summary: "Strona budowana płatnymi promptami", lines: 7617, lastChange: "2026-11-14" },
  { name: "Restaurant POS", summary: "Kasa dla restauracji", lines: 15453, lastChange: "2026-10-22" },
  { name: "Loyalty", summary: "Program lojalnościowy", lines: 12922, lastChange: "2026-10-05" },
];

export const clientWork: Project[] = [
  { name: "FlowCRM", summary: "CRM dla biur nieruchomości", url: "https://flowcrm.pl", lines: 19943, lastChange: "2026-12-22" },
  { name: "Wertes", summary: "Sklep BHP na headless WooCommerce", url: "https://wertes.vercel.app", lines: 14048, lastChange: "2026-12-21" },
  { name: "Spounge", summary: "Sklep na WooCommerce", lines: 7442, lastChange: "2026-12-20" },
  { name: "Ernabo", summary: "Strona firmy z komputerem 3D", lines: 5477, lastChange: "2026-12-18" },
  { name: "Finpay", summary: "Karty podarunkowe do galerii handlowych", lines: 20241, lastChange: "2026-12-18" },
  { name: "Somea", summary: "Sklep z kosmetykami z Hiszpanii", url: "https://someacosmetics.pl", lines: 10852, lastChange: "2026-12-15" },
  { name: "Trychomed", summary: "Gabinet trychologiczny", lines: 4330, lastChange: "2026-12-14" },
  { name: "Junama", summary: "WordPress dla marki Junama", lines: 4944, lastChange: "2026-12-09" },
  { name: "Restownia", summary: "Sauny i balie ogrodowe", lines: 20694, lastChange: "2026-11-24" },
  { name: "Wpisani", summary: "Wpis do Bazy Usług Rozwojowych z doradcą", lines: 3117, lastChange: "2026-11-23" },
  { name: "Merkury Gliwice", summary: "Salon łazienek i hurtownia", lines: 2151, lastChange: "2026-11-10" },
  { name: "Aktywni", summary: "Strona stowarzyszenia", lines: 2923, lastChange: "2026-10-30" },
  { name: "Wystawka", summary: "Sklep Shoper na Allegro, z magazynem", lines: 9261, lastChange: "2026-10-28" },
  { name: "Adescom VApp", summary: "Front-end aplikacji operatora", lines: 13848, lastChange: "2026-09-30" },
  { name: "Unity Stomatologiczne", summary: "Montaż unitów dentystycznych", url: "https://unity-stomatologiczne.vercel.app", lastChange: "2026-01-05" },
  { name: "Discidius", summary: "Analiza rozmów dla call center", url: "https://discidius.com/", lines: 960, lastChange: "2025-12-19" },
  { name: "NoviaMed", summary: "Przychodnia", url: "https://noviamed.com.pl", lines: 1229, lastChange: "2025-12-17" },
  { name: "Paczki Mikołajkowe", summary: "Gotowe paczki dla przedszkoli i szkół", url: "https://paczkimikolajkowe.pl", lines: 588, lastChange: "2025-12-08" },
  { name: "Clinex", summary: "Środki czystości", url: "https://clinex.com.pl", lastChange: "2025-03-13" },
  { name: "Avantpage", summary: "Tłumaczenia dla branż regulowanych", url: "https://avantpage.com", lines: 1050, lastChange: "2024-12-19" },
  { name: "Eticod", summary: "Producent etykiet", url: "https://eticod.pl", lines: 13885, lastChange: "2024-10-03" },
  { name: "Bielsko-Biała", summary: "Portal miasta", url: "https://bielsko-biala.pl/" },
  { name: "RCKiK Katowice", summary: "Centrum krwiodawstwa", url: "https://rckik-katowice.pl" },
  { name: "Mateusz Socha", summary: "Strona komika. Bilety i nagrania", url: "https://mateuszsocha.com/" },
];

export const graveyard: Grave[] = [
  { name: "Plant App", years: "2024–2026" },
  { name: "Conduit", years: "2021–2026" },
  { name: "Book Tracker", years: "2026" },
  { name: "Coffe News", years: "2026" },
  { name: "Interiors", years: "2026" },
  { name: "Shoping List", years: "2024" },
  { name: "First WordPress App", years: "2024" },
  { name: "Terminal", years: "2024" },
  { name: "Search", years: "2024" },
  { name: "Insurance Consultant", years: "2024" },
  { name: "Movies App", years: "2024" },
  { name: "GPT-3 Website", years: "2024" },
  { name: "Phone Number Form", years: "2024" },
  { name: "Lighting", years: "2023–2024" },
  { name: "Power Switch", years: "2023–2024" },
  { name: "Calculator", years: "2023–2024" },
  { name: "Weather App", years: "2022–2024" },
  { name: "Todo List", years: "2022–2024" },
  { name: "Password Validator", years: "2022–2024" },
  { name: "C-F Converter", years: "2022–2024" },
  { name: "Current Day", years: "2022–2024" },
  { name: "Text Modifications", years: "2022–2024" },
  { name: "Image Closing Opening", years: "2022–2024" },
  { name: "Maze", years: "2021–2024" },
];

export const contactLinks = [
  { label: "Mail", href: "mailto:szymon@szymonlaskowski.pl" },
  { label: "GitHub", href: "https://github.com/szymonlaskowski" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/szymon-laskowski-5b866920a/" },
];
