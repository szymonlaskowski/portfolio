import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
import {
  aboutParagraphs,
  archivedRepos,
  businessSites,
  commercialWork,
  contactLinks,
  experiments,
  projects,
} from "./content";
import type { Work } from "./content";

const lastCommitDate = execSync("git log -1 --format=%cs").toString().trim();
const MAX_SIZE_PASSES = 10;
const GITHUB_URL = "https://github.com/szymonlaskowski";

const css = `
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    html {
      background: #000;
      color: #fff;
      font: 12px/1.35 ui-monospace, Menlo, monospace;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    a:hover,
    a:focus-visible {
      background: #fff;
      color: #000;
      outline: 0;
    }

    body {
      min-height: 100svh;
      padding: 20px;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      grid-template-rows: auto 1fr auto;
      grid-template-areas:
        "products business clients"
        "name name name"
        "tools archive contact";
      gap: 24px 40px;
    }

    header {
      grid-area: name;
      align-self: center;
      padding: 48px 0;
      text-align: center;
    }

    h1 {
      font: 700 11.5vw/.8 Helvetica, Arial, sans-serif;
      letter-spacing: -.065em;
      white-space: nowrap;
    }

    .tally {
      margin-top: 20px;
      text-transform: uppercase;
      letter-spacing: .12em;
    }

    .about {
      margin-top: 6px;
      color: #888;
    }

    section {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 4px;
    }

    .products {
      grid-area: products;
    }

    .business {
      grid-area: business;
    }

    .clients {
      grid-area: clients;
    }

    .tools {
      grid-area: tools;
    }

    .archive {
      grid-area: archive;
    }

    .contact {
      grid-area: contact;
    }

    .business,
    .archive {
      align-items: center;
      text-align: center;
    }

    .clients,
    .contact {
      align-items: flex-end;
      text-align: right;
    }

    .tools,
    .archive,
    .contact {
      justify-content: flex-end;
    }

    h2 {
      margin-bottom: 6px;
      font-size: 10px;
      font-weight: 400;
      text-transform: uppercase;
      letter-spacing: .12em;
      color: #888;
    }

    .summary {
      color: #888;
    }

    a:hover .summary,
    a:focus-visible .summary {
      color: #000;
    }

    .archive p {
      max-width: 60ch;
      color: #555;
    }

    .archive a {
      color: #888;
      white-space: nowrap;
    }

    .colophon {
      margin-top: 12px;
      color: #888;
    }

    .colophon a {
      color: #fff;
      text-decoration: underline;
    }

    @media (max-width: 900px) {
      body {
        grid-template-columns: minmax(0, 1fr);
        grid-template-rows: auto;
        grid-template-areas: "name" "products" "business" "clients" "tools" "archive" "contact";
        gap: 40px;
      }

      header {
        padding: 30vh 0;
      }

      h1 {
        font-size: 17vw;
        white-space: normal;
      }

      section,
      .business,
      .archive,
      .clients,
      .contact {
        align-items: flex-start;
        text-align: left;
      }
    }
  `;

export const styleHash = createHash("sha256").update(css).digest("base64");

export function renderDocument() {
  let gzipBytes = 0;
  for (let pass = 0; pass < MAX_SIZE_PASSES; pass++) {
    const html = renderDocumentWithSize(gzipBytes);
    const measuredBytes = gzipSync(html).length;
    if (measuredBytes === gzipBytes) {
      return html;
    }
    gzipBytes = measuredBytes;
  }
  throw new Error(`Page size did not settle after ${MAX_SIZE_PASSES} passes`);
}

function renderDocumentWithSize(gzipBytes: number) {
  const projectCount =
    projects.length + businessSites.length + commercialWork.length + experiments.length + archivedRepos.length;

  return `<!-- Cześć. Tak, to specjalnie. -->
<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <base target="_blank">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <title>Szymon Laskowski</title>
  <meta name="description" content="Front-end engineer. Moje projekty mówią za mnie.">
  <meta property="og:title" content="Szymon Laskowski">
  <meta property="og:description" content="Front-end engineer. Moje projekty mówią za mnie.">
  <meta property="og:image" content="https://szymonlaskowski.pl/opengraph-image.png">
  <style>${css}</style>
  <script defer src="https://umami.szymonlaskowski.pl/script.js" data-website-id="07b51f4e-e8b4-44ba-b74d-462e0c8b1f72" data-domains="www.szymonlaskowski.pl"></script>
</head>
<body>

<header>
  <h1>Szymon Laskowski</h1>
  <p class="tally">Projekty: ${projectCount} · Strona: ${gzipBytes} B</p>
  <p class="about">${aboutParagraphs.join(" ")}</p>
</header>

${workGroup("Portale", projects, "products")}
${workGroup("Firmy", businessSites, "business")}
${workGroup("Komercyjne", commercialWork, "clients")}
${workGroup("Narzędzia", experiments, "tools")}

<section class="archive">
  <h2>Archiwum ${countLabel(archivedRepos.length)}</h2>
  <p>${archivedRepos.map((repo) => `<a href="${GITHUB_URL}/${repo}">${repo}</a>`).join(" / ")}</p>
</section>

<section class="contact">
  <h2>Kontakt</h2>
${contactLinks.map((link) => `  <a href="${link.href}">${link.label}</a>`).join("\n")}
  <p class="colophon">${lastCommitDate} · <a href="/zrodlo">źródło</a></p>
</section>

</body>
</html>
`;
}

function countLabel(count: number) {
  return String(count).padStart(2, "0");
}

function workGroup(label: string, works: Work[], area: "products" | "business" | "clients" | "tools") {
  const links = works.map((work) => {
    return `  <a href="${work.url}">${work.name} <span class="summary">${work.summary}</span></a>`;
  });
  return `<section class="${area}">
  <h2>${label} ${countLabel(works.length)}</h2>
${links.join("\n")}
</section>`;
}
