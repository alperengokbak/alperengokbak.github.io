import { mkdir, writeFile, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const FEED_URL = "https://medium.com/feed/@alperengokbak";
const IMAGE_DIR = join(process.cwd(), "src/assets/blog-covers/generated");
const OUT_FILE = join(process.cwd(), "src/data/blogs.generated.js");

const cdata = (value) => value?.replace(/^<!\[CDATA\[/, "").replace(/\]\]>$/, "").trim();
const pick = (block, tag) => cdata(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`).exec(block)?.[1]);

const decodeEntities = (s) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ");

const cleanUrl = (url) => url.split("?")[0];

const slugify = (url) => {
  const tail = cleanUrl(url).split("/").pop() ?? "post";

  return tail.toLowerCase().replace(/[^a-z0-9-]/g, "-").slice(0, 80);
};

const summarise = (html) => {
  const withoutTags = html
    .replace(/<figure[\s\S]*?<\/figure>/g, " ")
    .replace(/<[^>]+>/g, " ");
  const text = decodeEntities(withoutTags).replace(/\s+/g, " ").trim();
  if (text.length <= 200) return text;

  return `${text.slice(0, 200).replace(/\s+\S*$/, "")}…`;
};

const formatDate = (pubDate) => {
  const d = new Date(pubDate);
  if (Number.isNaN(d.getTime())) return pubDate;
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
};

// A cover whose four corners share one colour is artwork on a flat background (a logo, a
// diagram). Those can be letterboxed on that colour instead of being cropped mid-word.
// Photos return null and keep the cover crop.
export async function flatEdgeColour(webpBuffer) {
  const { data, info } = await sharp(webpBuffer).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const at = (x, y) => {
    const i = (y * info.width + x) * info.channels;
    return [data[i], data[i + 1], data[i + 2]];
  };
  const corners = [at(2, 2), at(info.width - 3, 2), at(2, info.height - 3), at(info.width - 3, info.height - 3)];
  const flat = corners.every((c) => c.every((channel, k) => Math.abs(channel - corners[0][k]) <= 6));
  return flat ? `rgb(${corners[0].join(" ")})` : null;
}

async function downloadCover(imageUrl, slug) {
  const source = imageUrl.replace(/\/max\/\d+\//, "/max/1024/");
  const response = await fetch(source);
  if (!response.ok) throw new Error(`cover download failed (${response.status})`);

  const file = `${slug}.webp`;
  const output = await sharp(Buffer.from(await response.arrayBuffer()))
    .resize({ width: 800, withoutEnlargement: true })
    .webp({ quality: 72 })
    .toBuffer();

  await writeFile(join(IMAGE_DIR, file), output);
  return { file, bytes: output.byteLength, bg: await flatEdgeColour(output) };
}

const xml = await fetch(FEED_URL).then((r) => {
  if (!r.ok) throw new Error(`Feed request failed: ${r.status}`);
  return r.text();
});

const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]);
if (items.length === 0) throw new Error("Feed returned no items — refusing to overwrite blogs.generated.js");

await mkdir(IMAGE_DIR, { recursive: true });

const posts = [];
for (const block of items) {
  const link = pick(block, "link");
  const title = pick(block, "title");
  if (!link || !title) continue;

  const slug = slugify(link);
  const content = new RegExp("<content:encoded>([\\s\\S]*?)</content:encoded>").exec(block)?.[1] ?? "";
  const decodedContent = decodeEntities(cdata(content) ?? "");
  const categories = [...block.matchAll(/<category>([\s\S]*?)<\/category>/g)]
    .map((m) => cdata(m[1]))
    .filter(Boolean);

  const imageUrl = /<img[^>]+src="([^"]+)"/.exec(decodedContent)?.[1];
  let imageFile = null;
  let imageBytes = 0;
  let imageBg = null;
  if (imageUrl) {
    try {
      ({ file: imageFile, bytes: imageBytes, bg: imageBg } = await downloadCover(imageUrl, slug));
    } catch (error) {
      console.warn(`  ! ${slug}: ${error.message} — post will render without a cover`);
    }
  }

  posts.push({
    slug,
    title: decodeEntities(title),
    href: cleanUrl(link),
    date: formatDate(pick(block, "pubDate")),
    summary: summarise(decodedContent),
    tags: categories.slice(0, 3).map((c) => c.replace(/-/g, " ")),
    imageFile,
    imageBg,
  });
  const weight = imageBytes ? ` (${(imageBytes / 1024).toFixed(0)} kB cover)` : "";
  console.log(`  ${posts.length}. ${posts.at(-1).title.slice(0, 58)}${weight}`);
}

const withCovers = posts.filter((p) => p.imageFile);
const importLines = withCovers
  .map((p, i) => `import cover${i} from "../assets/blog-covers/generated/${p.imageFile}";`)
  .join("\n");
const coverFor = new Map(withCovers.map((p, i) => [p.slug, `cover${i}`]));

const body = posts
  .map((p) => {
    const image = coverFor.get(p.slug) ?? "null";
    return `  {
    slug: ${JSON.stringify(p.slug)},
    title: ${JSON.stringify(p.title)},
    href: ${JSON.stringify(p.href)},
    date: ${JSON.stringify(p.date)},
    summary: ${JSON.stringify(p.summary)},
    tags: ${JSON.stringify(p.tags)},
    image: ${image},
    imageBg: ${JSON.stringify(p.imageBg)},
  },`;
  })
  .join("\n");

const output = `// GENERATED by scripts/sync-blogs.mjs — do not edit by hand.
// Source: ${FEED_URL}
// Curation (topic label, accent colour, pinned older posts) lives in src/data/blogs.js.
${importLines}

export const generatedPosts = [
${body}
];
`;

const previous = existsSync(OUT_FILE) ? await readFile(OUT_FILE, "utf8") : "";
if (previous === output) {
  console.log("\nNo change.");
} else {
  await writeFile(OUT_FILE, output);
  console.log(`\n${posts.length} posts written to src/data/blogs.generated.js`);
}
