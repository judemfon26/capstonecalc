// Standalone editorial — the publisher-content layer.
export const ARTICLES = [
 {
  slug: "how-college-grading-works",
  title: "How College Grading Actually Works: Points, Percentages and Weighted Categories",
  desc: "The three grading systems professors actually use, how to tell which one you're in, and why the same score can mean different things in different courses.",
  body: `
<p class="lede">Most grade panic comes from doing the right math in the wrong system. Colleges run on three different grading architectures, and until you know which one your course uses, your mental arithmetic is guessing.</p>
<h2>System 1: Total points</h2>
<p>Everything in the course — quizzes, homework, exams — is worth a set number of points toward one big pool, say 600. Your grade is simply points earned over points possible. The defining property: <strong>a point is a point</strong>. Ten points lost on a homework hurts exactly as much as ten points lost on the midterm. Courses run this way feel fair and are easy to track, but they hide a trap: small assignments accumulate. Skipping five 10-point homeworks costs half a letter grade in a 600-point course, which is more than most students would knowingly trade.</p>
<h2>System 2: Weighted categories</h2>
<p>The syllabus assigns percentages — homework 20%, midterms 40%, final 40% — and your average <em>within</em> each category is scaled by its weight. Here a point is emphatically not a point: a 5-point homework question and a 5-point final-exam question can differ in real impact by a factor of ten. Two consequences worth internalising: a perfect homework average can only ever move you 20% of the way anywhere, and the heavily-weighted categories that decide your grade usually happen late in the term. Weighted courses are, structurally, comeback-friendly.</p>
<h2>System 3: Specifications and curves</h2>
<p>A minority of courses grade against fixed specifications ("complete 7 of 9 labs to a B standard") or curve results against the class distribution. In curved courses your grade is a rank, not a score — an 82 might be an A in a hard semester. There's no calculator for a curve you can't see; what you can do is track your position against class averages when professors publish them.</p>
<h2>Finding out which system you're in</h2>
<p>It's always in the syllabus, usually under "Grading" or "Assessment," and it's worth two minutes on day one. Look for the words <em>points</em> versus <em>percent of final grade</em>. If the syllabus lists categories with percentages, use a <a href="/weighted-grade-calculator/">weighted calculator</a>; if it lists point values, a running points tally is all you need; if it mentions a curve, your best tool is showing up to every exam — sample size protects you from one bad day.</p>
<h2>The one habit that works in every system</h2>
<p>Recalculate after every returned assignment. Thirty seconds of arithmetic converts "I think I'm doing okay?" into a number you can plan around — and in weighted systems it tells you where your remaining effort actually pays. Grade anxiety is mostly the absence of a number.</p>`,
 },
 {
  slug: "the-895-problem-grade-rounding",
  title: "The 89.5 Problem: How Grade Rounding Really Works (and How to Ask)",
  desc: "Rounding policies, why they differ, what an 89.5 actually becomes, and a professor-tested email template for the borderline conversation.",
  body: `
<p class="lede">Every semester, thousands of students end on an 89.5 and discover that whether it's an A- or a B+ was never written down anywhere. Rounding is a policy, not a law of arithmetic — here's how it actually works and how to have the conversation.</p>
<h2>The four policies in the wild</h2>
<p><strong>Round at .5:</strong> the classic — 89.5 becomes 90. <strong>Round at .45 or "one decimal":</strong> 89.45 rounds to 89.5 rounds to 90; generous, and rarely advertised. <strong>Never round:</strong> 89.99 is a B+; brutal but defensible, and more common in large courses where one exception becomes two hundred. <strong>Discretionary:</strong> the professor rounds for students with strong attendance, improvement, or participation — which is really a policy about goodwill, and worth knowing early because you can bank goodwill all term.</p>
<h2>Why professors resist rounding</h2>
<p>It's not meanness; it's the boundary problem. Round 89.5 up and the student at 89.4 asks for the same treatment — then 89.3. Any cutoff creates a student just below it. Understanding this changes how you ask: you're not appealing to fairness (there is none at a boundary), you're asking what the policy is and whether anything you control affects it.</p>
<h2>When and how to ask</h2>
<p>The timing rule: <strong>ask about policy before finals; never ask for a bump after grades post.</strong> Post-hoc grade-grubbing emails have roughly a zero percent success rate and are the single most-complained-about email professors receive. The pre-finals version is respected, because it's planning:</p>
<div class="say"><p><em>Subject: Question about final grade calculation — [Course]</em></p>
<p>"Hi Professor [Name], I'm currently at [X]% and planning my finals preparation. Could I ask how borderline grades are handled at cutoffs — is there rounding, and if so at what threshold? I want to set the right target for the final. Thank you!"</p></div>
<p>That email does three things: shows you're taking the course seriously, gets the real policy in writing, and — where discretion exists — puts your name on the list of students who cared before it was convenient.</p>
<h2>Planning around the answer</h2>
<p>Once you know the policy, feed it into your target: if 89.45 rounds up, the score you need on the final is calculated against 89.45, not 90 — which on a 30%-weighted final can be a two-point difference in target. Run both numbers in the <a href="/">final grade calculator</a> and know exactly which version of the boundary you're aiming at.</p>
<h2>If the answer is "no rounding"</h2>
<p>Then the boundary is real and your buffer strategy changes: aim one point above every cutoff, because 89.99 and 80.01 are the same letter. Harsh, but at least it's arithmetic you can plan against — which beats hoping.</p>`,
 },
 {
  slug: "finals-week-triage",
  title: "The Finals-Week Triage Method: Where Your Study Hours Actually Pay",
  desc: "A grade-math approach to finals week — calculate what each course actually needs, find the locked and lost causes, and put hours where letters move.",
  body: `
<p class="lede">Finals week fails students in a specific way: they study hardest for the course they're most anxious about, which is often the course where hours change nothing. Triage inverts that — run the math first, then allocate the hours.</p>
<h2>Step 1: Get the number for every course</h2>
<p>For each class, you need three facts: current grade, final-exam weight, and the grade boundaries you care about. Feed them through the needed-score formula (or the <a href="/">calculator</a>): needed = (target − current × (1 − weight)) ÷ weight. Do all courses before studying for any — the point is the comparison.</p>
<h2>Step 2: Sort into four buckets</h2>
<p><strong>Locked:</strong> even a poor final keeps the grade. With a 92 and a 20% final, you hold an A- with a 61. These courses need maintenance study only — protect against catastrophe, nothing more.</p>
<p><strong>Live:</strong> the next boundary needs a final score between roughly 70 and 90 — demanding but plausible. This is where hours convert to letters, and where most of your week belongs.</p>
<p><strong>Long shots:</strong> the boundary needs 95+. Possible, but ask honestly what your recent scores in that course suggest. A 96 target when you've been scoring 78s is not a plan; it's a wish with a highlighter.</p>
<p><strong>Unreachable:</strong> the math says over 100. Stop mourning it — check the <em>lower</em> boundary instead. Often protecting the B- (or simply passing) needs real work, and that work is invisible while you're grieving the A.</p>
<h2>Step 3: Allocate hours to buckets, not feelings</h2>
<p>A sane split: most of your hours to Live courses, a fixed small block to each Locked course, and for Long shots a hard decision made once — commit fully or officially settle for the band below and move the hours. The worst allocation is the common one: even hours everywhere, which over-serves the locked and under-serves the live.</p>
<h2>Step 4: Within a course, weight the exam's own map</h2>
<p>The same logic recurses. If the final is 40% cumulative and 60% new material, and you're solid on the old chapters, the new material is your live bucket. Professors telegraph exam structure constantly — review sheets are weight maps, use them as one.</p>
<h2>The uncomfortable honesty step</h2>
<p>Triage only works with real numbers. Use your actual average, not the average you'd have "if the quiz that went badly hadn't happened." The quiz happened. The plan that starts from where you are beats the plan that starts from where you deserve to be — every finals week, without exception.</p>`,
 },
 {
  slug: "gpa-systems-explained",
  title: "GPA Systems Explained: 4.0, Weighted, Percentage — and What Actually Transfers",
  desc: "Unweighted vs weighted GPA, why an A+ is sometimes 4.3, how percentage systems convert, and what admissions offices actually recompute.",
  body: `
<p class="lede">GPA looks like one number but it's really a family of incompatible systems wearing the same name. Knowing which one you're quoting — and which one the reader will hear — matters most exactly when GPA matters most.</p>
<h2>The standard 4.0 (unweighted)</h2>
<p>The lingua franca: A = 4.0, B = 3.0, C = 2.0, D = 1.0, F = 0, with plus/minus steps of about 0.3 (A- = 3.7, B+ = 3.3). Each course's grade points are multiplied by its credit hours and the total is divided by total credits — so a 4-credit A outweighs a 1-credit C by more than the letters suggest. This is what our <a href="/gpa-calculator/">GPA calculator</a> computes, and it's the safest number to quote when nobody specifies.</p>
<h2>The A+ schism</h2>
<p>Roughly half of institutions cap the scale at 4.0; the others award 4.3 for an A+. This is why "she has a 4.2" is meaningful at one school and impossible at another. When comparing across schools, the honest move is to state the scale: "3.9 on a 4.0 scale."</p>
<h2>Weighted GPA (the high-school inflation layer)</h2>
<p>High schools add difficulty bonuses — an A in an AP or honors course counts as 5.0 — producing GPAs like 4.6 that mean "strong student in hard classes" rather than "beyond perfect." Colleges know this, which leads to the least-understood fact in admissions: <strong>most selective colleges recompute your GPA</strong> with their own formula, often unweighted and sometimes core-subjects-only. The weighted number gets you sorted; the recomputed one gets you compared.</p>
<h2>Percentage and international systems</h2>
<p>Plenty of systems grade in percentages or bands (UK firsts and 2:1s, European 10-point scales, class ranks). Conversions exist but are lossy — the conventional US mapping puts a 4.0-scale GPA at roughly percent ÷ 20 minus overhead, which is why our GPA pages describe a 3.5 as "about 91%": it's a convention, not an equation. If you're converting for an application, use the target institution's published conversion table, because they will.</p>
<h2>What actually matters to readers of your GPA</h2>
<p>Three things, in rough order: <strong>trend</strong> (an upward arc reads better than the same average flat), <strong>rigor</strong> (a 3.5 in a demanding major routinely beats a 3.8 in an easy one for technical roles and grad programs), and <strong>the cutoffs</strong> — many opportunities screen at bright lines like 3.0 or 3.5, where a hundredth of a point genuinely matters. Near a cutoff, one strong semester is the highest-leverage academic project you can run: fifteen credits of A moves a 60-credit 2.95 to a 3.16 — over the line with room to spare.</p>
<h2>Quoting your GPA honestly</h2>
<p>State the scale, don't round past the hundredth (3.487 is 3.48, not 3.5 — screeners check transcripts), and if your school uses an unusual system, convert with the reader's table and say so. Precision reads as integrity, and integrity is the thing the number was always standing in for.</p>`,
 },
];
