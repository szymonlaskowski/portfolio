import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
import { clientWork, contactLinks, gitStats, graveyard, jobWork, ownWork, softwareThingsWork } from "./content";
import type { ProjectGroup } from "./content";

const lastCommitDate = execSync("git log -1 --format=%cs").toString().trim();
const MAX_SIZE_PASSES = 10;

type Line = {
  kind?: "project" | "grave";
  text: string;
  note?: string;
  hint?: string;
  url?: string;
};

type Block = {
  label: string;
  lines: Line[];
};

const shippedGroups = [ownWork, softwareThingsWork, clientWork, jobWork];
let shippedCount = 0;
for (const group of shippedGroups) {
  shippedCount += group.projects.length;
}
const totalCount = shippedCount + graveyard.length;

const css = `
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    html {
      background: #000;
      color: #fff;
      font: 12px/1.5 ui-monospace, Menlo, monospace;
      text-transform: lowercase;
    }

    body {
      counter-reset: project;
      min-height: 100svh;
      padding: 16px;
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 32px;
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

    .column {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 32px;
    }

    .column:nth-child(n + 3) {
      text-align: right;
    }

    section a,
    section p {
      display: block;
      width: fit-content;
    }

    .column:nth-child(n + 3) a,
    .column:nth-child(n + 3) p {
      margin-left: auto;
    }

    h2,
    .note {
      color: #777;
      font-weight: 400;
      font-size: inherit;
    }

    .project::before,
    .grave::before {
      counter-increment: project;
      content: counter(project, decimal-leading-zero) "  ";
      white-space: pre;
      color: #444;
    }

    .grave,
    .grave .note {
      color: #555;
    }

    a:hover .note,
    a:focus-visible .note,
    a:hover::before,
    a:focus-visible::before {
      color: #000;
    }

    .name {
      position: fixed;
      inset: 0;
      display: grid;
      place-content: center;
      text-align: center;
      text-transform: none;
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
      margin-top: 28px;
      padding: 0 16px;
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: .3em;
    }

    @media (max-width: 900px) {
      body {
        grid-template-columns: minmax(0, 1fr);
        gap: 32px;
      }

      .column:nth-child(n + 3) {
        text-align: left;
      }

      .column:nth-child(n + 3) a,
      .column:nth-child(n + 3) p {
        margin-left: 0;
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
  const columns: Block[][] = [
    [statsBlock(gzipKilobytes), groupBlock(ownWork)],
    [groupBlock(softwareThingsWork), groupBlock(jobWork)],
    [groupBlock(clientWork), contactBlock()],
    [graveyardBlock()],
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
  <meta name="description" content="Front-end engineer. ${totalCount} projektów mówi za mnie.">
  <meta property="og:title" content="Szymon Laskowski">
  <meta property="og:description" content="Front-end engineer. ${totalCount} projektów mówi za mnie.">
  <meta property="og:image" content="https://szymonlaskowski.pl/opengraph-image.png">
  <style>${css}</style>
  <script defer src="https://umami.szymonlaskowski.pl/script.js" data-website-id="07b51f4e-e8b4-44ba-b74d-462e0c8b1f72" data-domains="www.szymonlaskowski.pl"></script>
</head>
<body>

${columns.map(renderColumn).join("\n")}

<header class="name">
  <h1>Szymon<br>Laskowski</h1>
  <p class="tally">Moje projekty mówią za mnie</p>
</header>

</body>
</html>
`;
}

function statsBlock(gzipKilobytes: string): Block {
  return {
    label: `git, stan na ${gitStats.measuredOn}`,
    lines: [
      { text: `${totalCount} projektów` },
      { text: `${shippedCount} dowiezionych` },
      { text: `${graveyard.length} na cmentarzu` },
      { text: `${gitStats.commits} commitów`, note: `od ${gitStats.firstCommit}` },
      { text: `${gitStats.repositories} repozytoriów` },
      { text: `${gitStats.activeDays} dni z commitem` },
      { text: `${gitStats.busiestDayCommits} commitów`, note: "rekord dnia" },
      { text: `${gitStats.afterMidnightCommits} commitów`, note: "po północy" },
      { text: `${gitStats.weekendCommits} commitów`, note: "w weekendy" },
      { text: `${gzipKilobytes} kb`, note: "waży ta strona" },
    ],
  };
}

function groupBlock(group: ProjectGroup): Block {
  const lines: Line[] = [];
  for (const project of group.projects) {
    const note = project.commits === undefined ? undefined : String(project.commits);
    lines.push({ kind: "project", text: project.name, note, hint: project.summary, url: project.url });
  }
  return { label: `${group.label} ${group.projects.length}`, lines };
}

function graveyardBlock(): Block {
  const lines: Line[] = [];
  for (const grave of graveyard) {
    lines.push({ kind: "grave", text: `† ${grave.name}`, note: grave.years });
  }
  return { label: `cmentarz ${graveyard.length}`, lines };
}

function contactBlock(): Block {
  const lines: Line[] = [];
  for (const link of contactLinks) {
    lines.push({ text: link.label, url: link.href });
  }
  lines.push({ text: "źródło", note: lastCommitDate, url: "/zrodlo" });
  return { label: "kontakt", lines };
}

function renderColumn(blocks: Block[]) {
  return `<div class="column">
${blocks.map(renderBlock).join("\n")}
</div>`;
}

function renderBlock(block: Block) {
  return `  <section>
    <h2>${block.label}</h2>
${block.lines.map(renderLine).join("\n")}
  </section>`;
}

function renderLine(line: Line) {
  const note = line.note === undefined ? "" : ` <span class="note">${line.note}</span>`;
  const content = `${line.text}${note}`;
  const kindClass = line.kind === undefined ? "" : ` class="${line.kind}"`;
  if (line.url === undefined) {
    return `    <p${kindClass}>${content}</p>`;
  }
  const hint = line.hint === undefined ? "" : ` title="${line.hint}"`;
  return `    <a${kindClass} href="${line.url}"${hint}>${content}</a>`;
}
