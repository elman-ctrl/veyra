const metals = [
  ["Yellow gold", "#50310f", "#cc9950", "#fff3c8", "#936726", 900],
  ["Steel", "#374349", "#a2afb5", "#f8fbff", "#667176", 0],
  ["Rose gold", "#6e3523", "#d79a79", "#ffdfcb", "#99583f", 650],
];
const faces = [
  ["Jade", "#105846", "#052820", "#32957d"],
  ["Midnight", "#202936", "#080c14", "#57657e"],
  ["Champagne", "#ebcb90", "#9a7646", "#fff4d8"],
  ["Bordeaux", "#73283b", "#2d0b1a", "#b75868"],
];
const bands = [
  ["Metal bracelet", "#c9ad72", 450],
  ["Espresso leather", "#553525", 120],
  ["Black leather", "#222", 0],
];
const options = [metals, faces, bands];
const presets = [
  [0, 0, 0],
  [1, 1, 2],
  [2, 2, 1],
];
const price = ([m, d, b]) => 2800 + metals[m][5] + bands[b][2];
const describe = (c) => c.map((x, i) => options[i][x][0]).join(" · ");
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
let serial = 0;
function watch([m, d, b], tilt = 0) {
  const [_, deep, mid, light, shade] = metals[m];
  const [, dial, edge, glow] = faces[d];
  const ink = d === 2 ? "#362616" : "#fff6db";
  const stops = (colors) =>
    colors
      .map(
        (c, i) =>
          `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`,
      )
      .join("");
  const metal = [deep, light, mid, shade, mid, light, mid, deep, light, shade];
  const uid = "w" + serial++ + "-";
  const strap = b
    ? `<rect x="-71" y="-284" width="142" height="568" rx="8" fill="url(#hide)" stroke="#17110e" stroke-width="4"/>
<path d="M-59 -275V275 M59 -275V275" fill="none" stroke="#deb980" stroke-width="2" stroke-dasharray="6 4" opacity=".66"/>`
    : repeat(
        20,
        (i) => `<g transform="translate(0 ${i * 28 - 280})">
<rect x="-72" width="144" height="28" rx="5" fill="url(#metal)" stroke="${deep}"/>
<rect x="-68" y="2" width="136" height="23" rx="3" fill="url(#brush)"/>
<rect x="-34" y="4" width="68" height="29" rx="4" fill="url(#metal)" stroke="${deep}"/>
<path d="M-32 6H32 M-70 2H-36 M36 2H70" stroke="${light}"/></g>`,
      );
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-210 -290 420 580" role="img" aria-label="Veyra Meridian · ${describe([m, d, b])}">
<defs>
<linearGradient id="metal">${stops(metal)}</linearGradient>
<linearGradient id="hide">${stops(["#100d09", bands[b][1], "#171211", bands[b][1], "#110e0d"])}</linearGradient>
<linearGradient id="brush" x2=".85" y2=".6">${stops([shade, mid, light, mid, shade])}</linearGradient>
<linearGradient id="rim" x2=".72" y2="1">${stops([...metal, ...metal.slice(2)])}</linearGradient>
<radialGradient id="face">${stops([glow, dial, dial, edge])}</radialGradient>
<linearGradient id="glass" x2=".45" y2=".95">${stops(["#ffffff55", "#ffffff00", "#ffffff00", "#ffffff15"])}</linearGradient>
</defs>
<g transform="rotate(${tilt})">${strap}
<rect x="145" y="-22" width="29" height="44" rx="7" fill="url(#rim)" stroke="${deep}"/>
${repeat(10, (i) => `<path d="M158 ${i * 4 - 18}h15" stroke="${deep}"/>`)}
${[1, -1].map((s) => `<g transform="scale(1 ${s})"><path d="M-146 -35 Q-114 -86 -97 -175 L-73 -175 L-69 -136 H69 L73 -175 H97 Q114 -86 146 -35" fill="url(#metal)" stroke="${light}"/></g>`).join("")}
<circle r="157" fill="url(#metal)" stroke="${deep}" stroke-width="2"/>
<circle r="152" fill="url(#rim)" stroke="${light}" stroke-width="2"/>
${repeat(120, (i) => `<path transform="rotate(${i * 3})" d="M-3 -150 L0 -134 L3 -150Z" fill="${i % 3 === 0 ? light : shade}" opacity=".55" stroke="${deep}" stroke-width=".45"/>`)}
<circle r="134" fill="url(#face)" stroke="url(#brush)" stroke-width="5"/>
${repeat(360, (i) => `<path d="M0 0V-130" transform="rotate(${i})" stroke="${i % 2 ? edge : glow}" opacity="${0.1 + 0.19 * Math.cos(i * 0.07) ** 2}" stroke-width="1"/>`)}
<circle r="114" fill="none" stroke="${ink}" stroke-opacity=".28" stroke-width=".6"/>
${repeat(60, (i) => `<g transform="rotate(${i * 6})"><path d="M0 -127v${i % 5 ? 5 : 9}" stroke="${ink}" stroke-width="${i % 5 ? 1 : 2}"/>${i % 5 ? "" : `<rect x="-4" y="-115" width="8" height="23" fill="url(#metal)" stroke="${deep}"/><path d="M0 -112v17" stroke="${light}" stroke-width="2"/>`}</g>`)}
<g text-anchor="middle" fill="${ink}"><path d="M-10 -81L0 -66L10 -81L0 -73Z" fill="${light}"/>
<text y="-47" font-family="Georgia,serif" font-size="16" letter-spacing="3">VEYRA</text>
<text y="54" font-size="7" letter-spacing="2">AUTOMATIC</text><text y="66" font-size="6" letter-spacing="1">100 M</text></g>
${[
  [-55, 82],
  [60, 106],
]
  .map(
    ([angle, len]) =>
      `<g transform="rotate(${angle})"><path d="M0 -${len}L6 -${len - 19}L3 10H-3L-6 -${len - 19}Z" fill="url(#metal)" stroke="${deep}"/><path d="M0 -${len - 15}V-13" stroke="${light}" stroke-width="2"/></g>`,
  )
  .join("")}
<path d="M0 -117V26" transform="rotate(152)" stroke="${light}" stroke-width="1.5"/>
<circle r="6" fill="url(#metal)" stroke="${deep}"/><circle r="130" fill="url(#glass)"/></g></svg>`;
  return svg
    .replaceAll('id="', 'id="' + uid)
    .replaceAll("url(#", "url(#" + uid);
}
