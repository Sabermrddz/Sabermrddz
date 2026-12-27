import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import subsetFont from "subset-font";
import * as simpleIcons from "simple-icons";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SCRIPT_DIR, "..");
const CARDS_DIR = path.join(ROOT, "profile", "cards");
const README_PATH = path.join(ROOT, "README.md");
const README_CARD_WIDTH = 803;

const THEMES = {
  light: {
    bg: "#ffffff",
    panel: "#f6f8fa",
    border: "#d0d7de",
    line: "#d0d7de",
    text: "#1f2328",
    muted: "#59636e",
    faint: "#8c959f",
    accent: "#2da44e",
    accentText: "#1a7f37",
    accentSoft: "#dafbe1",
    grid: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
  },
  dark: {
    bg: "#0d1117",
    panel: "#161b22",
    border: "#30363d",
    line: "#484f58",
    text: "#e6edf3",
    muted: "#9198a1",
    faint: "#6e7681",
    accent: "#39d353",
    accentText: "#3fb950",
    accentSoft: "#12261e",
    grid: ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"],
  },
};

const FONT_FILES = {
  inter400: path.join(ROOT, "node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2"),
  inter600: path.join(ROOT, "node_modules/@fontsource/inter/files/inter-latin-600-normal.woff2"),
  inter700: path.join(ROOT, "node_modules/@fontsource/inter/files/inter-latin-700-normal.woff2"),
  mono500: path.join(ROOT, "node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2"),
};

const CONTENT = {
  name: "Saber Mourad",
  handle: "@Sabermrddz",
  roleDesktop: ["Backend Developer · ML Engineer", "Pentester · Agentic AI and AI agents"],
  roleMobile: ["Backend Developer · ML Engineer", "Pentester · Agentic AI and AI agents"],
  location: "Batna, Algeria",
  command: "git push origin main",
  aboutDesktop: [
    ["role:", "Backend Developer · ML Engineer · Pentester"],
    ["focus:", "Agentic AI and AI agents"],
    ["base:", "Batna, Algeria"],
    ["ship:", "Reliable backend services, data pipelines and intelligent automation"],
  ],
  aboutMobile: [
    { label: "role:", lines: ["Backend Developer · ML Engineer", "Pentester"] },
    { label: "focus:", lines: ["Agentic AI and AI agents"] },
    { label: "base:", lines: ["Batna, Algeria"] },
    { label: "ship:", lines: ["Reliable backend services, data", "pipelines and intelligent automation"] },
  ],
  stack: [
    { label: "Python", icon: "siPython" },
    { label: "TypeScript", icon: "siTypescript" },
    { label: "JavaScript", icon: "siJavascript" },
    { label: "C", icon: "siC" },
    { label: "C++", icon: "siCplusplus" },
    { label: "Rust", icon: "siRust", color: "#CE422B" },
    { label: "SQL", icon: "fallback-sql", color: "#4169E1" },
    { label: "PostgreSQL", icon: "siPostgresql" },
    { label: "MongoDB", icon: "siMongodb" },
    { label: "Linux", icon: "siLinux" },
    { label: "CI/CD", icon: "fallback-cicd", color: "#F59E0B" },
    { label: "Apache Airflow", icon: "siApacheairflow", labelLines: ["Apache", "Airflow"] },
  ],
  projects: [
    {
      base: "project-medbayes",
      name: "MedBayes",
      repo: "Sabermrddz/probabilistic-medical-decision-support",
      url: "https://github.com/Sabermrddz/probabilistic-medical-decision-support",
      icon: "siTypescript",
      description: "Browser-based medical decision support ranking conditions from symptoms and risk factors with Naive Bayes and a Bayesian network.",
      descDesktop: [
        "Browser-based medical decision support ranking conditions from",
        "symptoms and risk factors with Naive Bayes and a Bayesian network.",
      ],
      descMobile: [
        "Browser-based medical decision",
        "support ranking conditions from",
        "symptoms and risk factors with",
        "Naive Bayes and a Bayesian network.",
      ],
      languages: "TypeScript · JavaScript · CSS",
    },
    {
      base: "project-cooperative-agents",
      name: "Cooperative Agents",
      repo: "Sabermrddz/Cooperative-agents-in-warehouse",
      url: "https://github.com/Sabermrddz/Cooperative-agents-in-warehouse",
      icon: "siPython",
      description: "Cooperative multi-agent warehouse simulation for task planning, navigation and delivery.",
      descDesktop: [
        "Cooperative multi-agent warehouse simulation for task",
        "planning, navigation and delivery.",
      ],
      descMobile: [
        "Cooperative multi-agent warehouse",
        "simulation for task planning,",
        "navigation and delivery.",
      ],
      languages: "Python",
    },
    {
      base: "project-stack",
      name: "stack",
      repo: "Sabermrddz/stack",
      url: "https://github.com/Sabermrddz/stack",
      icon: "siJavascript",
      description: "A focused collection of developer tools, technologies and project references.",
      descDesktop: [
        "A focused collection of developer tools, technologies",
        "and project references.",
      ],
      descMobile: [
        "A focused collection of developer",
        "tools, technologies and project",
        "references.",
      ],
      languages: "JavaScript · HTML · CSS",
    },
    {
      base: "project-batnashop360",
      name: "BatnaShop 360 ETL",
      repo: "Sabermrddz/BatnaShop360_G09_Airflow",
      url: "https://github.com/Sabermrddz/BatnaShop360_G09_Airflow",
      icon: "siPython",
      description: "Team Apache Airflow ETL DAG: ingest CSV, validate data, load staging and check KPIs.",
      descDesktop: [
        "Team Apache Airflow ETL DAG: ingest CSV, validate data, load",
        "staging and check KPIs.",
      ],
      descMobile: [
        "Team Apache Airflow ETL DAG:",
        "ingest CSV, validate data, load",
        "staging and check KPIs.",
      ],
      languages: "Python",
    },
  ],
  contacts: [
    {
      base: "contact-telegram",
      label: "Telegram",
      display: "@sabermrddz",
      url: "https://t.me/sabermrddz",
      icon: "siTelegram",
    },
    {
      base: "contact-instagram",
      label: "Instagram",
      display: "https://www.instagram.com/saber_mrd_/",
      url: "https://www.instagram.com/saber_mrd_/",
      icon: "siInstagram",
    },
    {
      base: "contact-email",
      label: "Email",
      display: "sabermrddz@gmail.com",
      url: "mailto:sabermrddz@gmail.com",
      icon: "siGmail",
    },
    {
      base: "contact-portfolio",
      label: "Portfolio",
      display: "https://saber-mourad.vercel.app/",
      url: "https://saber-mourad.vercel.app/",
      icon: "fallback-globe",
    },
  ],
};

const ALT = {
  header: "Saber Mourad — Backend Developer · ML Engineer · Pentester (agentic AI and AI agents), Batna, Algeria. Clean profile header with the command $ git push origin main typed in a terminal.",
  about: "About Saber Mourad as a git log graph: role Backend Developer · ML Engineer · Pentester; focus Agentic AI and AI agents; base Batna, Algeria; reliable backend services, data pipelines and intelligent automation.",
  stack: "Tech stack tiles: Python, TypeScript, JavaScript, C, C++, Rust, SQL, PostgreSQL, MongoDB, Linux, CI/CD and Apache Airflow.",
};

const README_ALT = {
  header: "Saber Mourad profile header",
  about: "About Saber Mourad",
  stack: "Saber Mourad tech stack",
  "project-medbayes": "MedBayes project",
  "project-cooperative-agents": "Cooperative Agents in Warehouse project",
  "project-stack": "stack project",
  "project-batnashop360": "BatnaShop 360 ETL project",
  "contact-telegram": "Contact Saber Mourad on Telegram",
  "contact-instagram": "Contact Saber Mourad on Instagram",
  "contact-email": "Email Saber Mourad",
  "contact-portfolio": "Saber Mourad portfolio",
};

function esc(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escAttr(value) {
  return esc(value).replace(/"/g, "&quot;");
}

function decodeXml(value) {
  return value
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}

function r(value, digits = 2) {
  return Number(Number(value).toFixed(digits));
}

const BASE_CSS = `
text{font-family:"Inter",system-ui,-apple-system,"Segoe UI",sans-serif}
.mono{font-family:"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,monospace}
.anim{animation-duration:12s;animation-iteration-count:infinite;animation-fill-mode:both}
.draw{stroke-dasharray:1;stroke-dashoffset:0;animation-name:drawLine;animation-timing-function:cubic-bezier(.25,.6,.25,1)}
.node{transform-box:fill-box;transform-origin:center;animation-name:nodePop;animation-timing-function:cubic-bezier(.2,.7,.2,1)}
.row{animation-name:rowIn;animation-timing-function:cubic-bezier(.2,.7,.2,1)}
.tile{transform-box:fill-box;transform-origin:center;animation-name:tileIn;animation-timing-function:cubic-bezier(.2,.7,.2,1)}
.arrow{animation-name:arrowNudge;animation-timing-function:ease-in-out}
.halo{animation-name:haloPulse;animation-timing-function:ease-in-out}
.flow{stroke-dasharray:9 13;animation:flowDash 2.2s linear infinite}
.type-rect{animation-name:typeReveal;animation-timing-function:linear}
.cursor-move{animation-name:cursorMove;animation-timing-function:linear}
@keyframes nodePop{0%{opacity:0;transform:scale(.25)}3.5%{opacity:1;transform:scale(1.12)}7%,94%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.85)}}
@keyframes drawLine{0%{stroke-dashoffset:1}8%{stroke-dashoffset:0}95%{stroke-dashoffset:0}100%{stroke-dashoffset:1}}
@keyframes rowIn{0%{opacity:0;transform:translateX(-8px)}4.5%{opacity:1;transform:translateX(0)}95%{opacity:1;transform:translateX(0)}100%{opacity:0;transform:translateX(0)}}
@keyframes tileIn{0%{opacity:0;transform:scale(.82)}3.5%{opacity:1;transform:scale(1.03)}6%,94%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.94)}}
@keyframes arrowNudge{0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}}
@keyframes haloPulse{0%,100%{opacity:.35}50%{opacity:1}}
@keyframes flowDash{to{stroke-dashoffset:-44}}
@keyframes typeReveal{0%,6%{width:0;animation-timing-function:steps(20,end)}24%,95%{width:var(--type-width)}100%{width:0}}
@keyframes cursorMove{0%,6%{transform:translateX(0);animation-timing-function:steps(20,end)}24%,95%{transform:translateX(var(--type-advance))}100%{transform:translateX(0)}}
@media (prefers-reduced-motion:reduce){
.anim{animation:none!important}
.typed-group{clip-path:none!important}
.cursor-move{transform:translateX(var(--type-advance,0px))!important}
.halo{opacity:.45!important}
}
`;

function wrapSvg({ width, height, title, desc, theme, css = "", style = "", body }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title desc"${style ? ` style="${style}"` : ""}>
<title id="title">${esc(title)}</title>
<desc id="desc">${esc(desc)}</desc>
<style>__EMBEDDED_FONTS__
${BASE_CSS}${css}</style>
${body}
</svg>
`;
}

function cardBg(width, height, t, mobile = false) {
  return `<rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="${mobile ? 16 : 18}" fill="${t.bg}" stroke="${t.border}" stroke-width="1"/>`;
}

function brandColor(iconKey, fallback) {
  const icon = simpleIcons[iconKey];
  return icon?.hex ? `#${icon.hex}` : fallback;
}

function iconMarkup(iconKey, x, y, size, color) {
  const scale = r(size / 24, 4);
  if (iconKey === "fallback-sql") {
    return `<g transform="translate(${r(x)} ${r(y)}) scale(${scale})" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5.5" rx="7" ry="3"/><path d="M5 5.5v12c0 1.7 3.1 3 7 3s7-1.3 7-3v-12"/><path d="M5 11.5c0 1.7 3.1 3 7 3s7-1.3 7-3"/></g>`;
  }
  if (iconKey === "fallback-cicd") {
    return `<g transform="translate(${r(x)} ${r(y)}) scale(${scale})" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 12a7.5 7.5 0 0 1-12.8 5.3"/><path d="M6.2 13.3 6.7 17.3l3.9-.4"/><path d="M4.5 12a7.5 7.5 0 0 1 12.8-5.3"/><path d="m17.8 10.7-.5-4-3.9.4"/></g>`;
  }
  if (iconKey === "fallback-globe") {
    return `<g transform="translate(${r(x)} ${r(y)}) scale(${scale})" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.7 2.6 4 5.6 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.6-4-9s1.3-6.4 4-9Z"/></g>`;
  }
  const icon = simpleIcons[iconKey];
  if (!icon) throw new Error(`Missing icon: ${iconKey}`);
  return `<g transform="translate(${r(x)} ${r(y)}) scale(${scale})"><path d="${icon.path}" fill="${color}"/></g>`;
}

function buildHeader(t, mobile) {
  if (mobile) {
    const width = 360;
    const height = 292;
    const fontSize = 14.5;
    const typedX = 54;
    const baseline = 252;
    const advance = Math.round(fontSize * 0.6 * CONTENT.command.length);
    const clipX = typedX - 2;
    const clipWidth = advance + 10;
    const body = `${cardBg(width, height, t, true)}
<rect x="24" y="22" width="148" height="26" rx="13" fill="${t.accentSoft}" stroke="${t.border}" stroke-width="1"/>
<circle cx="38" cy="35" r="4" fill="${t.accent}"/>
<text class="mono" x="50" y="39" font-size="10.5" font-weight="600" fill="${t.accentText}">PROFILE / ONLINE</text>
<defs><clipPath id="typeClip"><rect class="anim type-rect" x="${clipX}" y="${baseline - 17}" width="${clipWidth}" height="22" style="animation-delay:.35s"/></clipPath></defs>
<text x="24" y="80" font-size="14.5" font-weight="600" fill="${t.accentText}">${esc(CONTENT.handle)}</text>
<text x="24" y="121" font-size="37" font-weight="700" letter-spacing="-1" fill="${t.text}">${esc(CONTENT.name)}</text>
<text x="24" y="151" font-size="16" font-weight="600" fill="${t.text}">${esc(CONTENT.roleMobile[0])}</text>
<text x="24" y="176" font-size="16" font-weight="600" fill="${t.text}">${esc(CONTENT.roleMobile[1])}</text>
<text x="24" y="202" font-size="14.5" font-weight="400" fill="${t.muted}">${esc(CONTENT.location)}</text>
<rect x="22" y="224" width="316" height="44" rx="10" fill="${t.panel}" stroke="${t.border}" stroke-width="1"/>
<text class="mono" x="36" y="${baseline}" font-size="${fontSize}" font-weight="500" fill="${t.faint}">$</text>
<g class="typed-group" clip-path="url(#typeClip)"><text class="mono" x="${typedX}" y="${baseline}" font-size="${fontSize}" font-weight="500" fill="${t.text}">${esc(CONTENT.command)}</text></g>
<g class="anim cursor-move" style="animation-delay:.35s"><rect x="${typedX - 3}" y="${baseline - 13}" width="2.6" height="18" rx="1.3" fill="${t.accent}"/></g>`;
    return {
      raw: wrapSvg({
        width,
        height,
        title: "Saber Mourad — Git header",
        desc: ALT.header,
        theme: { name: "mobile" },
        style: `--type-width:${clipWidth}px;--type-advance:${advance + 4}px`,
        body,
      }),
      alt: ALT.header,
    };
  }

  const width = 896;
  const height = 324;
  const fontSize = 15.5;
  const typedX = 76;
  const baseline = 280;
  const advance = Math.round(fontSize * 0.6 * CONTENT.command.length);
  const clipX = typedX - 2;
  const clipWidth = advance + 10;
  const body = `${cardBg(width, height, t)}
<rect x="40" y="32" width="150" height="28" rx="14" fill="${t.accentSoft}" stroke="${t.border}" stroke-width="1"/>
<circle cx="55" cy="46" r="4" fill="${t.accent}"/>
<text class="mono" x="68" y="50" font-size="11" font-weight="600" fill="${t.accentText}">PROFILE / ONLINE</text>
<defs><clipPath id="typeClip"><rect class="anim type-rect" x="${clipX}" y="${baseline - 17}" width="${clipWidth}" height="22" style="animation-delay:.35s"/></clipPath></defs>
<text x="40" y="91" font-size="15" font-weight="600" fill="${t.accentText}">${esc(CONTENT.handle)}</text>
<text x="38" y="142" font-size="45" font-weight="700" letter-spacing="-1.2" fill="${t.text}">${esc(CONTENT.name)}</text>
<text x="40" y="178" font-size="19.5" font-weight="600" fill="${t.text}">${esc(CONTENT.roleDesktop[0])}</text>
<text x="40" y="204" font-size="19.5" font-weight="600" fill="${t.text}">${esc(CONTENT.roleDesktop[1])}</text>
<text x="40" y="233" font-size="16" font-weight="400" fill="${t.muted}">${esc(CONTENT.location)}</text>
<rect x="40" y="252" width="816" height="44" rx="10" fill="${t.panel}" stroke="${t.border}" stroke-width="1"/>
<text class="mono" x="58" y="${baseline}" font-size="${fontSize}" font-weight="500" fill="${t.faint}">$</text>
<g class="typed-group" clip-path="url(#typeClip)"><text class="mono" x="${typedX}" y="${baseline}" font-size="${fontSize}" font-weight="500" fill="${t.text}">${esc(CONTENT.command)}</text></g>
<g class="anim cursor-move" style="animation-delay:.35s"><rect x="${typedX - 3}" y="${baseline - 13}" width="2.6" height="18" rx="1.3" fill="${t.accent}"/></g>`;
  return {
    raw: wrapSvg({
      width,
      height,
      title: "Saber Mourad — Git header",
      desc: ALT.header,
      style: `--type-width:${clipWidth}px;--type-advance:${advance + 4}px`,
      body,
    }),
    alt: ALT.header,
  };
}

function buildAbout(t, mobile) {
  if (mobile) {
    const width = 360;
    const height = 324;
    const layout = [
      { labelY: 48, nodeY: 43, lines: CONTENT.aboutMobile[0].lines },
      { labelY: 128, nodeY: 123, lines: CONTENT.aboutMobile[1].lines },
      { labelY: 186, nodeY: 181, lines: CONTENT.aboutMobile[2].lines },
      { labelY: 244, nodeY: 239, lines: CONTENT.aboutMobile[3].lines },
    ];
    const delays = [0.2, 0.5, 0.8, 1.1];
    const nodeDelays = [0.24, 0.54, 0.84, 1.14];
    const nodeLevels = [4, 3, 3, 4];
    const rows = layout
      .map((row, i) => {
        const lines = row.lines
          .map((line, j) => `<tspan x="48" y="${row.labelY + 24 + j * 23}">${esc(line)}</tspan>`)
          .join("");
        return `<g class="anim row" style="animation-delay:${delays[i]}s"><text class="mono" x="48" y="${row.labelY}" font-size="14" font-weight="500" fill="${t.accentText}">${esc(CONTENT.aboutMobile[i].label)}</text><text x="48" y="${row.labelY + 24}" font-size="15.5" font-weight="400" fill="${t.text}">${lines}</text></g>`;
      })
      .join("\n");
    const nodes = layout
      .map(
        (row, i) =>
          `<rect class="anim node" x="24.5" y="${row.nodeY - 5.5}" width="11" height="11" rx="3.5" fill="${t.grid[nodeLevels[i]]}" style="animation-delay:${nodeDelays[i]}s"/>`,
      )
      .join("");
    const body = `${cardBg(width, height, t, true)}
<path class="anim draw" pathLength="1" d="M30 43 V239" fill="none" stroke="${t.accent}" stroke-width="2.5" stroke-linecap="round" style="animation-delay:.05s"/>
${nodes}
${rows}`;
    return {
      raw: wrapSvg({ width, height, title: "About Saber Mourad", desc: ALT.about, body }),
      alt: ALT.about,
    };
  }

  const width = 896;
  const height = 232;
  const centers = [58, 102, 146, 190];
  const delays = [0.2, 0.5, 0.8, 1.1];
  const nodeDelays = [0.24, 0.54, 0.84, 1.14];
  const nodeLevels = [4, 3, 3, 4];
  const nodes = centers
    .map(
      (cy, i) =>
        `<rect class="anim node" x="48" y="${cy - 6}" width="12" height="12" rx="4" fill="${t.grid[nodeLevels[i]]}" style="animation-delay:${nodeDelays[i]}s"/>`,
    )
    .join("");
  const rows = CONTENT.aboutDesktop
    .map(
      ([label, value], i) =>
        `<g class="anim row" style="animation-delay:${delays[i]}s"><text class="mono" x="86" y="${centers[i] + 5}" font-size="14.5" font-weight="500" fill="${t.accentText}">${esc(label)}</text><text x="160" y="${centers[i] + 6}" font-size="18" font-weight="400" fill="${t.text}">${esc(value)}</text></g>`,
    )
    .join("\n");
  const body = `${cardBg(width, height, t)}
<path class="anim draw" pathLength="1" d="M54 58 V190" fill="none" stroke="${t.accent}" stroke-width="2.5" stroke-linecap="round" style="animation-delay:.05s"/>
${nodes}
${rows}`;
  return {
    raw: wrapSvg({ width, height, title: "About Saber Mourad", desc: ALT.about, body }),
    alt: ALT.about,
  };
}

function buildStack(t, mobile) {
  const width = mobile ? 360 : 896;
  const padding = mobile ? 20 : 32;
  const gap = mobile ? 10 : 14;
  const cols = mobile ? 3 : 6;
  const tile = mobile ? 100 : 127;
  const rows = Math.ceil(CONTENT.stack.length / cols);
  const height = padding * 2 + rows * tile + (rows - 1) * gap;
  const tiles = CONTENT.stack
    .map((item, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = padding + col * (tile + gap);
      const y = padding + row * (tile + gap);
      const delay = r((mobile ? 0.06 : 0.08) + i * (mobile ? 0.1 : 0.13), 2);
      const iconSize = mobile ? 32 : 40;
      const iconX = x + (tile - iconSize) / 2;
      const iconY = y + (mobile ? 16 : 24);
      const cx = x + tile / 2;
      let labels;
      if (item.labelLines) {
        labels = item.labelLines
          .map(
            (line, j) =>
              `<text x="${cx}" y="${y + (mobile ? 63 : 88) + j * (mobile ? 17 : 18)}" text-anchor="middle" font-size="${mobile ? 14.5 : 15.5}" font-weight="600" fill="${t.text}">${esc(line)}</text>`,
          )
          .join("");
      } else {
        labels = `<text x="${cx}" y="${y + (mobile ? 75 : 99)}" text-anchor="middle" font-size="${mobile ? 15 : 16}" font-weight="600" fill="${t.text}">${esc(item.label)}</text>`;
      }
      const iconColor = item.color || brandColor(item.icon, t.accent);
      return `<g class="anim tile" style="animation-delay:${delay}s"><rect x="${x}" y="${y}" width="${tile}" height="${tile}" rx="${mobile ? 15 : 18}" fill="${t.panel}" stroke="${t.border}" stroke-width="1"/>${iconMarkup(item.icon, iconX, iconY, iconSize, iconColor)}${labels}</g>`;
    })
    .join("\n");
  const body = `${cardBg(width, height, t, mobile)}
${tiles}`;
  return {
    raw: wrapSvg({ width, height, title: "Tech stack", desc: ALT.stack, body }),
    alt: ALT.stack,
  };
}

function arrowButton(t, cx, cy, size, delay) {
  const half = size / 2;
  const k = size / 40;
  const arrow = `M${r(-9 * k)} 0 H${r(9 * k)} M${r(2 * k)} ${r(-7 * k)} L${r(9 * k)} 0 L${r(2 * k)} ${r(7 * k)}`;
  return `<g transform="translate(${cx} ${cy})"><rect x="${-half}" y="${-half}" width="${size}" height="${size}" rx="${r(size * 0.3)}" fill="${t.accentSoft}"/><g class="anim arrow" style="animation-delay:${delay}s"><path d="${arrow}" fill="none" stroke="${t.accent}" stroke-width="${r(2.2 * k)}" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
}

function projectAlt(project) {
  return `${project.name} (${project.repo}) project card — ${project.description} Languages: ${project.languages.replaceAll(" · ", ", ")}.`;
}

function buildProject(project, t, mobile) {
  const alt = projectAlt(project);
  if (mobile) {
    const width = 360;
    const lines = project.descMobile;
    const descStart = 88;
    const lastDesc = descStart + (lines.length - 1) * 22;
    const langBaseline = lastDesc + 34;
    const height = langBaseline + 24;
    const desc = lines
      .map((line, i) => `<text x="18" y="${descStart + i * 22}" font-size="15.5" font-weight="400" fill="${t.muted}">${esc(line)}</text>`)
      .join("\n");
    const body = `${cardBg(width, height, t, true)}
<rect x="18" y="16" width="46" height="46" rx="13" fill="${t.panel}" stroke="${t.border}" stroke-width="1"/>
${iconMarkup(project.icon, 29, 27, 24, t.accent)}
<text x="76" y="38" font-size="20.5" font-weight="700" letter-spacing="-0.3" fill="${t.text}">${esc(project.name)}</text>
${arrowButton(t, 326, 39, 28, 0.4)}
${desc}
<rect x="18" y="${langBaseline - 11}" width="9" height="9" rx="3" fill="${t.accent}"/>
<text x="33" y="${langBaseline}" font-size="14.5" font-weight="600" fill="${t.muted}">${esc(project.languages)}</text>`;
    return {
      raw: wrapSvg({ width, height, title: `${project.name} — ${project.repo}`, desc: alt, body }),
      alt,
    };
  }

  const width = 896;
  const height = 156;
  const body = `${cardBg(width, height, t)}
<rect x="28" y="40" width="76" height="76" rx="18" fill="${t.panel}" stroke="${t.border}" stroke-width="1"/>
${iconMarkup(project.icon, 48, 60, 36, t.accent)}
<text x="128" y="52" font-size="23" font-weight="700" letter-spacing="-0.4" fill="${t.text}">${esc(project.name)}</text>
<text class="mono" x="808" y="51" text-anchor="end" font-size="14" font-weight="500" fill="${t.muted}">${esc(project.repo)}</text>
<text x="128" y="80" font-size="16" font-weight="400" fill="${t.muted}">${esc(project.descDesktop[0])}</text>
<text x="128" y="102" font-size="16" font-weight="400" fill="${t.muted}">${esc(project.descDesktop[1])}</text>
<rect x="128" y="124" width="9" height="9" rx="3" fill="${t.accent}"/>
<text x="145" y="135" font-size="14.5" font-weight="600" fill="${t.muted}">${esc(project.languages)}</text>
${arrowButton(t, 852, 78, 40, 0.4)}`;
  return {
    raw: wrapSvg({ width, height, title: `${project.name} — ${project.repo}`, desc: alt, body }),
    alt,
  };
}

function buildContact(contact, index, t, mobile) {
  const alt = `Contact link: ${contact.label} — ${contact.display}`;
  const contactColor = brandColor(contact.icon, t.accent);
  if (mobile) {
    const width = 360;
    const height = 82;
    const delay = r(0.2 + index * 0.15, 2);
    const body = `${cardBg(width, height, t, true)}
<g opacity=".1">${iconMarkup(contact.icon, 268, 5, 72, contactColor)}</g>
<rect class="anim halo" x="12" y="14" width="54" height="54" rx="17" fill="none" stroke="${t.accent}" stroke-width="1.5" style="animation-delay:${delay}s;opacity:.35"/>
<rect x="16" y="18" width="46" height="46" rx="13" fill="${t.panel}" stroke="${t.border}" stroke-width="1"/>
${iconMarkup(contact.icon, 23, 25, 32, contactColor)}
<text x="74" y="37" font-size="17" font-weight="600" fill="${t.text}">${esc(contact.label)}</text>
<text x="74" y="59" font-size="14.5" font-weight="400" fill="${t.muted}">${esc(contact.display)}</text>`;
    return {
      raw: wrapSvg({ width, height, title: `Contact — ${contact.label}`, desc: alt, body }),
      alt,
    };
  }

  const width = 896;
  const height = 92;
  const body = `${cardBg(width, height, t)}
<g opacity=".1">${iconMarkup(contact.icon, 750, 6, 80, contactColor)}</g>
<rect x="24" y="22" width="48" height="48" rx="13" fill="${t.panel}" stroke="${t.border}" stroke-width="1"/>
${iconMarkup(contact.icon, 31, 29, 34, contactColor)}
<text x="90" y="41" font-size="18" font-weight="600" fill="${t.text}">${esc(contact.label)}</text>
<text x="90" y="64" font-size="14.5" font-weight="400" fill="${t.muted}">${esc(contact.display)}</text>
${arrowButton(t, 852, 46, 36, 0.4)}`;
  return {
    raw: wrapSvg({ width, height, title: `Contact — ${contact.label}`, desc: alt, body }),
    alt,
  };
}

const fontCache = new Map();

function collectChars(raw) {
  const inter = new Set();
  const mono = new Set();
  const textRe = /<text\b([^>]*)>([\s\S]*?)<\/text>/g;
  let match;
  while ((match = textRe.exec(raw))) {
    const attrs = match[1];
    const content = decodeXml(match[2].replace(/<[^>]+>/g, ""));
    const target = /class="[^"]*\bmono\b/.test(attrs) ? mono : inter;
    for (const ch of content) target.add(ch);
  }
  return { inter: [...inter].sort().join("") || " ", mono: [...mono].sort().join("") || " " };
}

async function subsetBase64(fontKey, chars) {
  const hash = crypto.createHash("sha1").update(`${fontKey}\n${chars}`).digest("hex");
  if (!fontCache.has(hash)) {
    fontCache.set(
      hash,
      subsetFont(fs.readFileSync(FONT_FILES[fontKey]), chars, { targetFormat: "woff2" }).then((buffer) => buffer.toString("base64")),
    );
  }
  return fontCache.get(hash);
}

async function embedFonts(raw) {
  const chars = collectChars(raw);
  const [inter400, inter600, inter700, mono500] = await Promise.all([
    subsetBase64("inter400", chars.inter),
    subsetBase64("inter600", chars.inter),
    subsetBase64("inter700", chars.inter),
    subsetBase64("mono500", chars.mono),
  ]);
  const fontCss = `@font-face{font-family:"Inter";font-style:normal;font-weight:400;src:url(data:font/woff2;base64,${inter400}) format("woff2")}
@font-face{font-family:"Inter";font-style:normal;font-weight:600;src:url(data:font/woff2;base64,${inter600}) format("woff2")}
@font-face{font-family:"Inter";font-style:normal;font-weight:700;src:url(data:font/woff2;base64,${inter700}) format("woff2")}
@font-face{font-family:"JetBrains Mono";font-style:normal;font-weight:500;src:url(data:font/woff2;base64,${mono500}) format("woff2")}`;
  return raw.replace("__EMBEDDED_FONTS__", fontCss);
}

function pictureBlock(base, alt, url = null) {
  const picture = `<picture><source media="(prefers-color-scheme:dark)" srcset="profile/cards/${base}-desktop-dark.svg"><img src="profile/cards/${base}-desktop-light.svg" alt="${escAttr(alt)}" width="${README_CARD_WIDTH}"></picture>`;
  const inner = url ? `<a href="${escAttr(url)}">${picture}</a>` : picture;
  return `<p align="center">${inner}</p>`;
}

async function main() {
  fs.mkdirSync(CARDS_DIR, { recursive: true });
  const output = new Map();
  const bases = new Set();
  const add = (base, mode, theme, result) => {
    output.set(`${base}-${mode}-${theme}.svg`, result.raw);
    bases.add(`${base}|${result.alt}`);
  };

  for (const theme of ["light", "dark"]) {
    const t = THEMES[theme];
    add("header", "desktop", theme, buildHeader(t, false));
    add("about", "desktop", theme, buildAbout(t, false));
    add("stack", "desktop", theme, buildStack(t, false));
    for (const project of CONTENT.projects) add(project.base, "desktop", theme, buildProject(project, t, false));
    CONTENT.contacts.forEach((contact, i) => add(contact.base, "desktop", theme, buildContact(contact, i, t, false)));
  }

  const alts = new Map();
  for (const entry of bases) {
    const [base] = entry.split("|");
    alts.set(base, README_ALT[base] || base);
  }

  for (const [file, raw] of output) {
    const svg = await embedFonts(raw);
    fs.writeFileSync(path.join(CARDS_DIR, file), svg, "utf8");
  }

  const stale = fs.readdirSync(CARDS_DIR).filter((file) => file.endsWith(".svg") && !output.has(file));
  for (const file of stale) fs.unlinkSync(path.join(CARDS_DIR, file));

  const current = fs.readFileSync(README_PATH, "utf8").replace(/\r\n/g, "\n");
  const blocks = [...current.matchAll(/<!--START-->[\s\S]*?<!--END-->/g)];
  const starts = (current.match(/<!--START-->/g) || []).length;
  const ends = (current.match(/<!--END-->/g) || []).length;
  if (blocks.length !== 1 || starts !== 1 || ends !== 1) {
    throw new Error(`Expected exactly one marker block, found ${blocks.length} blocks, ${starts} START, ${ends} END`);
  }
  const activity = blocks[0][0];

  const parts = [
    pictureBlock("header", alts.get("header")),
    "## About",
    pictureBlock("about", alts.get("about")),
    "## Tech stack",
    pictureBlock("stack", alts.get("stack")),
    "## Projects",
    ...CONTENT.projects.map((project) => pictureBlock(project.base, alts.get(project.base), project.url)),
    "## GitHub activity",
    activity,
    "## Contact",
    ...CONTENT.contacts.map((contact) => pictureBlock(contact.base, alts.get(contact.base), contact.url)),
  ];
  const readme = `${parts.join("\n\n")}\n`;
  fs.writeFileSync(README_PATH, readme, "utf8");

  const totalBytes = [...output.keys()].reduce((sum, file) => sum + fs.statSync(path.join(CARDS_DIR, file)).size, 0);
  console.log(`Rendered ${output.size} SVG cards (${(totalBytes / 1024).toFixed(1)} KiB) into profile/cards/`);
  console.log(`Updated README.md with ${starts} START / ${ends} END marker pair preserved.`);
}

await main();
