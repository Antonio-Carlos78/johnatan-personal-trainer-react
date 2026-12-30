import { readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

const vite = await createServer({
  server: { middlewareMode: true, hmr: false },
  optimizeDeps: { noDiscovery: true, include: [] },
  appType: "custom",
});
try {
  const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
  const { profile } = await vite.ssrLoadModule("/src/data/content.js");
  const html = await readFile("dist/index.html", "utf8");
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Johnatan Bernardo",
    jobTitle: "Personal Trainer",
    sameAs: profile.instagram || undefined,
  };
  let meta = "";
  let robots = "User-agent: *\nAllow: /\n";
  if (profile.site) {
    const url = new URL("/", profile.site).href;
    person.url = url;
    if (profile.portrait) person.image = new URL(profile.portrait, url).href;
    const cover = new URL(profile.heroPhoto || "/gym.webp", url).href.replaceAll("&", "&amp;");
    meta = `<link rel="canonical" href="${url}">
      <meta property="og:url" content="${url}">
      <meta property="og:image" content="${cover}">`;
    robots += `Sitemap: ${url}sitemap.xml\n`;
    await writeFile(
      "dist/sitemap.xml",
      `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}</loc></url></urlset>`,
    );
  }
  await writeFile("dist/robots.txt", robots);
  const page = renderToString(createElement(App));
  await writeFile(
    "dist/index.html",
    html
      .replace(
        "</head>",
        () =>
          `${meta}<script type="application/ld+json">${JSON.stringify(person).replaceAll("<", "\\u003c")}</script></head>`,
      )
      .replace('<div id="root"></div>', () => `<div id="root">${page}</div>`),
  );
} finally {
  await vite.close();
}
