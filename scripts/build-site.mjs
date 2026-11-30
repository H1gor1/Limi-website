import { mkdir, readFile, writeFile } from "node:fs/promises";
import { COPY } from "../public/copy.mjs";

const publicDir = new URL("../public/", import.meta.url);
const origin = "https://limi.higorlino.dev";
const repo = "https://github.com/H1gor1/Limi";

const locales = {
  en: {
    lang: "en",
    locale: "en_US",
    path: "/",
    title: "Limi — Share a Mouse and Keyboard Across Computers",
    description: "Share one mouse and keyboard across Linux, Windows, and macOS on your local network. Limi is free and open source, with clipboard, file, and audio sharing.",
    imageAlt: "Limi: two computers, one mouse and keyboard. Linux, Windows, and macOS.",
  },
  pt: {
    lang: "pt-BR",
    locale: "pt_BR",
    path: "/pt/",
    title: "Limi — Compartilhe Mouse e Teclado entre Computadores",
    description: "Compartilhe mouse e teclado, área de transferência, arquivos e áudio pela rede local. Limi é gratuito e de código aberto para Windows, Linux e macOS.",
    imageAlt: "Limi: dois computadores, um mouse e teclado. Linux, Windows e macOS.",
  },
};

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function seoMetadata(language) {
  const page = locales[language];
  const otherPage = locales[language === "pt" ? "en" : "pt"];
  const url = origin + page.path;
  const image = `${origin}/assets/social-${language}.jpg`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": origin + "/#website",
        name: "Limi",
        url: origin + "/",
        inLanguage: Object.values(locales).map(({ lang }) => lang),
      },
      {
        "@type": "SoftwareApplication",
        "@id": origin + "/#limi",
        name: "Limi",
        url: origin + "/",
        description: page.description,
        operatingSystem: ["Linux", "Windows", "macOS"],
        applicationCategory: "UtilitiesApplication",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: 0, url: url + "#download" },
        license: "https://spdx.org/licenses/MIT.html",
        downloadUrl: url + "#download",
        sameAs: repo,
        image,
      },
    ],
  };

  return [
    `<title>${escapeHtml(page.title)}</title>`,
    `<meta name="description" content="${escapeHtml(page.description)}">`,
    '<meta name="robots" content="max-image-preview:large">',
    `<link rel="canonical" href="${url}">`,
    ...Object.values(locales).map(({ lang, path }) =>
      `<link rel="alternate" hreflang="${lang}" href="${origin + path}">`),
    `<link rel="alternate" hreflang="x-default" href="${origin}/">`,
    '<link rel="describedby" href="/llms.txt">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Limi">',
    `<meta property="og:title" content="${escapeHtml(page.title)}">`,
    `<meta property="og:description" content="${escapeHtml(page.description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:locale" content="${page.locale}">`,
    `<meta property="og:locale:alternate" content="${otherPage.locale}">`,
    `<meta property="og:image" content="${image}">`,
    '<meta property="og:image:type" content="image/jpeg">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${escapeHtml(page.imageAlt)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${escapeHtml(page.title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(page.description)}">`,
    `<meta name="twitter:image" content="${image}">`,
    `<meta name="twitter:image:alt" content="${escapeHtml(page.imageAlt)}">`,
    '<script type="application/ld+json">',
    JSON.stringify(structuredData, null, 2).replaceAll("<", "\\u003c").replace(/^/gm, "  "),
    "</script>",
  ].join("\n").replace(/^/gm, "  ");
}

function renderPage(source, language) {
  const { lang } = locales[language];
  const copy = COPY[language];
  const translate = (key) => {
    if (!Object.hasOwn(copy, key)) throw new Error(`Missing ${lang} translation for ${key}`);
    return escapeHtml(copy[key]);
  };

  return source
    .replace('<html lang="en"', `<html lang="${lang}"`)
    .replace(/(  <!-- SEO metadata start -->\n)[\s\S]*?(  <!-- SEO metadata end -->)/,
      (_, start, end) => start + seoMetadata(language) + "\n" + end)
    .replace(/(<([a-z][a-z\d]*)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>)(\s*)[^<]*?(\s*)(<\/\2>)/gi,
      (_, opening, _tag, key, before, after, closing) => opening + before + translate(key) + after + closing)
    .replace(/aria-label="[^"]*"\s+data-i18n-aria="([^"]+)"/g,
      (_, key) => `aria-label="${translate(key)}" data-i18n-aria="${key}"`)
    .replace(/(<a class="lang-btn"[^>]*\slang="([^"]+)"[^>]*?)( aria-current="page")?>/g,
      (_, link, linkLang) => link + (linkLang === lang ? ' aria-current="page">' : ">"));
}

const source = await readFile(new URL("index.html", publicDir), "utf8");
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...Object.values(locales).map(({ path }) => `  <url><loc>${origin + path}</loc></url>`),
  "</urlset>",
  "",
].join("\n");

const output = {
  "index.html": renderPage(source, "en"),
  "pt/index.html": renderPage(source, "pt")
    .replace("<!DOCTYPE html>", "<!DOCTYPE html>\n<!-- Generated by scripts/build-site.mjs. -->"),
  "sitemap.xml": sitemap,
};

if (process.argv.includes("--check")) {
  for (const [file, contents] of Object.entries(output)) {
    if (await readFile(new URL(file, publicDir), "utf8") !== contents) {
      console.error(`${file} is out of date. Run node scripts/build-site.mjs.`);
      process.exitCode = 1;
    }
  }
} else {
  await mkdir(new URL("pt/", publicDir), { recursive: true });
  for (const [file, contents] of Object.entries(output)) {
    await writeFile(new URL(file, publicDir), contents);
  }
}
