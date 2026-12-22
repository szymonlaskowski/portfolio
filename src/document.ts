import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
import { clientWork, contactLinks, gitStats, graveyard, jobWork, ownWork, softwareThingsWork } from "./content";

const lastCommitDate = execSync("git log -1 --format=%cs").toString().trim();
const MAX_SIZE_PASSES = 10;
const BAR_STEPS = 10;

type Row = {
  kind: string;
  name: string;
  value: string;
  barStep: number;
  summary?: string;
  url?: string;
  dead: boolean;
};

const shippedRows = buildShippedRows();
const graveRows = buildGraveRows();
const allRows = [...shippedRows, ...graveRows];
const mostCommitsInAYear = Math.max(...gitStats.commitsPerYear.map((entry) => entry.commits));

const css = `
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    html {
      background: #000;
      color: #fff;
      font: 11px/1.5 ui-monospace, Menlo, monospace;
      text-transform: lowercase;
    }

    body {
      min-height: 100svh;
      padding: 20px;
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: auto auto auto 1fr auto auto;
      gap: 16px;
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

    .ruler,
    footer {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 4px 16px;
      font-size: 10px;
      letter-spacing: .2em;
      text-transform: uppercase;
    }

    .ruler {
      padding-top: 6px;
      border-top: 1px solid #fff;
    }

    h1 {
      font: 900 12.6vw/.8 "Helvetica Neue", Helvetica, Arial, sans-serif;
      font-stretch: condensed;
      letter-spacing: -.055em;
      text-transform: uppercase;
      white-space: nowrap;
    }

    .numbers {
      display: grid;
      grid-template-columns: repeat(6, minmax(0, 1fr));
      border-top: 1px solid #444;
    }

    .numbers p,
    .years h2 {
      padding: 6px 8px 0 0;
      color: #888;
      font-size: 10px;
      font-weight: 400;
      letter-spacing: .15em;
      text-transform: uppercase;
    }

    .numbers p {
      border-right: 1px solid #222;
    }

    .numbers b {
      display: block;
      color: #fff;
      font: 200 44px/1 "Helvetica Neue", Helvetica, Arial, sans-serif;
      letter-spacing: -.04em;
    }

    .lists {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 620px), 1fr));
      gap: 32px 20px;
    }

    ol {
      list-style: none;
      columns: 300px 2;
      column-gap: 20px;
      column-rule: 1px solid #222;
    }

    .row {
      display: grid;
      grid-template-columns: 3ch 8ch minmax(0, 1fr) 40px 9ch;
      gap: 8px;
      align-items: center;
      break-inside: avoid;
    }

    .row span:nth-child(3) {
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }

    .row span:last-child {
      text-align: right;
    }

    .row i {
      height: 3px;
      background: currentColor;
    }

    .head,
    .dead {
      color: #555;
    }

    .years {
      display: grid;
      grid-template-columns: repeat(6, minmax(0, 1fr));
      gap: 8px;
      border-top: 1px solid #444;
    }

    .years p {
      padding-top: 6px;
      display: grid;
      gap: 4px;
    }

    .years i {
      height: 3px;
      background: #fff;
    }

    footer {
      color: #888;
    }

    footer a {
      color: #fff;
    }

${barWidthRules()}

    @media (max-width: 760px) {
      body {
        padding: 14px;
      }

      h1 {
        font-size: 21vw;
        white-space: normal;
      }

      .numbers,
      .years {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        row-gap: 12px;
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
  <meta name="description" content="Front-end engineer. ${allRows.length} projektów mówi za mnie.">
  <meta property="og:title" content="Szymon Laskowski">
  <meta property="og:description" content="Front-end engineer. ${allRows.length} projektów mówi za mnie.">
  <meta property="og:image" content="https://szymonlaskowski.pl/opengraph-image.png">
  <style>${css}</style>
  <script defer src="https://umami.szymonlaskowski.pl/script.js" data-website-id="07b51f4e-e8b4-44ba-b74d-462e0c8b1f72" data-domains="www.szymonlaskowski.pl"></script>
</head>
<body>

<p class="ruler">
  <span>Front-end engineer</span>
  <span>${gitStats.firstCommit} → ${gitStats.measuredOn}</span>
  <span>Moje projekty mówią za mnie</span>
</p>

<h1>Szymon Laskowski</h1>

<div class="numbers">
  ${numberCell(gitStats.commits, `commitów w ${gitStats.repositories} repo`)}
  ${numberCell(allRows.length, "projektów")}
  ${numberCell(shippedRows.length, "dowiezionych")}
  ${numberCell(graveRows.length, "na cmentarzu")}
  ${numberCell(gitStats.afterMidnightCommits, "commitów po północy")}
  ${numberCell(gzipKilobytes, "kb waży ta strona")}
</div>

<div class="lists">
<ol>
${renderRows(shippedRows, 0, "commity")}
</ol>
<ol start="${shippedRows.length + 1}">
${renderRows(graveRows, shippedRows.length, "lata")}
</ol>
</div>

<section class="years">
  <h2>Commity w roku</h2>
${gitStats.commitsPerYear.map(renderYear).join("\n")}
</section>

<footer>
${contactLinks.map((link) => `  <a href="${link.href}">${link.label}</a>`).join("\n")}
  <span><a href="/zrodlo">źródło</a> ${lastCommitDate}</span>
</footer>

</body>
</html>
`;
}

function buildShippedRows() {
  const groups = [ownWork, softwareThingsWork, clientWork, jobWork];
  let mostCommits = 0;
  for (const group of groups) {
    for (const project of group.projects) {
      mostCommits = Math.max(mostCommits, project.commits ?? 0);
    }
  }

  const rows: Row[] = [];
  for (const group of groups) {
    for (const project of group.projects) {
      const commits = project.commits;
      rows.push({
        kind: group.kind,
        name: project.name,
        value: commits === undefined ? "—" : String(commits),
        barStep: commits === undefined ? 0 : logarithmicBarStep(commits, mostCommits),
        summary: project.summary,
        url: project.url,
        dead: false,
      });
    }
  }
  return rows;
}

function buildGraveRows() {
  const rows: Row[] = [];
  for (const grave of graveyard) {
    rows.push({ kind: "†", name: grave.name, value: grave.years, barStep: 0, dead: true });
  }
  return rows;
}

function logarithmicBarStep(commits: number, mostCommits: number) {
  return Math.round((Math.log(commits + 1) / Math.log(mostCommits + 1)) * BAR_STEPS);
}

function linearBarStep(commits: number, mostCommits: number) {
  return Math.round((commits / mostCommits) * BAR_STEPS);
}

function barWidthRules() {
  const rules: string[] = [];
  for (let step = 0; step <= BAR_STEPS; step++) {
    rules.push(`    .w${step} { width: ${(step / BAR_STEPS) * 100}%; }`);
  }
  return rules.join("\n");
}

function numberCell(value: number | string, label: string) {
  return `<p><b>${value}</b>${label}</p>`;
}

function renderRows(rows: Row[], firstIndex: number, valueLabel: string) {
  const lines = [headRow(valueLabel)];
  for (let offset = 0; offset < rows.length; offset++) {
    lines.push(renderRow(rows[offset], firstIndex + offset));
  }
  return lines.join("\n");
}

function headRow(valueLabel: string) {
  return `  <li class="row head"><span>nr</span><span>typ</span><span>projekt</span><span></span><span>${valueLabel}</span></li>`;
}

function renderRow(row: Row, index: number) {
  const number = String(index + 1).padStart(2, "0");
  const deadClass = row.dead ? " dead" : "";
  const cells = `<span>${number}</span><span>${row.kind}</span><span>${row.name}</span><i class="w${row.barStep}"></i><span>${row.value}</span>`;
  if (row.url === undefined) {
    return `  <li class="row${deadClass}">${cells}</li>`;
  }
  return `  <li><a class="row" href="${row.url}" title="${row.summary}">${cells}</a></li>`;
}

function renderYear(entry: { year: string; commits: number }) {
  const barStep = linearBarStep(entry.commits, mostCommitsInAYear);
  return `  <p><span>${entry.year} <b>${entry.commits}</b></span><i class="w${barStep}"></i></p>`;
}
