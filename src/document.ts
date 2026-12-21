import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
import { contactLinks, gitStats, graveyard, shipped } from "./content";

const lastCommitDate = execSync("git log -1 --format=%cs").toString().trim();
const MAX_SIZE_PASSES = 10;
const WALL_COLUMNS = 4;
const MIN_ROW_HEIGHT = 34;

type Cell = {
  title: string;
  detail: string;
  url?: string;
  kind: "label" | "stat" | "entry";
};

let shippedCount = 0;
for (const group of shipped) {
  shippedCount += group.projects.length;
}
const totalCount = shippedCount + graveyard.length;

const wallCellCount = buildWall("0").length;
const wallRows = Math.ceil(wallCellCount / WALL_COLUMNS);

const css = `
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    html {
      background: #000;
      color: #777;
      font: 11px/1.3 ui-monospace, Menlo, monospace;
    }

    body {
      padding: 20px;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    .wall {
      height: calc(100svh - 40px);
      min-height: ${wallRows * MIN_ROW_HEIGHT}px;
      display: grid;
      grid-auto-flow: column;
      grid-template-columns: repeat(${WALL_COLUMNS}, minmax(0, 1fr));
      grid-template-rows: repeat(${wallRows}, 1fr);
      gap: 0 32px;
    }

    .cell {
      min-width: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .cell b,
    .cell span {
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }

    .cell b {
      color: #bbb;
    }

    .label {
      justify-content: flex-end;
      color: #fff;
      font-size: 10px;
      font-weight: 400;
      text-transform: uppercase;
      letter-spacing: .12em;
    }

    .stat b {
      color: #fff;
      font: 900 18px/1 "Helvetica Neue", Helvetica, Arial, sans-serif;
      font-stretch: condensed;
    }

    a.cell:hover,
    a.cell:focus-visible {
      background: #fff;
      color: #000;
      outline: 0;
    }

    a.cell:hover b,
    a.cell:focus-visible b {
      color: #000;
    }

    .name {
      position: fixed;
      inset: 0;
      display: grid;
      place-content: center;
      text-align: center;
      color: #fff;
      mix-blend-mode: difference;
      pointer-events: none;
    }

    h1 {
      font: 900 20vw/.78 "Helvetica Neue", Helvetica, Arial, sans-serif;
      font-stretch: condensed;
      text-transform: uppercase;
      letter-spacing: -.04em;
    }

    .tally {
      margin-top: 24px;
      padding: 0 20px;
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: .08em;
    }

    @media (max-width: 900px) {
      .wall {
        height: auto;
        min-height: 0;
        grid-auto-flow: row;
        grid-template-columns: minmax(0, 1fr);
        grid-template-rows: none;
      }

      .cell {
        padding: 5px 0;
      }

      .label {
        padding-top: 32px;
      }

      h1 {
        font-size: 17vw;
      }
    }
  `;

export const styleHash = createHash("sha256").update(css).digest("base64");

export function renderDocument() {
  let gzipKilobytes = "0";
  for (let pass = 0; pass < MAX_SIZE_PASSES; pass++) {
    const html = renderDocumentWithSize(gzipKilobytes);
    const measuredKilobytes = (gzipSync(html).length / 1024).toLocaleString("pl-PL", { maximumFractionDigits: 1 });
    if (measuredKilobytes === gzipKilobytes) {
      return html;
    }
    gzipKilobytes = measuredKilobytes;
  }
  throw new Error(`Page size did not settle after ${MAX_SIZE_PASSES} passes`);
}

function renderDocumentWithSize(gzipKilobytes: string) {
  return `<!-- Cześć. Tak, to specjalnie. -->
<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <base target="_blank">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <title>Szymon Laskowski</title>
  <meta name="description" content="Front-end engineer. ${totalCount} projektów mówi za mnie.">
  <meta property="og:title" content="Szymon Laskowski">
  <meta property="og:description" content="Front-end engineer. ${totalCount} projektów mówi za mnie.">
  <meta property="og:image" content="https://szymonlaskowski.pl/opengraph-image.png">
  <style>${css}</style>
  <script defer src="https://umami.szymonlaskowski.pl/script.js" data-website-id="07b51f4e-e8b4-44ba-b74d-462e0c8b1f72" data-domains="www.szymonlaskowski.pl"></script>
</head>
<body>

<main class="wall">
${buildWall(gzipKilobytes).map(renderCell).join("\n")}
</main>

<header class="name">
  <h1>Szymon<br>Laskowski</h1>
  <p class="tally">${totalCount} projektów · ${shippedCount} dowiezionych · ${graveyard.length} na cmentarzu</p>
</header>

</body>
</html>
`;
}

function buildWall(gzipKilobytes: string) {
  const cells: Cell[] = [
    { kind: "label", title: `Statystyki z gita, stan na ${gitStats.measuredOn}`, detail: "" },
    { kind: "stat", title: formatNumber(gitStats.commits), detail: `commitów od ${gitStats.firstCommit}` },
    { kind: "stat", title: formatNumber(gitStats.repositories), detail: "repozytoriów" },
    { kind: "stat", title: formatNumber(gitStats.activeDays), detail: "dni z commitem" },
    { kind: "stat", title: formatNumber(gitStats.busiestDayCommits), detail: "commitów jednego dnia, rekord" },
    { kind: "stat", title: formatNumber(gitStats.afterMidnightCommits), detail: "commitów po północy" },
    { kind: "stat", title: formatNumber(gitStats.weekendCommits), detail: "commitów w weekendy" },
    { kind: "stat", title: `${gzipKilobytes} KB`, detail: "waży ta strona, bez obrazków i fontów" },
  ];

  for (const group of shipped) {
    cells.push({ kind: "label", title: `${group.label} ${group.projects.length}`, detail: "" });
    for (const project of group.projects) {
      const commits = project.commits === undefined ? "" : ` · ${formatNumber(project.commits)}`;
      cells.push({ kind: "entry", title: `${project.name}${commits}`, detail: project.summary, url: project.url });
    }
  }

  cells.push({ kind: "label", title: `Cmentarz ${graveyard.length}`, detail: "" });
  for (const grave of graveyard) {
    cells.push({ kind: "entry", title: `† ${grave.name}`, detail: grave.years });
  }

  cells.push({ kind: "label", title: "Kontakt", detail: "" });
  for (const link of contactLinks) {
    cells.push({ kind: "entry", title: link.label, detail: link.href.replace("mailto:", "").replace("https://", ""), url: link.href });
  }
  cells.push({ kind: "entry", title: "Źródło", detail: `wersja z ${lastCommitDate}`, url: "/zrodlo" });

  return cells;
}

function renderCell(cell: Cell) {
  if (cell.kind === "label") {
    return `  <h2 class="cell label">${cell.title}</h2>`;
  }
  const content = `<b>${cell.title}</b><span>${cell.detail}</span>`;
  if (cell.url === undefined) {
    return `  <p class="cell ${cell.kind}">${content}</p>`;
  }
  return `  <a class="cell ${cell.kind}" href="${cell.url}">${content}</a>`;
}

function formatNumber(value: number) {
  return value.toLocaleString("pl-PL");
}
