import { readFile, writeFile, mkdir, copyFile } from "node:fs/promises";
import path from "node:path";

const site = new URL(process.env.RAD_VISION_SITE_URL || "https://rad-vision-website.vercel.app").origin;
const source = await readFile("src/App.jsx", "utf8");
const template = await readFile("dist/index.html", "utf8");
const imports = new Map([...source.matchAll(/^import\s+(\w+)\s+from\s+"(\.\/assets\/[^"]+)";/gm)].map(m => [m[1], m[2]]));
const unavailable = new Set([...source.matchAll(/^\s*"([a-z0-9-]+)":\s*false\s*,/gm)].map(m => m[1]));
const escape = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const quote = '"(?:[^"\\\\]|\\\\.)*"';
const field = (block, key) => {
  const match = block.match(new RegExp("^\\s*" + key + ":\\s*(?:isArabic\\s*\\?\\s*)?(" + quote + ")", "m"));
  return match ? JSON.parse(match[1]) : "";
};
const value = (block, key) => block.match(new RegExp("^\\s*" + key + ":\\s*(\\d+(?:\\.\\d+)?)\\b", "m"))?.[1];
const cat = (name) => {
  const body = source.match(new RegExp("  const " + name + " = \\[([\\s\\S]*?)^  \\];", "m"))?.[1];
  if (!body) throw new Error("Cannot find " + name + " in App.jsx");
  return body.split(/^    \{/m).slice(1).map(block => {
    const id = field(block, "id");
    const name = field(block, "name");
    const imageVar = block.match(/^\s*image:\s*(\w+)\s*,/m)?.[1];
    const image = imports.get(imageVar);
    if (!id || !/^[a-z0-9-]+$/.test(id) || !name || !image) {
      throw new Error("Incomplete share data for " + (id || name || imageVar));
    }
    const priceFrom = value(block, "priceFrom");
    const price = value(block, "price");
    const priceText = priceFrom !== undefined ? "يبدأ من " + Number(priceFrom).toLocaleString("en-US") + " جنيه"
      : price !== undefined ? Number(price).toLocaleString("en-US") + " جنيه"
      : "السعر عند الطلب";
    const description = field(block, "description") || [field(block, "type"), field(block, "systems"), field(block, "media")].filter(Boolean).join(" • ");
    return {id, name, image, description: [priceText, unavailable.has(id) ? "غير متوفر حاليًا" : "", description].filter(Boolean).join(" | ")};
  });
};

const tag = (name, value) => `    <meta property="${name}" content="${escape(value)}" />`;
const marker = /<!-- RAD_VISION_SHARE_START -->[\s\S]*?<!-- RAD_VISION_SHARE_END -->/;
const oldShare = /<meta\b[^>]*(?:property=["']og:[^"']+["']|name=["']twitter:[^"']+["'])[^>]*>/gi;
const heading = /<title>[\s\S]*?<\/title>/i;
const descriptionTag = /<meta\b[^>]*name=["']description["'][^>]*>/i;
const imageDir = path.join("dist", "share-images");
await mkdir(imageDir, { recursive: true });
let count = 0;
for (const [type, items] of [["p", cat("products")], ["t", cat("printers")]]) {
  const dest = path.join("dist", type);
  await mkdir(dest, {recursive:true});
  for (const item of items) {
    const ext = path.extname(item.image).toLowerCase();
    const imageName = item.id + ext;
    await copyFile(path.resolve("src", item.image), path.join(imageDir,imageName));
    const url = site + "/" + type + "/" + item.id;
    const imageUrl = site + "/share-images/" + imageName;
    const title = item.name + " | Rad Vision";
    const tags = [
      tag("og:type", "website"),
      tag("og:site_name", "Rad Vision"),
      tag("og:locale", "ar_EG"),
      tag("og:title", title),
      tag("og:description", item.description),
      tag("og:url", url),
      tag("og:image", imageUrl),
      tag("og:image:alt", item.name),
      `    <link rel="canonical" href="${escape(url)}" />`,
      '    <meta name="twitter:card" content="summary_large_image" />',
      `    <meta name="twitter:title" content="${escape(title)}" />`,
      `    <meta name="twitter:description" content="${escape(item.description)}" />`,
      `    <meta name="twitter:image" content="${escape(imageUrl)}" />`,
    ].join("\n");
    let html = template.replace(heading, () => `<title>${escape(title)}</title>`)
       .replace(descriptionTag, () => `<meta name="description" content="${escape(item.description)}" />`);
    html = marker.test(html) ? html.replace(marker, () => tags) : html.replace(oldShare, "").replace("</head>", () => tags + "\n</head>");
    await writeFile(path.join(dest,item.id + ".html"), html);
    count++;
  }
}
console.log(`Rad Vision: generated ${count} product/printer share pages.`);
