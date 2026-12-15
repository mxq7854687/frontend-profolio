import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const catalog = JSON.parse(await readFile(join(root, "src/catalog.json"), "utf8"));
const outDir = join(root, "public/cards");

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function wrap(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="480" viewBox="0 0 400 480" fill="none">${inner}</svg>\n`;
}

function wrapText(text, max = 28) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > max && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines.slice(0, 3);
}

function manuscript(card) {
  const [raw, clean, note] = card.lines;
  return wrap(`
  <rect width="400" height="480" fill="#2a221c"/>
  <rect x="48" y="36" width="304" height="408" fill="#efe6d6"/>
  <rect x="78" y="36" width="1" height="408" fill="#d4b4a0"/>
  <text x="96" y="78" fill="#8a4032" font-family="Georgia, Times, serif" font-size="12" font-style="italic">${esc(card.kicker)}</text>
  ${wrapText(raw, 26)
    .map((line, index) => `<text x="96" y="${136 + index * 24}" fill="#2a221c" font-family="Georgia, Times, serif" font-size="16">${esc(line)}</text>`)
    .join("")}
  <path d="M96 ${128 + wrapText(raw, 26).length * 24}h208" stroke="#b42318" stroke-width="1.2"/>
  <text x="96" y="220" fill="#b42318" font-family="Georgia, Times, serif" font-size="20" font-style="italic">${esc(clean || card.title)}</text>
  <text x="96" y="280" fill="#8a4032" font-family="Georgia, Times, serif" font-size="14">${esc(note || "")}</text>
  <text x="220" y="400" fill="#b42318" font-family="Georgia, Times, serif" font-size="13">${esc(card.foot || "")}</text>`);
}

function timeline(card) {
  return wrap(`
  <rect width="400" height="480" fill="#0e141c"/>
  <text x="36" y="64" fill="#6a849c" font-family="ui-monospace, Menlo, monospace" font-size="11" letter-spacing="3">${esc(card.kicker)}</text>
  <text x="36" y="200" fill="#e8e4dc" font-family="Arial Narrow, sans-serif" font-size="84" font-weight="700">${esc(card.title)}</text>
  <line x1="36" y1="228" x2="36" y2="410" stroke="#4a6a82"/>
  ${card.lines
    .map((line, index) => {
      const y = 258 + index * 58;
      const [label, rest] = splitLine(line);
      return `<circle cx="36" cy="${y - 6}" r="5" ${index === 0 ? 'fill="#e8e4dc"' : 'stroke="#4a6a82"'}/>
  <text x="56" y="${y - 10}" fill="#6a849c" font-family="ui-monospace, Menlo, monospace" font-size="11">${esc(label)}</text>
  <text x="56" y="${y + 12}" fill="#e8e4dc" font-family="Arial, Helvetica, sans-serif" font-size="16">${esc(rest)}</text>`;
    })
    .join("")}`);
}

function notepad(card) {
  const rules = Array.from({ length: 12 }, (_, i) => {
    const y = 72 + i * 36;
    return `<line x1="0" y1="${y}" x2="400" y2="${y}" stroke="#d7c48a"/>`;
  }).join("");
  return wrap(`
  <rect width="400" height="480" fill="#f3e7b8"/>
  ${rules}
  <line x1="56" y1="0" x2="56" y2="480" stroke="#e08a8a" stroke-opacity=".7"/>
  <text x="72" y="64" fill="#5a4630" font-family="Georgia, serif" font-size="26">${esc(card.title)}</text>
  ${card.lines
    .map((line, index) => `<text x="72" y="${140 + index * 48}" fill="#3a2e22" font-family="Georgia, serif" font-size="18">${index + 1}. ${esc(line)}</text>`)
    .join("")}
  <text x="72" y="430" fill="#8a6a40" font-family="Georgia, serif" font-size="14" font-style="italic">${esc(card.foot || "")}</text>`);
}

function collage(card) {
  const colors = ["#f2d7a0", "#e8e4dc", "#c45c26"];
  const ink = ["#120e0a", "#120e0a", "#f2d7a0"];
  const poses = [
    "rotate(-11 140 170)",
    "rotate(8 270 248)",
    "rotate(0 187 376)",
  ];
  const boxes = [
    [36, 96, 208, 148],
    [166, 176, 208, 148],
    [72, 312, 230, 128],
  ];
  const cards = card.lines.slice(0, 3).map((line, index) => {
    const [label, rest] = splitLine(line);
    const [x, y, w, h] = boxes[index];
    return `<g transform="${poses[index]}">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${colors[index]}"/>
    <text x="${x + 20}" y="${y + 56}" fill="${ink[index]}" font-family="Impact, Haettenschweiler, sans-serif" font-size="26">${esc(label)}</text>
    <text x="${x + 20}" y="${y + 88}" fill="${ink[index]}" font-family="Georgia, serif" font-size="14">${esc(rest)}</text>
  </g>`;
  });
  return wrap(`
  <rect width="400" height="480" fill="#120e0a"/>
  ${cards.join("")}
  <text x="28" y="460" fill="#c45c26" font-family="ui-monospace, Menlo, monospace" font-size="11" letter-spacing="2">${esc(card.foot || card.kicker)}</text>`);
}

function mapCard(card) {
  return wrap(`
  <rect width="400" height="480" fill="#1a2420"/>
  <path d="M0 90h400M0 180h400M0 270h400M0 360h400" stroke="#2c3c36"/>
  <path d="M70 0v480M160 0v480M250 0v480M340 0v480" stroke="#2c3c36"/>
  <path d="M72 92c40 18 70 70 92 118 18 40 56 78 110 92" stroke="#d4e8c8" stroke-width="2"/>
  <circle cx="72" cy="92" r="8" fill="#d4e8c8"/>
  <circle cx="164" cy="210" r="8" fill="#d4e8c8"/>
  <circle cx="274" cy="302" r="8" fill="#d4e8c8"/>
  <circle cx="318" cy="86" r="42" stroke="#c45c26" stroke-width="3"/>
  <text x="318" y="80" text-anchor="middle" fill="#c45c26" font-family="ui-monospace, Menlo, monospace" font-size="11">${esc(card.kicker)}</text>
  <text x="318" y="100" text-anchor="middle" fill="#c45c26" font-family="ui-monospace, Menlo, monospace" font-size="11">${esc(card.title)}</text>
  ${card.lines
    .map((line, index) => {
      const y = 80 + index * 110;
      const x = 90 + index * 70;
      return `<rect x="${x}" y="${y}" width="150" height="36" fill="#1a2420" stroke="#d4e8c8"/>
  <text x="${x + 10}" y="${y + 23}" fill="#d4e8c8" font-family="ui-monospace, Menlo, monospace" font-size="12">${esc(line)}</text>`;
    })
    .join("")}`);
}

function recipe(card) {
  return wrap(`
  <rect width="400" height="480" fill="#3a2418"/>
  <ellipse cx="200" cy="168" rx="110" ry="28" fill="#2a1810"/>
  <ellipse cx="200" cy="156" rx="70" ry="16" fill="#e8c9a0"/>
  <circle cx="176" cy="150" r="10" fill="#f0e0b0"/>
  <circle cx="200" cy="146" r="11" fill="#f0e0b0"/>
  <circle cx="222" cy="152" r="9" fill="#f0e0b0"/>
  <rect x="48" y="250" width="304" height="196" fill="#f7efe2"/>
  <text x="68" y="288" fill="#3a2418" font-family="Georgia, Times, serif" font-size="24">${esc(card.title)}</text>
  <text x="68" y="318" fill="#8a6a50" font-family="Georgia, Times, serif" font-size="13">${esc(card.kicker)}</text>
  ${card.lines
    .map((line, index) => `<text x="68" y="${358 + index * 28}" fill="#3a2418" font-family="Georgia, Times, serif" font-size="16">${index + 1}. ${esc(line)}</text>`)
    .join("")}
  <text x="250" y="430" fill="#8a6a50" font-family="Georgia, Times, serif" font-size="12">${esc(card.foot || "")}</text>`);
}

function terminal(card) {
  return wrap(`
  <rect width="400" height="480" fill="#0b0d0a"/>
  <rect width="400" height="28" fill="#1a1e18"/>
  <circle cx="18" cy="14" r="5" fill="#c45c6a"/>
  <circle cx="36" cy="14" r="5" fill="#c4a24a"/>
  <circle cx="54" cy="14" r="5" fill="#5a8a5a"/>
  <text x="74" y="18" fill="#6a7a62" font-family="ui-monospace, Menlo, monospace" font-size="11">${esc(card.kicker)}</text>
  ${card.lines
    .map((line, index) => {
      const y = 64 + index * 32;
      return `<text x="24" y="${y}" fill="#4a5c48" font-family="ui-monospace, Menlo, monospace" font-size="13">${String(index + 1).padStart(2, " ")}</text>
  <text x="56" y="${y}" fill="#c8dcc0" font-family="ui-monospace, Menlo, monospace" font-size="13">${esc(line)}</text>`;
    })
    .join("")}
  <text x="24" y="430" fill="#7a9a72" font-family="ui-monospace, Menlo, monospace" font-size="13">${esc(card.title)}</text>
  <text x="24" y="458" fill="#4a5c48" font-family="ui-monospace, Menlo, monospace" font-size="12">${esc(card.foot || "$")}</text>`);
}

function letterbox(card) {
  return wrap(`
  <rect width="400" height="480" fill="#0a080e"/>
  <rect width="400" height="48" fill="#000"/>
  <rect y="432" width="400" height="48" fill="#000"/>
  ${card.lines
    .map((line, index) => `<text x="200" y="${190 + index * 28}" text-anchor="middle" fill="#d8c8e8" font-family="Georgia, Times, serif" font-size="15" font-style="italic">${esc(line)}</text>`)
    .join("")}
  <text x="200" y="310" text-anchor="middle" fill="#e8e4dc" font-family="Georgia, Times, serif" font-size="20">${esc(card.title)}</text>
  <text x="200" y="400" text-anchor="middle" fill="#6a6278" font-family="Georgia, Times, serif" font-size="12">${esc(card.foot || card.kicker)}</text>`);
}

function agenda(card) {
  return wrap(`
  <rect width="400" height="480" fill="#161412"/>
  <text x="36" y="56" fill="#9c9890" font-family="ui-monospace, Menlo, monospace" font-size="11" letter-spacing="2">${esc(card.kicker)}</text>
  <text x="36" y="110" fill="#e8e4dc" font-family="Georgia, Times, serif" font-size="32">${esc(card.title)}</text>
  <rect x="36" y="132" width="328" height="1" fill="#e8e4dc" fill-opacity=".12"/>
  ${card.lines
    .map((line, index) => {
      const y = 190 + index * 64;
      return `<rect x="36" y="${y - 28}" width="328" height="52" stroke="#e8e4dc" stroke-opacity=".16"/>
  <text x="52" y="${y + 4}" fill="#e8e4dc" font-family="Manrope, sans-serif" font-size="16">${esc(line)}</text>`;
    })
    .join("")}
  <text x="36" y="440" fill="#9c9890" font-family="ui-monospace, Menlo, monospace" font-size="12">${esc(card.foot || "")}</text>`);
}

function stamp(card) {
  return wrap(`
  <rect width="400" height="480" fill="#1c1410"/>
  <circle cx="200" cy="150" r="78" stroke="#c45c26" stroke-width="4"/>
  <text x="200" y="146" text-anchor="middle" fill="#c45c26" font-family="ui-monospace, Menlo, monospace" font-size="11">${esc(card.kicker)}</text>
  <text x="200" y="178" text-anchor="middle" fill="#e8e4dc" font-family="Georgia, Times, serif" font-size="28">${esc(card.title)}</text>
  ${card.lines
    .map((line, index) => `<text x="200" y="${280 + index * 36}" text-anchor="middle" fill="#e8e4dc" font-family="Georgia, Times, serif" font-size="18">${esc(line)}</text>`)
    .join("")}
  <text x="200" y="430" text-anchor="middle" fill="#9c9890" font-family="ui-monospace, Menlo, monospace" font-size="12">${esc(card.foot || "")}</text>`);
}

function splitLine(line) {
  const parts = line.split(/\s{2,}/);
  if (parts.length > 1) {
    return [parts[0], parts.slice(1).join(" ")];
  }
  const dash = line.match(/^(\S+)\s+(.+)$/);
  if (dash) {
    return [dash[1], dash[2]];
  }
  return [line, ""];
}

const renderers = {
  manuscript,
  timeline,
  notepad,
  collage,
  map: mapCard,
  recipe,
  terminal,
  letterbox,
  agenda,
  stamp,
};

await mkdir(outDir, { recursive: true });
for (const card of catalog) {
  const render = renderers[card.style];
  if (!render) {
    throw new Error(`Unknown style ${card.style} for ${card.id}`);
  }
  await writeFile(join(outDir, `${card.id}.svg`), render(card));
}
console.log(`Wrote ${catalog.length} cards.`);
