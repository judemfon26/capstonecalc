import fs from "fs";
import path from "path";
import { SCALE, pct, letterFor, gradeWord, neededOnFinal, gpaLetter, gpaPercent, round1, round2 } from "./lib/grades.js";
import { TIPS, FAQS } from "./data/content.js";
import { ARTICLES } from "./data/articles.js";
import { page, SITE, BUILD } from "./lib/template.js";

const OUT = "dist";
const urls = [];
fs.rmSync(OUT, { recursive: true, force: true });
const write = (route, html) => {
  const dir = path.join(OUT, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
  urls.push(route.endsWith("/") ? route : route + "/");
};
function hash(str) { let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0; }
const pickN = (arr, seed, n) => {
  const out = [], used = new Set(); let h = hash(seed);
  while (out.length < n && used.size < arr.length) {
    h = (h * 1103515245 + 12345) >>> 0; const i = h % arr.length;
    if (!used.has(i)) { used.add(i); out.push(arr[i]); } }
  return out; };
const toneOf = p => p >= 80 ? "good" : p >= 60 ? "warn" : "bad";
const faqBlock = f => `<section class="prose"><h2>Common questions</h2>${
  f.map(x => `<details><summary>${x.q}</summary><p>${x.a}</p></details>`).join("")}</section>`;
const faqSchema = f => ({ "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: f.map(x => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })) });
const tipsBlock = (seed, n) => `<section class="prose"><h2>Worth knowing</h2>${
  pickN(TIPS, seed, n).map(t => `<h3>${t.h}</h3><p>${t.p}</p>`).join("")}</section>`;
const scaleTable = () => `<table><thead><tr><th>Letter</th><th>Percent</th></tr></thead><tbody>${
  SCALE.map(([L, min], i) => { const max = i === 0 ? 100 : SCALE[i - 1][1] - 0.01;
    return `<tr><td><span class="L ${toneOf(min)}">${L}</span></td><td>${min === 0 ? "below 60" : `${min}–${i === 0 ? 100 : round2(max)}`}%</td></tr>`; }).join("")}</tbody></table>`;
const hubCards = except => `<section class="related"><h2>More grade tools</h2><ul class="cards">${[
  ["/", "Final Grade Calculator", "What do I need on the final?"],
  ["/weighted-grade-calculator/", "Weighted Grade Calculator", "Category weights, done right"],
  ["/test-average-calculator/", "Test Average Calculator", "Quiz & test score averages"],
  ["/gpa-calculator/", "GPA Calculator", "4.0-scale, credit-weighted"],
  ["/grading-scale/", "Grading Scale", "Letter ↔ percent conversion"],
  ["/guides/", "Grade & GPA Guides", "How grading really works"],
].filter(c => c[0] !== except).map(c => `<li><a href="${c[0]}"><strong>${c[1]}</strong><span>${c[2]}</span></a></li>`).join("")}</ul></section>`;

// ---------------- widgets (server-rendered, client-powered) ----------------
const finalWidget = (cur = 85, w = 20, tgt = 90) => `<section class="calc" data-kind="final"><div class="calc-body">
<div class="frow">
<div class="field"><label>Current grade %</label><input class="in-current" type="number" inputmode="decimal" min="0" max="120" value="${cur}"></div>
<div class="field"><label>Final worth %</label><input class="in-weight" type="number" inputmode="decimal" min="1" max="99" value="${w}"></div>
<div class="field"><label>Grade you want %</label><input class="in-target" type="number" inputmode="decimal" min="0" max="110" value="${tgt}"></div>
</div>
<button class="go" type="button"><span class="ic">🎓</span> Calculate</button>
<p class="hint">Runs entirely in your browser — nothing is saved or sent anywhere.</p>
</div></section>`;
const avgWidget = () => `<section class="calc" data-kind="average"><div class="calc-body">
<div class="frow score-row"><div class="field"><label>Score %</label><input type="number" inputmode="decimal" min="0" max="120" placeholder="88"></div>
<div class="field"><label>Score %</label><input type="number" inputmode="decimal" min="0" max="120" placeholder="92"></div>
<div class="field"><label>Score %</label><input type="number" inputmode="decimal" min="0" max="120" placeholder="75"></div></div>
<div class="rowbtn"><button class="go" type="button"><span class="ic">🎓</span> Average my scores</button>
<button class="addrow" type="button" data-tpl=".score-row">+ More scores</button></div>
<p class="hint">Add as many scores as you like · everything stays in your browser.</p>
</div></section>`;
const weightedWidget = () => `<section class="calc" data-kind="weighted"><div class="calc-body">
${["Homework", "Midterm", "Final"].map((n, i) => `<div class="frow w-row">
<div class="field"><label>Category</label><input type="text" value="${n}"></div>
<div class="field"><label>Grade %</label><input class="w-grade" type="number" inputmode="decimal" min="0" max="120" placeholder="${[88, 76, 0][i] || ""}"></div>
<div class="field"><label>Weight %</label><input class="w-weight" type="number" inputmode="decimal" min="0" max="100" placeholder="${[20, 40, 40][i]}"></div></div>`).join("")}
<div class="rowbtn"><button class="go" type="button"><span class="ic">🎓</span> Calculate weighted grade</button>
<button class="addrow" type="button" data-tpl=".w-row">+ Add category</button></div>
<p class="hint">Weights that don't total 100% are normalized automatically.</p>
</div></section>`;
const gpaWidget = () => `<section class="calc" data-kind="gpa"><div class="calc-body">
${[1, 2, 3].map(() => `<div class="frow g-row">
<div class="field"><label>Course</label><input type="text" placeholder="Course name"></div>
<div class="field"><label>Grade</label><select class="g-grade"><option value="">—</option>${["A+","A","A-","B+","B","B-","C+","C","C-","D+","D","D-","F"].map(L => `<option>${L}</option>`).join("")}</select></div>
<div class="field"><label>Credits</label><input class="g-credits" type="number" inputmode="decimal" min="0.5" max="12" placeholder="3"></div></div>`).join("")}
<div class="rowbtn"><button class="go" type="button"><span class="ic">🎓</span> Calculate GPA</button>
<button class="addrow" type="button" data-tpl=".g-row">+ Add course</button></div>
<p class="hint">Unweighted 4.0 scale (A+ = 4.0, steps of 0.3). Your registrar's number is official.</p>
</div></section>`;

// ---------------- programmatic set A: X out of Y ----------------
const DENOMS = { 10: 1, 12: 1, 15: 1, 16: 1, 20: 1, 25: 1, 30: 1, 40: 2, 50: 2, 60: 3, 80: 4, 100: 5 };
const scoreSlug = (n, d) => `${n}-out-of-${d}`;
const scorePages = [];
for (const [dStr, step] of Object.entries(DENOMS)) {
  const d = +dStr;
  for (let n = Math.ceil(d * 0.4); n <= d; n += step) scorePages.push([n, d]);
}
for (const [n, d] of scorePages) {
  const p = pct(n, d), L = letterFor(p), t = toneOf(p);
  const near = scorePages.filter(([n2, d2]) => d2 === d && Math.abs(n2 - n) <= 2 * (DENOMS[d]) && n2 !== n).slice(0, 4);
  const same = scorePages.filter(([n2, d2]) => d2 !== d && Math.abs(pct(n2, d2) - p) < 0.6).slice(0, 4);
  const forA = Math.ceil(d * 0.9), forB = Math.ceil(d * 0.8), forC = Math.ceil(d * 0.7);
  const faqs = pickN(FAQS, "s" + n + "_" + d, 2);
  write(`/grade/${scoreSlug(n, d)}`, page({
    title: `${n} out of ${d} as a Grade — ${p}% (${L}) | ${SITE.name}`,
    desc: `${n} out of ${d} is ${p}%, which is ${L === "A+" || L === "A" || L === "A-" ? "an" : "a"} ${L} on the standard US grading scale — ${gradeWord(p)}. See nearby scores and what you'd need for an A.`,
    canonical: `/grade/${scoreSlug(n, d)}/`,
    h1: `What Grade Is ${n} out of ${d}?`,
    crumbs: [{ href: "/", label: "CapstoneCalc" }, { href: "/grading-scale/", label: "Grades" }, { label: `${n}/${d}` }],
    schema: faqSchema(faqs),
    body: `<p class="lede"><strong>${n} out of ${d}</strong> is <strong>${p}%</strong> — ${L === "A+" || L === "A" || L === "A-" ? "an" : "a"} <strong>${L}</strong> on the standard US scale, ${gradeWord(p)}.</p>
<ul class="pills">
<li data-copy="${n}/${d} = ${p}% (${L})"><div class="k">Percentage</div><div class="v">${p}%</div></li>
<li data-copy="${n}/${d} = ${p}% (${L})"><div class="k">Letter grade</div><div class="v"><span class="L ${t}">${L}</span></div></li>
<li data-copy="Missed ${d - n} of ${d}"><div class="k">Missed</div><div class="v">${d - n} pt${d - n === 1 ? "" : "s"}</div></li>
<li data-copy="Need ${forA}/${d} for an A"><div class="k">For an A (90%)</div><div class="v">${forA}/${d}</div></li>
</ul>
<h2>Score breakdown for a ${d}-point test</h2>
<table><thead><tr><th>Score</th><th>Percent</th><th>Letter</th></tr></thead><tbody>
${[forA, forB, forC].filter((v, i, a) => a.indexOf(v) === i).map(v => { const pp = pct(v, d);
    return `<tr><td>${v}/${d}</td><td>${pp}%</td><td><span class="L ${toneOf(pp)}">${letterFor(pp)}</span></td></tr>`; }).join("")}
<tr><td><strong>${n}/${d}</strong></td><td><strong>${p}%</strong></td><td><span class="L ${t}"><strong>${L}</strong></span></td></tr>
</tbody></table>
<section class="prose"><h2>How this is calculated</h2><p>Divide the points earned by the points possible and multiply by 100: ${n} ÷ ${d} × 100 = <strong>${p}%</strong>. On the common 10-point-band scale that lands in the ${L} range${p >= 90 ? "" : ` — you'd have needed ${forA}/${d} to reach the A band`}.</p></section>
${near.length ? `<section class="related"><h2>Nearby scores on ${d} points</h2><ul class="links">${near.map(([n2]) => `<li><a href="/grade/${scoreSlug(n2, d)}/">${n2} out of ${d}</a></li>`).join("")}</ul></section>` : ""}
${same.length ? `<section class="related"><h2>Same grade, different test</h2><ul class="links">${same.map(([n2, d2]) => `<li><a href="/grade/${scoreSlug(n2, d2)}/">${n2} out of ${d2}</a></li>`).join("")}</ul></section>` : ""}
${faqBlock(faqs)}
${hubCards("")}`,
  }));
}

// ---------------- programmatic set B: what do I need on my final ----------------
const CURS = []; for (let c = 60; c <= 95; c++) CURS.push(c);
for (const cur of CURS) {
  const weights = [10, 15, 20, 25, 30, 40, 50];
  const targets = [["A", 90], ["B", 80], ["C", 70], ["Pass (D)", 60]];
  const w20 = tgt => neededOnFinal(cur, 0.2, tgt);
  const faqs = pickN(FAQS, "f" + cur, 2);
  write(`/final-grade/${cur}`, page({
    title: `I Have a ${cur} — What Do I Need on My Final? | ${SITE.name}`,
    desc: `With a ${cur}% going into the final: you need ${Math.max(0, w20(90))}% for an A or ${Math.max(0, w20(80))}% for a B if the final is worth 20%. Full table for every common final weight.`,
    canonical: `/final-grade/${cur}/`,
    h1: `I Have a ${cur} in the Class — What Do I Need on the Final?`,
    crumbs: [{ href: "/", label: "Final grade calculator" }, { label: `Current grade ${cur}%` }],
    schema: faqSchema(faqs),
    body: `<p class="lede">Going into the final with a <strong>${cur}%</strong>: if the final is worth the typical <strong>20%</strong>, you need <strong>${w20(90) > 100 ? "more than a perfect score (an A isn't reachable)" : Math.max(0, w20(90)) + "% for an A"}</strong>${w20(80) <= 100 ? ` and <strong>${Math.max(0, w20(80))}% for a B</strong>` : ""}. Every common weight is below — or set your exact numbers in the calculator.</p>
${finalWidget(cur, 20, 90)}
<h2>What you need at every final-exam weight</h2>
<table><thead><tr><th>Final worth</th>${targets.map(([n]) => `<th>For ${n}</th>`).join("")}</tr></thead><tbody>
${weights.map(w => `<tr><td>${w}%</td>${targets.map(([, t]) => {
      const need = neededOnFinal(cur, w / 100, t);
      const cell = need <= 0 ? `<span class="L good">Locked in ✓</span>` : need > 100 ? `<span class="L bad">Not possible</span>` : `<span class="L ${need <= 85 ? "good" : "warn"}">${need}%</span>`;
      return `<td>${cell}</td>`; }).join("")}</tr>`).join("")}
</tbody></table>
<section class="prose"><h2>Reading this table</h2><p>"Locked in" means even a zero on the final keeps that grade. "Not possible" means a perfect final still wouldn't get you there — with a ${cur}% and a heavily weighted final, your ceiling is ${round1(cur * 0.5 + 100 * 0.5)}% (50% weight) to ${round1(cur * 0.9 + 100 * 0.1)}% (10% weight). The math: needed = (target − current × (1 − weight)) ÷ weight.</p></section>
${tipsBlock("ft" + cur, 2)}
${faqBlock(faqs)}
<section class="related"><h2>Different current grade?</h2><ul class="links">${
      [cur - 2, cur - 1, cur + 1, cur + 2].filter(c => c >= 60 && c <= 95).map(c => `<li><a href="/final-grade/${c}/">I have a ${c}</a></li>`).join("")
    }<li><a href="/">Full calculator</a></li></ul></section>
${hubCards("/")}`,
  }));
}

// ---------------- programmatic set C: is a X.X GPA good ----------------
for (let g10 = 20; g10 <= 40; g10++) {
  const g = g10 / 10, gs = g.toFixed(1), slug = gs.replace(".", "-");
  const L = gpaLetter(g), pc = gpaPercent(g);
  const band = g >= 3.7 ? "puts you in the top tier — competitive for the most selective graduate programs, scholarships and honors lists"
    : g >= 3.4 ? "is comfortably above the typical US college average (around 3.1) and competitive for most graduate programs and internships"
    : g >= 3.0 ? "sits right around the national college average — solid standing, and many opportunities list 3.0 as their cutoff"
    : g >= 2.5 ? "is below the typical college average; many internships and grad programs screen at 3.0, so an upward trend matters from here"
    : "is in academic-warning territory at many schools, which typically set 2.0 as the good-standing floor — worth a conversation with an advisor";
  const faqs = pickN(FAQS, "g" + gs, 2);
  write(`/is-a-${slug}-gpa-good`, page({
    title: `Is a ${gs} GPA Good? Letter Grade & What It Means | ${SITE.name}`,
    desc: `A ${gs} GPA is roughly ${L === "A" || L === "A-" ? "an" : "a"} ${L} average (about ${pc}%) on the 4.0 scale. What it means for college, internships and grad school.`,
    canonical: `/is-a-${slug}-gpa-good/`,
    h1: `Is a ${gs} GPA Good?`,
    crumbs: [{ href: "/gpa-calculator/", label: "GPA calculator" }, { label: `${gs} GPA` }],
    schema: faqSchema(faqs),
    body: `<p class="lede">A <strong>${gs} GPA</strong> on the unweighted 4.0 scale is roughly ${L === "A" || L === "A-" ? "an" : "a"} <strong>${L} average</strong> — about <strong>${pc}%</strong> — and it ${band}.</p>
<ul class="pills">
<li data-copy="${gs} GPA ≈ ${L} average (${pc}%)"><div class="k">Letter average</div><div class="v"><span class="L ${g >= 3 ? "good" : g >= 2 ? "warn" : "bad"}">${L}</span></div></li>
<li data-copy="${gs} GPA ≈ ${pc}%"><div class="k">Percent equivalent</div><div class="v">≈${pc}%</div></li>
<li data-copy="College average GPA ≈ 3.1"><div class="k">US college average</div><div class="v">≈3.1</div></li>
</ul>
<section class="prose"><h2>Context that matters more than the number</h2><p>GPA is read alongside course rigor and trajectory. A ${gs} earned in a demanding major with an upward trend reads better than the same number from an easy schedule that's sliding. ${g < 4 ? `Mathematically, raising a ${gs} takes time: one straight-A semester of 15 credits moves a 60-credit GPA by only ${round2(((4 - g) * 15) / 75)} points — which is why starting the climb early beats a senior-year sprint.` : "A perfect 4.0 says consistency; protect it by balancing course loads rather than avoiding challenge entirely."}</p></section>
<h2>Raise it — calculate your exact GPA</h2>
${gpaWidget()}
${faqBlock(faqs)}
<section class="related"><h2>Other GPAs</h2><ul class="links">${
      [g10 - 2, g10 - 1, g10 + 1, g10 + 2].filter(x => x >= 20 && x <= 40).map(x => { const xs = (x / 10).toFixed(1);
        return `<li><a href="/is-a-${xs.replace(".", "-")}-gpa-good/">${xs} GPA</a></li>`; }).join("")}</ul></section>
${hubCards("/gpa-calculator/")}`,
  }));
}

// ---------------- hubs ----------------
write("/weighted-grade-calculator", page({
  title: `Weighted Grade Calculator — Category Weights Done Right | ${SITE.name}`,
  desc: `Calculate your class grade from category weights (homework 20%, midterm 40%…). Handles any number of categories and normalizes weights automatically.`,
  canonical: "/weighted-grade-calculator/", h1: "Weighted Grade Calculator",
  crumbs: [{ href: "/", label: "CapstoneCalc" }, { label: "Weighted grade" }],
  schema: faqSchema(pickN(FAQS, "wh", 3)),
  body: `<p class="lede">Most courses don't average scores equally — they weight categories. Enter each category's grade and its share of the course to get your true current standing.</p>
${weightedWidget()}
<section class="prose"><h2>How weighted grades work</h2><p>Each category grade is multiplied by its weight, the results are summed, and the total is divided by the combined weight. If homework (20%) sits at 95, the midterm (40%) at 78 and the final (40%) is still ahead, your current grade is (95×20 + 78×40) ÷ 60 = <strong>83.7%</strong> — not the 86.5 a plain average would claim.</p></section>
${tipsBlock("whub", 3)}
${faqBlock(pickN(FAQS, "wh", 3))}
${hubCards("/weighted-grade-calculator/")}`,
}));
write("/test-average-calculator", page({
  title: `Test Average Calculator — Quiz & Exam Score Average | ${SITE.name}`,
  desc: `Average any number of test or quiz scores instantly and see the letter grade. Free, private, runs in your browser.`,
  canonical: "/test-average-calculator/", h1: "Test Average Calculator",
  crumbs: [{ href: "/", label: "CapstoneCalc" }, { label: "Test average" }],
  schema: faqSchema(pickN(FAQS, "th", 3)),
  body: `<p class="lede">Drop in your quiz and test scores, get the average and its letter grade. Add as many rows as the semester threw at you.</p>
${avgWidget()}
<section class="prose"><h2>When a plain average is the right tool</h2><p>Use this when every score counts equally — a quiz category where each quiz has the same weight, or a quick "where am I" check across exams. If your syllabus assigns different percentages to homework, midterms and finals, use the <a href="/weighted-grade-calculator/">weighted calculator</a> instead; the plain average will mislead you exactly when it matters.</p></section>
${scaleTable()}
${tipsBlock("thub", 2)}
${faqBlock(pickN(FAQS, "th", 3))}
${hubCards("/test-average-calculator/")}`,
}));
write("/gpa-calculator", page({
  title: `GPA Calculator — 4.0 Scale, Credit-Weighted | ${SITE.name}`,
  desc: `Calculate your GPA on the 4.0 scale with credit weighting. Add courses, pick letter grades, done — nothing stored, nothing sent.`,
  canonical: "/gpa-calculator/", h1: "GPA Calculator",
  crumbs: [{ href: "/", label: "CapstoneCalc" }, { label: "GPA" }],
  schema: faqSchema(pickN(FAQS, "gh", 3)),
  body: `<p class="lede">Letter grades in, credit-weighted GPA out — the standard unweighted 4.0 scale used by most US colleges.</p>
${gpaWidget()}
<section class="prose"><h2>How GPA is computed</h2><p>Each letter grade maps to grade points (A = 4.0, A- = 3.7, B+ = 3.3 …), each course's points are multiplied by its credit hours, and the total is divided by total credits. A 3-credit A and a 1-credit C average to 3.5, not 3.0 — credits matter.</p></section>
<section class="related"><h2>What does your GPA mean?</h2><ul class="links">${
    [40, 38, 37, 35, 33, 30, 27, 25].map(x => { const xs = (x / 10).toFixed(1);
      return `<li><a href="/is-a-${xs.replace(".", "-")}-gpa-good/">Is a ${xs} good?</a></li>`; }).join("")}</ul></section>
${tipsBlock("ghub", 2)}
${faqBlock(pickN(FAQS, "gh", 3))}
${hubCards("/gpa-calculator/")}`,
}));
write("/grading-scale", page({
  title: `US Grading Scale — Letter Grades to Percentages | ${SITE.name}`,
  desc: `The standard US letter grading scale: A+ through F with percentage cutoffs, plus quick score lookups for common test sizes.`,
  canonical: "/grading-scale/", h1: "The US Grading Scale, Explained",
  crumbs: [{ href: "/", label: "CapstoneCalc" }, { label: "Grading scale" }],
  body: `<p class="lede">The most common US scale maps percentages to letters in 10-point bands, with plus/minus splitting each band. Your syllabus can override any of it — this is the default, not the law.</p>
${scaleTable()}
<section class="related"><h2>Quick lookups: what grade is…</h2><ul class="links">${
    [[18, 20], [15, 20], [42, 50], [45, 50], [8, 10], [22, 25], [27, 30], [70, 80], [85, 100], [13, 15], [36, 40], [55, 60]]
      .map(([n, d]) => `<li><a href="/grade/${n}-out-of-${d}/">${n} out of ${d}</a></li>`).join("")}</ul></section>
<section class="prose"><h2>Where the 10-point scale came from</h2><p>The 90/80/70/60 banding became the de-facto US standard in the 20th century because it made mental math easy in a 100-point world. Plenty of alternatives exist — 7-point scales at some universities (93/85/77…), pure curve-based grading, and competency scales that skip letters entirely. When your class uses one of those, the percentages here won't match, but the calculators still will: they work from whatever cutoffs you have.</p></section>
${tipsBlock("scale", 2)}
${hubCards("/grading-scale/")}`,
}));

// ---------------- guides ----------------
for (const a of ARTICLES) {
  write(`/guides/${a.slug}`, page({
    title: `${a.title} | ${SITE.name}`,
    desc: a.desc,
    canonical: `/guides/${a.slug}/`,
    h1: a.title,
    crumbs: [{ href: "/", label: "Home" }, { href: "/guides/", label: "Guides" }, { label: a.title.split(":")[0] }],
    schema: { "@context": "https://schema.org", "@type": "Article", headline: a.title,
      description: a.desc, author: { "@type": "Organization", name: SITE.name } },
    body: `<section class="prose">${a.body}</section>
<section class="related"><h2>More guides</h2><ul class="links">
${ARTICLES.filter(x => x.slug !== a.slug).map(x => `<li><a href="/guides/${x.slug}/">${x.title.split(":")[0]}</a></li>`).join("")}
</ul></section>
${hubCards("")}`,
  }));
}
write("/guides", page({
  title: `Grade & GPA Guides — How Grading Really Works | ${SITE.name}`,
  desc: `Plain-English guides to college grading: points vs weighted systems, rounding policies, finals-week triage, and GPA systems compared.`,
  canonical: "/guides/", h1: "Grade & GPA Guides",
  crumbs: [{ href: "/", label: "Home" }, { label: "Guides" }],
  body: `<p class="lede">The calculators give you the number; these guides explain the system behind it — how courses are actually graded, what rounding policies really say, and how to spend finals week where the letters move.</p>
<ul class="cards">${ARTICLES.map(a => `<li><a href="/guides/${a.slug}/"><strong>${a.title.split(":")[0]}</strong><span>${a.desc.split(" — ")[0].split(", ")[0]}</span></a></li>`).join("")}</ul>
<section class="prose"><h2>Why the system matters more than the score</h2>
<p>An 85 means different things in a points course, a weighted course and a curved one — and a semester of grade anxiety usually traces back to not knowing which system you're standing in. Each guide above is written to be read once, early in a term, so the rest of the semester is arithmetic instead of dread. The calculators handle the arithmetic.</p>
<h2>What to read when</h2>
<p>Start of term: read <a href="/guides/how-college-grading-works/">how grading works</a> and find your course's system in the syllabus. Mid-term wobble: the trend advice in the same guide, plus a pass through the <a href="/weighted-grade-calculator/">weighted calculator</a> with your real numbers. Three weeks before finals: the <a href="/guides/the-895-problem-grade-rounding/">rounding guide</a> — that's the correct moment to ask about boundaries, not after grades post. Finals week itself: <a href="/guides/finals-week-triage/">triage</a>, before you open a single notebook. And when applications or internships ask for a number, the <a href="/guides/gpa-systems-explained/">GPA systems guide</a> covers which number they actually mean.</p></section>
${hubCards("")}`,
}));

// ---------------- legal + home ----------------
const LEGAL = {
  about: ["About CapstoneCalc", `<p>CapstoneCalc is a free suite of grade calculators for students: what you need on the final, weighted class grades, test averages, GPA on the 4.0 scale, and plain-English answers to questions like "what grade is 42 out of 50?".</p><h2>How it works</h2><p>Every calculator runs entirely in your browser — no accounts, no stored data, no "sign up to see your result". Type your numbers, press calculate, get the answer. Refresh the page and nothing remains.</p><h2>Our conventions</h2><p>Letter-grade mappings follow the most common US 10-point scale (90/80/70/60 with plus-minus bands in thirds), GPA uses the standard unweighted 4.0 convention, and the what-do-I-need-on-my-final math is the same weighted-average algebra your professor uses. Every page reminds you that your syllabus is the final authority, because it is — schools vary on cutoffs, rounding and weighting, and no calculator outranks the registrar.</p><h2>Why "Capstone"?</h2><p>The site began as a capstone-semester side project, built by a student who was tired of re-deriving the same "what do I need on the final" algebra every December. It's maintained as a permanently free tool, supported by advertising rather than subscriptions or data collection.</p>`],
  contact: ["Contact", `<p>Spotted a wrong number, a broken page, or a grading scale we should support? Email <strong>hello@${SITE.domain}</strong>.</p><h2>Reporting a calculation issue</h2><p>Include the page URL, the numbers you entered, the answer you got and the answer you expected — calculation reports get checked against the formula and fixed within a day. If your school uses a different letter scale (7-point, no plus/minus, A at 94), tell us which institution and we'll consider adding it as an option.</p><h2>Everything else</h2><p>Suggestions for new calculators, accessibility problems, and advertising questions all go to the same address. We read everything; short messages get answered fastest.</p><h2>What we can't help with</h2><p>We can't dispute a grade with your school, interpret a specific professor's rounding policy, or provide official transcripts — those conversations belong with your instructor or registrar. What we can do is make sure the math on every page here is exactly right, so bring us anything that looks off.</p>`],
  privacy: ["Privacy Policy", `<p>This policy covers what CapstoneCalc does — and deliberately doesn't do — with information when you use the site.</p><h2>Your grades stay on your device</h2><p>Numbers you type into any calculator here are processed entirely in your browser by JavaScript running on your device. They are never transmitted to our servers, never stored, and never seen by us or anyone else. There are no accounts and no email capture anywhere on the site.</p><h2>Cookies and advertising</h2><p>This site is supported by advertising. Google, as a third-party vendor, uses cookies to serve ads on this site; Google's advertising cookies enable it and its partners to serve ads based on your visit to this site and other sites on the internet. You can opt out of personalised advertising by visiting <a href="https://www.google.com/settings/ads" rel="nofollow">Google Ads Settings</a>, or opt out of a range of third-party vendors' cookies at <a href="https://www.aboutads.info" rel="nofollow">aboutads.info</a>.</p><h2>Analytics</h2><p>We may use aggregate, non-identifying traffic analytics (page views, referrers, country-level location) to understand which calculators are useful. This data is not linked to individuals.</p><h2>Your rights</h2><p>Because we hold no personal data about you, there is nothing for us to export or delete under GDPR, CCPA or similar frameworks — the advertising cookies described above are controlled through the Google opt-out links, not through us. Questions: hello@${SITE.domain}.</p>`],
  terms: ["Terms of Use", `<p>By using CapstoneCalc you agree to these terms. The short version: the calculators are free, the math follows common conventions, and your school's rules win.</p><h2>Accuracy and conventions</h2><p>CapstoneCalc provides general academic calculations based on the most common US grading conventions — the 10-point letter scale and the unweighted 4.0 GPA system. Educational institutions vary in their cutoffs, rounding policies, weighting rules and honor-course adjustments. Your school's published policies and your registrar's records are authoritative; results here are estimates for planning, not official records.</p><h2>Acceptable use</h2><p>The site is provided for personal, educational use. You may link to any page freely. Scraping the site wholesale, republishing its content as your own, or embedding it in a way that misrepresents its origin is not permitted.</p><h2>No warranty</h2><p>The service is provided as-is, without warranty of any kind, express or implied. We are not liable for academic decisions made on the basis of a calculation — always verify anything consequential against your syllabus or with your instructor.</p>`],
};
for (const [k, [t, b]] of Object.entries(LEGAL)) {
  write(`/${k}`, page({ title: `${t} | ${SITE.name}`, desc: `${t} for ${SITE.name}.`,
    canonical: `/${k}/`, h1: t, crumbs: [{ href: "/", label: "Home" }, { label: t }],
    body: `<section class="prose">${b}</section>` }));
}
write("", page({
  title: `Final Grade Calculator — What Do I Need on My Final? | ${SITE.name}`,
  desc: `Find out exactly what you need to score on your final exam to get the grade you want. Free, instant, private — plus weighted grade, test average and GPA calculators.`,
  canonical: "/", h1: "What Do I Need on My Final?",
  schema: faqSchema(FAQS),
  body: `<p class="lede">Enter your current grade, what the final is worth, and the grade you want — get the exact score you need. The panic number is almost always higher than the real one.</p>
${finalWidget()}
<section class="prose"><h2>The formula (so you can check us)</h2><p>needed = (target − current × (1 − weight)) ÷ weight. With an 85 going in, a final worth 20% and a target of 80: (80 − 85×0.8) ÷ 0.2 = <strong>60%</strong>. That's the whole trick — your semester of work is already carrying most of the load.</p></section>
<section class="related"><h2>Jump straight to your situation</h2><ul class="links">${
    [75, 78, 80, 82, 85, 88, 90, 92].map(c => `<li><a href="/final-grade/${c}/">I have a ${c}</a></li>`).join("")}</ul></section>
${hubCards("/")}
${scaleTable()}
${tipsBlock("home", 3)}
${faqBlock(FAQS)}`,
}));

// ---------------- assets + plumbing ----------------
const lib = fs.readFileSync("lib/grades.js", "utf8").replace(/^export /gm, "");
fs.writeFileSync(path.join(OUT, "g.js"), lib + "\n" + fs.readFileSync("lib/client-ui.js", "utf8"));
fs.copyFileSync("public/s.css", path.join(OUT, "s.css"));
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: https://${SITE.domain}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, "sitemap-0.xml"),
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${
    urls.map(u => `<url><loc>https://${SITE.domain}${u}</loc></url>`).join("")}</urlset>`);
fs.writeFileSync(path.join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>https://${SITE.domain}/sitemap-0.xml</loc></sitemap></sitemapindex>`);
fs.writeFileSync(path.join(OUT, "ads.txt"), `google.com, ${SITE.adsenseClient.replace(/^ca-/, "")}, DIRECT, f08c47fec0942fa0\n`);
fs.writeFileSync(path.join(OUT, "CNAME"), SITE.domain + "\n");
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
console.log(`built ${urls.length} pages -> ${OUT}/`);
