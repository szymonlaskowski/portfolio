import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
import { contactLinks, gitStats, graveyard, shipped } from "./content";
import type { Grave, Project, ProjectGroup } from "./content";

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

    body {
      padding: 20px;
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

    h1,
    h2,
    .stat b,
    footer nav {
      font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
      font-weight: 900;
      font-stretch: condensed;
      text-transform: uppercase;
    }

    .cover {
      min-height: calc(100svh - 40px);
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-template-rows: auto 1fr auto;
      grid-template-areas:
        "commits days"
        "title title"
        "nights weight";
      gap: 24px;
    }

    .title {
      grid-area: title;
      align-self: center;
      text-align: center;
    }

    h1 {
      font-size: 20vw;
      line-height: .78;
      letter-spacing: -.04em;
    }

    .tally {
      margin-top: 24px;
      font-size: 14px;
      text-transform: uppercase;
      letter-spacing: .08em;
    }

    .stat b {
      display: block;
      font-size: 56px;
      line-height: .9;
      letter-spacing: -.02em;
    }

    .stat span {
      color: #888;
    }

    .commits {
      grid-area: commits;
    }

    .days {
      grid-area: days;
    }

    .nights {
      grid-area: nights;
    }

    .weight {
      grid-area: weight;
    }

    .days,
    .weight {
      text-align: right;
    }

    .nights,
    .weight {
      align-self: end;
    }

    h2 {
      margin: 120px 0 24px;
      font-size: 20vw;
      line-height: .78;
      letter-spacing: -.04em;
    }

    h2 sup {
      font: 14px ui-monospace, Menlo, monospace;
      vertical-align: top;
    }

    .groups {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 48px 40px;
    }

    h3 {
      margin-bottom: 8px;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: .12em;
    }

    .row {
      display: flex;
      gap: 12px;
      padding: 5px 0;
      border-top: 1px solid #333;
      white-space: nowrap;
    }

    .row b {
      font: 700 15px/1.2 "Helvetica Neue", Helvetica, Arial, sans-serif;
    }

    .summary {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      align-self: center;
      color: #888;
    }

    .commits-count {
      align-self: center;
      color: #888;
    }

    a.row:hover span,
    a.row:focus-visible span {
      color: #000;
    }

    .graves {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
      gap: 24px 12px;
      padding-bottom: 12px;
      border-bottom: 1px solid #555;
      list-style: none;
    }

    .graves li {
      aspect-ratio: 3 / 4;
      padding: 12px 8px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 6px;
      border: 1px solid #555;
      border-radius: 60px 60px 0 0;
      color: #777;
      text-align: center;
    }

    .graves li::before {
      content: "\\2020";
      font-size: 20px;
    }

    .graves b {
      font: 700 13px/1.1 "Helvetica Neue", Helvetica, Arial, sans-serif;
      color: #aaa;
    }

    footer {
      margin-top: 120px;
    }

    footer nav {
      display: flex;
      flex-wrap: wrap;
      gap: 0 4vw;
      font-size: 12vw;
      line-height: .85;
      letter-spacing: -.03em;
    }

    .colophon {
      margin-top: 24px;
      color: #888;
    }

    .colophon a {
      color: #fff;
      text-decoration: underline;
    }

    @media (max-width: 760px) {
      body {
        padding: 14px;
      }

      .cover {
        grid-template-rows: 1fr auto auto;
        grid-template-areas:
          "title title"
          "commits days"
          "nights weight";
      }

      h1,
      h2 {
        font-size: 18.5vw;
      }

      .stat b {
        font-size: 36px;
      }

      .groups {
        grid-template-columns: minmax(0, 1fr);
      }

      .graves {
        grid-template-columns: repeat(auto-fill, minmax(84px, 1fr));
      }

      footer nav {
        font-size: 18vw;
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
  let shippedCount = 0;
  for (const group of shipped) {
    shippedCount += group.projects.length;
  }
  const totalCount = shippedCount + graveyard.length;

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

<header class="cover">
  <div class="title">
    <h1>Szymon<br>Laskowski</h1>
    <p class="tally">${totalCount} projektów · ${shippedCount} dowiezionych · ${graveyard.length} na cmentarzu</p>
  </div>
  ${stat("commits", formatNumber(gitStats.commits), `commitów w ${gitStats.repositories} repo od ${gitStats.firstCommit}`)}
  ${stat("days", formatNumber(gitStats.activeDays), `dni z commitem, rekord ${gitStats.busiestDayCommits} jednego dnia`)}
  ${stat("nights", formatNumber(gitStats.afterMidnightCommits), `commitów po północy, ${formatNumber(gitStats.weekendCommits)} w weekendy`)}
  ${stat("weight", `${gzipKilobytes} KB`, "waży ta strona po kompresji, bez obrazków, fontów i cookies")}
</header>

<main>
  <section>
    <h2>Dowiezione<sup>${shippedCount}</sup></h2>
    <div class="groups">
${shipped.map(projectGroup).join("\n")}
    </div>
  </section>

  <section>
    <h2>Cmentarz<sup>${graveyard.length}</sup></h2>
    <ul class="graves">
${graveyard.map(grave).join("\n")}
    </ul>
  </section>
</main>

<footer>
  <nav>
${contactLinks.map((link) => `    <a href="${link.href}">${link.label}</a>`).join("\n")}
  </nav>
  <p class="colophon">Statystyki z lokalnych repozytoriów, stan na ${gitStats.measuredOn} · strona z ${lastCommitDate} · <a href="/zrodlo">źródło</a></p>
</footer>

</body>
</html>
`;
}

function formatNumber(value: number) {
  return value.toLocaleString("pl-PL");
}

function stat(area: string, value: string, label: string) {
  return `<p class="stat ${area}"><b>${value}</b><span>${label}</span></p>`;
}

function projectGroup(group: ProjectGroup) {
  return `      <div>
        <h3>${group.label} ${group.projects.length}</h3>
${group.projects.map(projectRow).join("\n")}
      </div>`;
}

function projectRow(project: Project) {
  const commits = project.commits === undefined ? "" : formatNumber(project.commits);
  const content = `<b>${project.name}</b><span class="summary">${project.summary}</span><span class="commits-count">${commits}</span>`;
  if (project.url === undefined) {
    return `        <div class="row">${content}</div>`;
  }
  return `        <a class="row" href="${project.url}">${content}</a>`;
}

function grave(entry: Grave) {
  return `      <li><b>${entry.name}</b><span>${entry.years}</span></li>`;
}
