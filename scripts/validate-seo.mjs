import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const siteRoot = resolve(root, "Aura");
const config = JSON.parse(await readFile(resolve(root, "seo.config.json"), "utf8"));
const html = await readFile(resolve(siteRoot, "index.html"), "utf8");
const robots = await readFile(resolve(siteRoot, "robots.txt"), "utf8");
const sitemap = await readFile(resolve(siteRoot, "sitemap.xml"), "utf8");
const failures = [];
const check = (condition, message) => condition ? console.log(`OK  ${message}`) : failures.push(message);

const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1];
const ogUrl = html.match(/<meta\s+property="og:url"\s+content="([^"]+)"/i)?.[1];
const ogImage = html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/i)?.[1];
const twitterCard = html.match(/<meta\s+name="twitter:card"\s+content="([^"]+)"/i)?.[1];
const title = html.match(/<title>([^<]+)<\/title>/i)?.[1];
const description = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i)?.[1];
const h1s = [...html.matchAll(/<h1\b/gi)];
const imageTags = [...html.matchAll(/<img\b[^>]*>/gi)].map(([tag]) => tag);
const jsonLd = html.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i)?.[1];
const internalLinks = [...html.matchAll(/\b(?:href|src)="(?!https?:|mailto:|tel:|#)([^"?#]+)(?:[?#][^"]*)?"/gi)].map(([, path]) => path);
const anchors = [...html.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id);
const fragments = [...html.matchAll(/\bhref="#([^"]+)"/g)].map(([, id]) => id);

check(canonical === `${config.siteUrl.replace(/\/$/, "")}/`, "canonical apunta al origen canónico configurado");
check((html.match(/<link\s+rel="canonical"/gi) ?? []).length === 1, "hay exactamente un canonical");
check(ogUrl === canonical, "Open Graph usa la misma URL canónica");
check(Boolean(ogImage) && ogImage === `${config.siteUrl.replace(/\/$/, "")}${config.socialImage}`, "Open Graph usa la imagen social configurada");
check(twitterCard === "summary_large_image" && html.includes(ogImage ?? ""), "Twitter Card de imagen grande está configurada");
check(Boolean(title) && title.length <= 65, `title presente (${title?.length ?? 0} caracteres)`);
check(Boolean(description) && description.length >= 70 && description.length <= 170, `meta description presente (${description?.length ?? 0} caracteres)`);
check(h1s.length === 1, "existe un solo H1");
check(imageTags.every((tag) => /\balt="[^"]*"/.test(tag)), "todas las imágenes tienen atributo alt");
check(!/noindex/i.test(html), "no hay directiva noindex en la página");
check(Boolean(jsonLd) && (() => { try { JSON.parse(jsonLd); return true; } catch { return false; } })(), "JSON-LD es JSON válido");
check(jsonLd?.includes(config.siteUrl), "JSON-LD usa el origen central configurado");
check(robots.includes(`Sitemap: ${config.siteUrl.replace(/\/$/, "")}/sitemap.xml`), "robots.txt referencia el sitemap absoluto");
check(sitemap.includes(`<loc>${config.siteUrl.replace(/\/$/, "")}/</loc>`), "sitemap incluye la URL canónica absoluta");
check(/<urlset\b[\s\S]*<\/urlset>/.test(sitemap), "sitemap tiene estructura XML urlset");
check(fragments.every((id) => anchors.includes(id)), "los enlaces internos por fragmento tienen destino");
for (const path of new Set(internalLinks)) {
  try { await access(resolve(siteRoot, path)); check(true, `recurso local existe: ${path}`); }
  catch { check(false, `recurso local no encontrado: ${path}`); }
}
check(!/localhost|127\.0\.0\.1|\.pages\.dev|\.workers\.dev\/preview/i.test(html), "HTML no contiene referencias a localhost o previews");

if (failures.length) {
  console.error(`\n${failures.length} validación(es) fallida(s):\n- ${failures.join("\n- ")}`);
  process.exitCode = 1;
} else console.log("\nValidación SEO local completada.");
