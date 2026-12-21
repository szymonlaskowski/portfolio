import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
import { aboutParagraphs, commercialWork, contactLinks, experiments, projects } from "./content";
import type { Work } from "./content";

const lastCommitDate = execSync("git log -1 --format=%cs").toString().trim();
const MAX_SIZE_PASSES = 10;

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
      grid-template-columns: 1fr 1fr;
      grid-template-rows: auto 1fr auto;
      grid-template-areas:
        "products clients"
        "name name"
        "tools contact";
      gap: 24px;
    }

    header {
      grid-area: name;
      align-self: center;
      text-align: center;
    }

    h1 {
      font: 700 11.5vw/.8 Helvetica, Arial, sans-serif;
      letter-spacing: -.065em;
      white-space: nowrap;
    }

    header p {
      margin-top: 18px;
      color: #888;
    }

    section {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .products {
      grid-area: products;
    }

    .clients {
      grid-area: clients;
    }

    .tools {
      grid-area: tools;
    }

    .contact {
      grid-area: contact;
    }

    .clients,
    .contact {
      align-items: flex-end;
      text-align: right;
    }

    .tools,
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

    section a {
      display: block;
      max-width: 40ch;
    }

    section a span {
      display: block;
      color: #888;
    }

    section a:hover span,
    section a:focus-visible span {
      color: #000;
    }

    .weight {
      margin-top: 12px;
      color: #888;
    }

    .weight a {
      display: inline;
      color: #fff;
      text-decoration: underline;
    }

    @media (max-width: 760px) {
      body {
        grid-template-columns: 1fr;
        grid-template-rows: auto;
        grid-template-areas: "name" "products" "clients" "tools" "contact";
        gap: 40px;
      }

      header {
        padding: 30vh 0;
      }

      h1 {
        font-size: 17vw;
        white-space: normal;
      }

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
  <p>${aboutParagraphs.join(" ")}</p>
</header>

${workGroup("Portale", projects, "products")}
${workGroup("Komercyjne", commercialWork, "clients")}
${workGroup("Narzędzia", experiments, "tools")}

<section class="contact">
  <h2>Kontakt</h2>
${contactLinks.map((link) => `  <a href="${link.href}">${link.label}</a>`).join("\n")}
  <p class="weight">${gzipBytes} B gzip, cała strona · ${lastCommitDate} · <a href="/zrodlo">źródło</a></p>
</section>

</body>
</html>
`;
}

function workGroup(label: string, works: Work[], area: "products" | "clients" | "tools") {
  const count = String(works.length).padStart(2, "0");
  const links = works.map((work) => `  <a href="${work.url}">${work.name}<span>${work.summary}</span></a>`);
  return `<section class="${area}">
  <h2>${label} ${count}</h2>
${links.join("\n")}
</section>`;
}
