import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { clientWork, contactLinks, graveyard, inProgress, portals, tools } from "./content";
import type { Grave, Project } from "./content";

const description = "Front-end engineer. Moje projekty mówią za mnie. Ja robię następny.";
const UMAMI_SCRIPT_BYTES = 1468;
const WEIGHT_PLACEHOLDER = "00";

const css = `
    @font-face {
      font-family: "Inter Tight";
      src: url(/fonty/inter-tight-latin-ext.woff2) format("woff2");
      font-weight: 100 900;
      font-display: swap;
      unicode-range: U+0100-02BA, U+1E00-1EFF;
    }

    @font-face {
      font-family: "Inter Tight";
      src: url(/fonty/inter-tight-latin.woff2) format("woff2");
      font-weight: 100 900;
      font-display: swap;
      unicode-range: U+0000-00FF, U+2000-206F;
    }

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    html {
      --x: 38vw;
      --y: 40svh;
      --lens: 15vw;
      background: #f8f8f4;
      color: #191b1a;
      font: 400 15px/1.3 "Inter Tight", Helvetica, sans-serif;
      letter-spacing: -.01em;
      -webkit-font-smoothing: antialiased;
      -webkit-text-size-adjust: 100%;
    }

    body {
      overflow-x: clip;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    ul {
      list-style: none;
    }

    h1,
    h2 {
      font-size: inherit;
      font-weight: inherit;
    }

    :focus-visible {
      outline: 2px solid;
      outline-offset: 3px;
    }

    .hero {
      position: relative;
      height: 100svh;
      min-height: 640px;
      overflow: hidden;
    }

    .word {
      position: absolute;
      inset: 0 0 12svh;
      display: grid;
      place-content: center;
      font-weight: 500;
      letter-spacing: -.055em;
      line-height: .84;
      white-space: nowrap;
    }

    .word span {
      display: block;
      width: max-content;
    }

    .name {
      font-size: min(22.4vw, 39svh);
    }

    .soft {
      filter: blur(clamp(9px, 1.7vw, 30px));
      -webkit-mask-image: radial-gradient(circle var(--lens) at var(--x) var(--y), transparent 55%, #000);
      mask-image: radial-gradient(circle var(--lens) at var(--x) var(--y), transparent 55%, #000);
    }

    .sharp {
      -webkit-mask-image: radial-gradient(circle var(--lens) at var(--x) var(--y), #000 55%, transparent);
      mask-image: radial-gradient(circle var(--lens) at var(--x) var(--y), #000 55%, transparent);
    }

    .swap {
      justify-items: center;
      opacity: 0;
      filter: blur(30px);
      pointer-events: none;
      transition: filter .35s cubic-bezier(.23, 1, .32, 1), opacity .2s;
    }

    header,
    .foot {
      position: absolute;
      z-index: 1;
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      gap: 20px;
      padding: 28px;
    }

    header {
      inset: 0 0 auto;
    }

    header p {
      grid-column: 1 / 6;
    }

    nav {
      grid-column: 7 / 13;
      display: flex;
      justify-content: space-between;
    }

    nav a:hover,
    .wall a:hover {
      text-decoration: underline;
      text-decoration-thickness: 1px;
      text-underline-offset: 3px;
    }

    .foot {
      inset: auto 0 0;
      align-items: end;
      pointer-events: none;
    }

    .foot > * {
      pointer-events: auto;
    }

    .portals {
      grid-column: 1 / 5;
      columns: 2;
    }

    .project {
      display: block;
    }

    .statement {
      grid-column: 7 / 13;
    }

    .statement h2 {
      font-size: clamp(24px, 2.9vw, 46px);
      line-height: 1.02;
      letter-spacing: -.045em;
      text-transform: uppercase;
    }

    .facts {
      display: grid;
      margin-top: 12px;
    }

    .facts p {
      grid-area: 1 / 1;
    }

    .fact {
      opacity: 0;
    }

    .wall {
      display: grid;
      grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
      gap: 110px 40px;
      padding: 130px 28px 120px;
      font-size: 17px;
      line-height: 1.3;
      letter-spacing: -.02em;
    }

    .own {
      font-size: clamp(26px, 3.2vw, 52px);
      line-height: 1.08;
      letter-spacing: -.045em;
    }

    .summary {
      font-size: 15px;
      line-height: 1.2;
      letter-spacing: -.01em;
      text-align: right;
      text-wrap: balance;
    }

    .others ul {
      columns: 250px 2;
      column-gap: 40px;
    }

    .wall h2 {
      padding-bottom: 16px;
      font-size: 15px;
      letter-spacing: -.01em;
    }

    .wall li {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 12px;
      break-inside: avoid;
    }

    .wall li > :first-child {
      flex-shrink: 0;
    }

    .date {
      font-size: 13px;
      letter-spacing: 0;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }

    .dead {
      filter: blur(.17em);
      transition: filter .35s cubic-bezier(.23, 1, .32, 1);
    }

    .dead:is(:hover, .near) {
      filter: none;
    }

    @media (hover: hover) {
      body:has(.project:is(:hover, :focus-visible)) :is(.name, .hint) {
        opacity: 0;
      }

${portals.map(renderRevealRule).join("\n")}
    }

    @media (max-width: 760px) {
      html {
        --x: 40vw;
        --y: 32svh;
        --lens: 24vw;
      }

      header,
      .foot {
        padding: 18px;
      }

      header p,
      nav,
      .portals,
      .statement {
        grid-column: 1 / -1;
      }

      nav {
        justify-content: flex-start;
        gap: 18px;
        margin: -12px 0;
      }

      nav a {
        padding: 12px 0;
        white-space: nowrap;
      }

      .portals {
        columns: 130px;
        font-size: 19px;
        line-height: 40px;
        letter-spacing: -.03em;
      }

      .word {
        inset: 0 0 34svh;
      }

      .statement {
        order: -1;
      }

      .statement h2 {
        font-size: min(6.1vw, 32px);
      }

      .wall {
        grid-template-columns: minmax(0, 1fr);
        gap: 72px;
        padding: 80px 18px;
      }

      .wall li {
        position: relative;
        padding: 6px 0;
      }

      .wall a::after {
        content: "";
        position: absolute;
        inset: 0;
      }

      .own {
        font-size: 38px;
        line-height: 1;
      }

      .own li {
        display: block;
        padding: 9px 0;
      }

      .summary {
        display: block;
        margin-top: 5px;
        text-align: left;
      }
    }

    @media (hover: none) {
      .swap {
        display: none;
      }

      .name span {
        width: 100%;
        touch-action: pinch-zoom;
        -webkit-user-select: none;
        user-select: none;
      }
    }

    @media (hover: none) and (orientation: landscape) {
      .name span {
        touch-action: pan-y pinch-zoom;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .swap,
      .dead {
        transition: none;
      }
    }
  `;

export const styleHash = createHash("sha256").update(css).digest("base64");

export function renderDocument() {
  const htmlBytes = gzipSync(renderPage(WEIGHT_PLACEHOLDER)).length;
  const kilobytes = Math.ceil((htmlBytes + assetBytes()) / 1000);
  return renderPage(String(kilobytes));
}

function assetBytes() {
  const scriptBytes = gzipSync(readFileSync("public/ostrosc.js")).length;
  const uncompressedFiles = [
    "public/favicon.svg",
    "public/fonty/inter-tight-latin.woff2",
    "public/fonty/inter-tight-latin-ext.woff2",
  ];

  let bytes = UMAMI_SCRIPT_BYTES + scriptBytes;
  for (const file of uncompressedFiles) {
    bytes += readFileSync(file).length;
  }
  return bytes;
}

function renderPage(kilobytes: string) {
  return `<!-- Cześć. Tak, to specjalnie. -->
<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <base target="_blank">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/fonty/inter-tight-latin.woff2" as="font" type="font/woff2" crossorigin>
  <title>Szymon Laskowski</title>
  <meta name="description" content="${description}">
  <meta property="og:title" content="Szymon Laskowski">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="https://szymonlaskowski.pl/opengraph-image.png">
  <style>${css}</style>
  <script defer src="/ostrosc.js"></script>
  <script defer src="https://umami.szymonlaskowski.pl/script.js" data-website-id="07b51f4e-e8b4-44ba-b74d-462e0c8b1f72" data-domains="www.szymonlaskowski.pl"></script>
</head>
<body>

<div class="hero">
  <h1 class="word name soft"><span>Szymon</span> <span>Laskowski</span></h1>
  <div class="word name sharp" aria-hidden="true"><span>Szymon</span><span>Laskowski</span></div>
${portals.map(renderBigName).join("\n")}

  <header>
    <p>Front-end engineer</p>
    <nav>
${contactLinks.map(renderContactLink).join("\n")}
      <a href="/zrodlo">Źródło, ${kilobytes} KB</a>
    </nav>
  </header>

  <div class="foot">
    <ul class="portals">
${portals.map(renderPortal).join("\n")}
    </ul>
    <div class="statement">
      <h2>Moje projekty mówią za mnie.<br>Ja robię następny.</h2>
      <div class="facts">
        <p class="hint">Nikt mi ich nie zlecił. Sam chciałem</p>
${portals.map(renderFacts).join("\n")}
      </div>
    </div>
  </div>
</div>

<main class="wall">
  <section class="own">
    <h2>Wymyśliłem i działa</h2>
    <ul>
${[...portals, ...tools].map(renderOwnProject).join("\n")}
    </ul>
  </section>
  <section class="own">
    <h2>Jeszcze nad tym siedzę</h2>
    <ul>
${inProgress.map(renderOwnProject).join("\n")}
    </ul>
  </section>
  <section class="others">
    <h2>Robiłem dla innych</h2>
    <ul>
${clientWork.map(renderClientProject).join("\n")}
    </ul>
  </section>
  <section class="others">
    <h2>Na nich się uczyłem</h2>
    <ul>
${graveyard.map(renderGrave).join("\n")}
    </ul>
  </section>
</main>

</body>
</html>
`;
}

function renderContactLink(link: { label: string; href: string }) {
  const target = link.href.startsWith("mailto:") ? ` target="_self"` : "";
  return `      <a href="${link.href}"${target}>${link.label}</a>`;
}

function renderRevealRule(_project: Project, index: number) {
  return `      body:has(#project-${index}:is(:hover, :focus-visible)) :is(#name-${index}, #fact-${index}) { opacity: 1; filter: none; }`;
}

function renderBigName(project: Project, index: number) {
  return `  <p class="word swap" id="name-${index}" aria-hidden="true"><span>${project.name}</span></p>`;
}

function renderPortal(project: Project, index: number) {
  return `      <li><a class="project" id="project-${index}" href="${project.url}">${project.name}</a></li>`;
}

function renderFacts(project: Project, index: number) {
  const facts = [project.summary];
  if (project.lines !== undefined) {
    facts.push(`${project.lines.toLocaleString("pl-PL", { useGrouping: "always" })} linii kodu`);
  }
  if (project.lastChange !== undefined) {
    facts.push(formatDate(project.lastChange));
  }
  return `        <p class="fact" id="fact-${index}">${facts.join(", ")}</p>`;
}

function renderOwnProject(project: Project) {
  return `      <li>${renderName(project)}<span class="summary">${project.summary}</span></li>`;
}

function renderClientProject(project: Project) {
  const date = project.lastChange === undefined ? "" : `<span class="date">${formatDate(project.lastChange)}</span>`;
  return `      <li>${renderName(project)}${date}</li>`;
}

function renderName(project: Project) {
  if (project.url === undefined) {
    return `<span>${project.name}</span>`;
  }
  return `<a href="${project.url}">${project.name}</a>`;
}

function renderGrave(grave: Grave) {
  return `      <li><span class="dead">${grave.name}</span><span class="date">${grave.years}</span></li>`;
}

function formatDate(isoDate: string) {
  const [year, month, day] = isoDate.split("-");
  return `${day}.${month}.${year}`;
}
