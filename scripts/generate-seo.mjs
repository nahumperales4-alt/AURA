import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const siteRoot = resolve(root, "Aura");
const config = JSON.parse(await readFile(resolve(root, "seo.config.json"), "utf8"));
const siteUrl = config.siteUrl.replace(/\/$/, "");
const homeUrl = `${siteUrl}/`;
const socialImage = `${siteUrl}${config.socialImage.startsWith("/") ? "" : "/"}${config.socialImage}`;
const escapeHtml = (value) => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

if (!/^https:\/\/[^/]+$/.test(siteUrl)) throw new Error(`siteUrl debe ser un origen HTTPS sin ruta: ${config.siteUrl}`);

const graph = [
  {
    "@type": "Organization",
    "@id": `${homeUrl}#organization`,
    name: config.siteName,
    url: homeUrl,
    logo: socialImage,
    slogan: config.slogan,
    description: config.organizationDescription,
  },
  {
    "@type": "WebSite",
    "@id": `${homeUrl}#website`,
    url: homeUrl,
    name: config.siteName,
    inLanguage: config.language,
    publisher: { "@id": `${homeUrl}#organization` },
  },
];

const head = `  <title>${escapeHtml(config.pageTitle)}</title>
  <meta name="description" content="${escapeHtml(config.description)}">
  <link rel="canonical" href="${homeUrl}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${escapeHtml(config.siteName)}">
  <meta property="og:title" content="${escapeHtml(config.pageTitle)}">
  <meta property="og:description" content="${escapeHtml(config.description)}">
  <meta property="og:url" content="${homeUrl}">
  <meta property="og:locale" content="${escapeHtml(config.locale)}">
  <meta property="og:image" content="${socialImage}">
  <meta property="og:image:width" content="${config.socialImageWidth}">
  <meta property="og:image:height" content="${config.socialImageHeight}">
  <meta property="og:image:alt" content="${escapeHtml(config.siteName)} — ${escapeHtml(config.slogan)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(config.pageTitle)}">
  <meta name="twitter:description" content="${escapeHtml(config.description)}">
  <meta name="twitter:image" content="${socialImage}">
  <script type="application/ld+json">\n${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2).split("\n").map((line) => `  ${line}`).join("\n")}\n  </script>`;

const indexPath = resolve(siteRoot, "index.html");
const html = await readFile(indexPath, "utf8");
const marker = /<!-- SEO:START[^]*?-->[^]*?<!-- SEO:END -->\r?/;
if (!marker.test(html)) throw new Error("No se encontraron los marcadores SEO:START/SEO:END en index.html");
await writeFile(indexPath, html.replace(marker, `<!-- SEO:START — generated from seo.config.json with node scripts/generate-seo.mjs -->\n${head}\n  <!-- SEO:END -->`), "utf8");

await writeFile(resolve(siteRoot, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${homeUrl}sitemap.xml\n`, "utf8");
await writeFile(resolve(siteRoot, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${homeUrl}</loc>\n  </url>\n</urlset>\n`, "utf8");
console.log(`SEO estático generado para ${homeUrl}`);
