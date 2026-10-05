import { CHANGELOG } from "../data/changelog.js";

export const SITE = {
  name: "CapstoneCalc",
  tagline: "Every grade calculator a student needs",
  domain: "capstonecalc.app",
  adsenseClient: "ca-pub-6956651563030013",
};
export const UPDATED = CHANGELOG[0].date;
const UPDATED_HUMAN = new Date(UPDATED + "T12:00:00Z").toLocaleDateString("en-GB",
  { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const BUILD = Date.now().toString(36);

const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");

// Mortarboard logo — inline SVG, themed.
export const LOGO = `<svg class="logo-cap" viewBox="0 0 64 64" width="32" height="32" aria-hidden="true">
<polygon points="32,10 60,24 32,38 4,24" fill="var(--acc)"/>
<path d="M16 30v12c0 4 7 8 16 8s16-4 16-8V30l-16 8z" fill="var(--acc-deep)"/>
<rect x="57" y="24" width="3" height="16" rx="1.5" fill="var(--acc2)"/>
<circle cx="58.5" cy="42" r="3" fill="var(--acc2)"/>
</svg>`;

const FAVICON = "data:image/svg+xml," + encodeURIComponent(
`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0E7A5F"/><polygon points="32,12 58,25 32,38 6,25" fill="#fff"/><path d="M18 30v11c0 3.5 6.3 7 14 7s14-3.5 14-7V30l-14 7z" fill="#CFE9E0"/></svg>`);

export function page({ title, desc, canonical, h1, body, crumbs = [], schema = null }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="https://${SITE.domain}${canonical}">
<link rel="icon" href="${FAVICON}">
<meta name="theme-color" content="#F7F8FA">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="https://${SITE.domain}${canonical}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Nunito+Sans:opsz,wght@6..12,400;6..12,600;6..12,700;6..12,800&display=swap">
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${SITE.adsenseClient}" crossorigin="anonymous"></script>
${schema ? `<script type="application/ld+json">${JSON.stringify(schema)}</script>` : ""}
<link rel="stylesheet" href="/s.css?v=${BUILD}">
</head>
<body>
<header>
<a class="logo" href="/">${LOGO}<span class="wordmark">Capstone<b>Calc</b></span></a>
<span class="tag">${SITE.tagline}</span>
</header>
${crumbs.length ? `<nav class="crumbs">${crumbs.map((c,i)=>i<crumbs.length-1?`<a href="${c.href}">${esc(c.label)}</a>`:`<span>${esc(c.label)}</span>`).join(" › ")}</nav>` : ""}
<main>
<h1>${esc(h1)}</h1>
${body}
</main>
<footer>
<nav><a href="/">Final grade</a><a href="/study/">Free study help</a><a href="/guides/">Guides</a><a href="/weighted-grade-calculator/">Weighted</a><a href="/test-average-calculator/">Test average</a><a href="/gpa-calculator/">GPA</a><a href="/changelog/">Changelog</a><a href="/about/">About</a><a href="/contact/">Contact</a><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a></nav>
<p class="updated">Last updated <time datetime="${UPDATED}">${UPDATED_HUMAN}</time> — <a href="/changelog/">see what changed</a>.</p>
<p>&copy; ${new Date().getFullYear()} ${SITE.name}. Check your syllabus — your school's grading scale is the one that counts.</p>
</footer>
<button id="fab" aria-label="Calculate">🎓 Calculate</button>
<script src="/g.js?v=${BUILD}" defer></script>
</body>
</html>`;
}
