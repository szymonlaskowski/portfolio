import { createHash } from "node:crypto";
import { clientWork, contactLinks, graveyard, jobWork, ownWork, softwareThingsWork } from "./content";
import type { Grave, Project } from "./content";

const NARROWEST_BAR = 4;

type ShippedProject = Project & { kind: string };

const shippedProjects: ShippedProject[] = [];
for (const group of [ownWork, softwareThingsWork, clientWork, jobWork]) {
  for (const project of group.projects) {
    shippedProjects.push({ ...project, kind: group.kind });
  }
}
const totalCount = shippedProjects.length + graveyard.length;
const description = `Front-end engineer. ${totalCount} projektów mówi za mnie.`;

const css = `
    @font-face {
      font-family: Geist;
      src: url(/fonty/geist-latin-ext.woff2) format("woff2");
      font-weight: 100 900;
      font-display: swap;
      unicode-range: U+0100-02BA, U+1E00-1EFF, U+20A0-20C0;
    }

    @font-face {
      font-family: Geist;
      src: url(/fonty/geist-latin.woff2) format("woff2");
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
      background: #efeee9;
      color: #0d0d0d;
      font: 500 13px/1.3 Geist, Helvetica, Arial, sans-serif;
      letter-spacing: -.005em;
    }

    body {
      height: 100svh;
      min-height: 480px;
      padding: 24px 28px;
      display: grid;
      grid-template-rows: auto minmax(0, 1fr) auto;
      gap: 20px;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    h1 {
      margin-left: -.05em;
      padding-bottom: .06em;
      font-size: 11.95vw;
      font-weight: 600;
      line-height: .8;
      letter-spacing: -.065em;
      white-space: nowrap;
    }

    ul {
      position: relative;
      display: flex;
      gap: 3px;
      list-style: none;
    }

    li {
      flex: var(--weight) 1 0;
      min-width: 0;
      background: #0d0d0d;
    }

    .grave {
      flex: 0 0 3px;
      background: #c4c3bc;
    }

    .bar {
      display: block;
      height: 100%;
      outline: 0;
    }

    .strip {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .preview {
      position: absolute;
      z-index: 1;
      inset: 0 0 48px;
      display: none;
      width: 100%;
      height: calc(100% - 48px);
      padding: 28px;
      background: #0d0d0d;
      color: #efeee9;
      font-size: 8vw;
      font-weight: 600;
      line-height: .9;
      letter-spacing: -.06em;
      pointer-events: none;
    }

    img.preview {
      padding: 0;
      object-fit: cover;
      object-position: top;
    }

    .grave .preview {
      background: #c4c3bc;
      color: #0d0d0d;
    }

    li:hover .preview,
    .bar:focus-visible .preview {
      display: block;
    }

    ul:has(li:hover) li:not(:hover),
    ul:has(.bar:focus-visible) li:not(:hover, :focus-within) {
      opacity: .25;
    }

    .caption {
      position: absolute;
      top: calc(100% + 20px);
      left: 0;
      opacity: 0;
      white-space: nowrap;
      pointer-events: none;
    }

    li:hover .caption,
    .bar:focus-visible .caption {
      opacity: 1;
    }

    .caption b {
      font-weight: 500;
    }

    .caption small {
      color: #6b6a64;
      font-size: inherit;
    }

    footer,
    nav {
      display: flex;
      justify-content: space-between;
      gap: 20px;
    }

    ul:has(li:hover, .bar:focus-visible) + footer p {
      visibility: hidden;
    }

    nav a:hover {
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    nav a:focus-visible {
      outline: 2px solid;
      outline-offset: 2px;
    }

${barWeightRules()}

    @media (max-width: 760px), (hover: none) {
      body {
        height: auto;
        padding: 16px;
        display: block;
      }

      h1 {
        font-size: 21vw;
        white-space: normal;
      }

      ul {
        margin: 24px 0;
        flex-direction: column;
      }

      li,
      .grave {
        flex: none;
        background: none;
      }

      ul:has(li:hover) li:not(:hover) {
        opacity: 1;
      }

      .bar {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }

      .strip {
        display: none;
      }

      .caption {
        position: static;
        order: -1;
        opacity: 1;
        white-space: normal;
      }

      .caption b {
        display: block;
      }

      .caption .details {
        display: none;
      }

      .preview {
        position: static;
        display: block;
        height: calc(var(--weight) * 1.8px);
        min-height: 100%;
        padding: 0;
        font-size: 0;
      }

      .grave b {
        display: inline;
        color: #6b6a64;
      }

      .grave .preview {
        height: 3px;
        min-height: 0;
        align-self: center;
      }

      footer {
        flex-direction: column;
      }
    }
  `;

export const styleHash = createHash("sha256").update(css).digest("base64");

export function renderDocument() {
  return `<!-- Cześć. Tak, to specjalnie. -->
<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <base target="_blank">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/fonty/geist-latin.woff2" as="font" type="font/woff2" crossorigin>
  <title>Szymon Laskowski</title>
  <meta name="description" content="${description}">
  <meta property="og:title" content="Szymon Laskowski">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="https://szymonlaskowski.pl/opengraph-image.png">
  <style>${css}</style>
  <script defer src="https://umami.szymonlaskowski.pl/script.js" data-website-id="07b51f4e-e8b4-44ba-b74d-462e0c8b1f72" data-domains="www.szymonlaskowski.pl"></script>
</head>
<body>

<h1>Szymon Laskowski</h1>

<ul>
${shippedProjects.map(renderShippedProject).join("\n")}
${graveyard.map(renderGrave).join("\n")}
</ul>

<footer>
  <p>${totalCount} projektów. Im grubszy pasek, tym więcej commitów. Szare leżą na cmentarzu.</p>
  <nav>
${contactLinks.map((link) => `    <a href="${link.href}">${link.label}</a>`).join("\n")}
    <a href="/zrodlo">Źródło</a>
  </nav>
</footer>

</body>
</html>
`;
}

function barWeightRules() {
  const rules: string[] = [];
  shippedProjects.forEach((project, index) => {
    const weight = Math.max(NARROWEST_BAR, Math.sqrt(project.commits ?? 0));
    rules.push(`    #p${index + 1} { --weight: ${weight.toFixed(1)}; }`);
  });
  return rules.join("\n");
}

function renderShippedProject(project: ShippedProject, index: number) {
  const commits = project.commits === undefined ? "" : `, commity: ${project.commits}`;
  const caption = `<span class="caption"><b>${project.name}</b> <small>${project.summary}</small> <small class="details">${project.kind}${commits}</small></span>`;
  const content = `${renderPreview(project)}${caption}`;
  if (project.url === undefined) {
    return `  <li id="p${index + 1}"><div class="bar">${content}</div></li>`;
  }
  return `  <li id="p${index + 1}"><a class="bar" href="${project.url}">${content}</a></li>`;
}

function renderPreview(project: Project) {
  if (project.screenshot === undefined) {
    return `<span class="preview" aria-hidden="true">${project.name}</span>`;
  }
  const strip = `<img class="strip" src="/projekty/${project.screenshot}-pasek.avif" alt="" loading="lazy">`;
  const preview = `<img class="preview" src="/projekty/${project.screenshot}.avif" alt="" loading="lazy">`;
  return `${strip}${preview}`;
}

function renderGrave(grave: Grave) {
  const caption = `<span class="caption"><b>${grave.name}</b> <small>cmentarz, ${grave.years}</small></span>`;
  return `  <li class="grave"><div class="bar"><span class="preview" aria-hidden="true">${grave.name}</span>${caption}</div></li>`;
}
