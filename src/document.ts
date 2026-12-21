import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
import { aboutParagraphs, commercialWork, contactLinks, experiments, projects } from "./content";
import type { Work } from "./content";

const lastCommitDate = execSync("git log -1 --format=%cs").toString().trim();
const MAX_SIZE_PASSES = 10;
const AXIS_LABELS = ["A", "B", "C", "D", "E"];

const css = `
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    html {
      background: #000;
      color: #fff;
      font: 13px/1.35 ui-monospace, Menlo, monospace;
    }

    body {
      max-width: 1440px;
      margin: 0 auto;
      padding: 20px 20px 48px;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    a:focus-visible {
      outline: 2px solid #fff;
      outline-offset: -8px;
    }

    h1 {
      font: 700 9vw/.8 Helvetica, Arial, sans-serif;
      letter-spacing: -.06em;
      margin-left: -.04em;
    }

    .drawing {
      margin: 16px 0 48px;
      text-transform: uppercase;
      letter-spacing: .08em;
      font-size: 11px;
    }

    .dimension {
      position: relative;
      height: 24px;
      border-bottom: 1px solid #fff;
    }

    .dimension span {
      position: absolute;
      left: 50%;
      bottom: 0;
      transform: translate(-50%, 50%);
      padding: 0 10px;
      background: #000;
    }

    .dimension::before,
    .dimension::after {
      content: "";
      position: absolute;
      bottom: -7px;
      width: 1px;
      height: 14px;
      background: #fff;
      transform: rotate(45deg);
    }

    .dimension::before {
      left: 0;
    }

    .dimension::after {
      right: 0;
    }

    .axes {
      display: flex;
      justify-content: space-between;
      margin: 24px -11px 0;
      list-style: none;
    }

    .axes li {
      position: relative;
      display: grid;
      place-items: center;
      width: 22px;
      height: 22px;
      margin-bottom: 16px;
      border: 1px solid #fff;
      border-radius: 50%;
      font-size: 10px;
    }

    .axes li::after {
      content: "";
      position: absolute;
      top: 100%;
      left: 10px;
      width: 1px;
      height: 16px;
      background: #fff;
    }

    .plan {
      display: grid;
      grid-template-columns: repeat(12, minmax(0, 1fr));
      gap: 3px;
      border: 6px solid #fff;
      background: #fff;
    }

    .room {
      position: relative;
      grid-column: span 3;
      min-height: 150px;
      padding: 12px 12px 48px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 6px;
      background: #000;
      font-style: normal;
    }

    .room > * {
      background: #000;
    }

    .room::before {
      content: "";
      position: absolute;
      right: 24px;
      bottom: -3px;
      width: 36px;
      height: 3px;
      background: #000;
    }

    .room::after {
      content: "";
      position: absolute;
      right: 24px;
      bottom: 0;
      width: 36px;
      height: 36px;
      border: 1px solid;
      border-bottom: 0;
      border-color: #666 #fff #666 #666;
      border-top-left-radius: 100%;
    }

    a.room:hover,
    a.room:focus-visible {
      background: repeating-linear-gradient(-45deg, #fff 0 1px, #000 1px 9px);
    }

    .tag {
      padding: 1px 5px;
      border: 1px solid #fff;
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: .08em;
    }

    .room h2 {
      margin-top: auto;
      font: 700 22px/.95 Helvetica, Arial, sans-serif;
      letter-spacing: -.03em;
    }

    .spec {
      color: #999;
      font-size: 11px;
    }

    .hall {
      grid-column: span 7;
      grid-row: span 2;
      min-height: 64vh;
    }

    .hall h2 {
      font-size: 8vw;
      letter-spacing: -.06em;
    }

    .wing {
      grid-column: span 5;
    }

    .wing h2 {
      font-size: 4vw;
      letter-spacing: -.05em;
    }

    .office {
      grid-column: span 4;
    }

    .entry {
      grid-column: span 12;
      min-height: 0;
      padding: 20px 96px 28px 12px;
      flex-direction: row;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 8px 40px;
    }

    .entry a {
      font: 700 5vw/1 Helvetica, Arial, sans-serif;
      letter-spacing: -.05em;
    }

    .entry a:hover {
      text-decoration: underline;
      text-decoration-thickness: 3px;
    }

    .entry::before {
      bottom: -6px;
      width: 48px;
      height: 6px;
    }

    .entry::after {
      width: 48px;
      height: 48px;
    }

    .threshold {
      margin-top: 8px;
      padding-right: 48px;
      text-align: right;
      text-transform: uppercase;
      letter-spacing: .08em;
      font-size: 11px;
    }

    footer {
      display: grid;
      grid-template-columns: 1fr minmax(0, 460px);
      align-items: end;
      gap: 32px;
      margin-top: 64px;
    }

    .notes {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .notes p {
      max-width: 46ch;
    }

    .sheet-data {
      display: grid;
      grid-template-columns: max-content 1fr;
      border: 1px solid #fff;
    }

    .sheet-data dt,
    .sheet-data dd {
      padding: 6px 8px;
      border-bottom: 1px solid #fff;
    }

    .sheet-data dt {
      border-right: 1px solid #fff;
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: .08em;
    }

    .sheet-data :nth-last-child(-n + 2) {
      border-bottom: 0;
    }

    .sheet-data .weight {
      font: 700 28px/1 Helvetica, Arial, sans-serif;
      letter-spacing: -.04em;
    }

    .sheet-data a {
      text-decoration: underline;
    }

    @media (max-width: 760px) {
      body {
        padding: 16px 14px 40px;
      }

      h1 {
        font-size: 17vw;
      }

      .room,
      .hall,
      .wing,
      .office {
        grid-column: span 12;
      }

      .studio {
        grid-column: span 6;
      }

      .hall {
        grid-row: auto;
        min-height: 52vh;
      }

      .hall h2 {
        font-size: 16vw;
      }

      .wing h2 {
        font-size: 10vw;
      }

      .entry a {
        font-size: 11vw;
      }

      footer {
        grid-template-columns: 1fr;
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
  const rooms = [
    ...projects.map((project, index) => {
      const kind = index === 0 ? "hall" : "wing";
      return roomCell(project, `${roomNumber(index)} · projekt · ${project.year}`, kind);
    }),
    ...commercialWork.map((work, index) => {
      return roomCell(work, `${roomNumber(projects.length + index)} · zlecenie`, "office");
    }),
    ...experiments.map((work, index) => {
      const number = roomNumber(projects.length + commercialWork.length + index);
      return roomCell(work, `${number} · po godzinach`, "studio");
    }),
  ];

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
  <h1>Szymon<br>Laskowski</h1>
  <p class="drawing">Front-end engineer · rzut parteru · skala 1:1</p>
  <p class="dimension"><span>${gzipBytes} B</span></p>
  <ol class="axes" aria-hidden="true">
${AXIS_LABELS.map((label) => `    <li>${label}</li>`).join("\n")}
  </ol>
</header>

<main class="plan">
${rooms.join("\n")}
  <address class="room entry">
${contactLinks.map((link) => `    <a href="${link.href}">${link.label}</a>`).join("\n")}
  </address>
</main>
<p class="threshold" aria-hidden="true">wejście ↑</p>

<footer>
  <div class="notes">
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="none" stroke="#fff"/><path d="M20 4 27 30 20 25 13 30Z" fill="#fff"/></svg>
${aboutParagraphs.map((paragraph) => `    <p>${paragraph}</p>`).join("\n")}
  </div>
  <dl class="sheet-data">
    <dt>Projektant</dt><dd>Szymon Laskowski</dd>
    <dt>Rysunek</dt><dd>Rzut parteru</dd>
    <dt>Skala</dt><dd>1:1</dd>
    <dt>Waga</dt><dd><span class="weight">${gzipBytes} B</span> gzip, cała strona</dd>
    <dt>Uwagi</dt><dd>Bez cookies. Bez fontów. Bez przepraszania.</dd>
    <dt>Data</dt><dd>${lastCommitDate}</dd>
    <dt>Arkusz</dt><dd>01/01</dd>
    <dt>Źródło</dt><dd><a href="/zrodlo">pokaż</a></dd>
  </dl>
</footer>

</body>
</html>
`;
}

function roomNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}

function roomCell(work: Work, tag: string, kind: "hall" | "wing" | "office" | "studio") {
  return `  <a class="room ${kind}" href="${work.url}">
    <span class="tag">${tag}</span>
    <h2>${work.name}</h2>
    <p>${work.summary}</p>
    <p class="spec">${work.stack.join(" · ")}</p>
  </a>`;
}
