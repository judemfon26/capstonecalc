// Grade math. Standard US letter scale; all percentages rounded to 2dp max.
export const SCALE = [
  ["A+", 97], ["A", 93], ["A-", 90], ["B+", 87], ["B", 83], ["B-", 80],
  ["C+", 77], ["C", 73], ["C-", 70], ["D+", 67], ["D", 63], ["D-", 60], ["F", 0],
];
export const round1 = x => Math.round(x * 10) / 10;
export const round2 = x => Math.round(x * 100) / 100;
export function pct(n, d) { return round2((n / d) * 100); }
export function letterFor(p) {
  for (const [L, min] of SCALE) if (p >= min) return L;
  return "F";
}
export const gradeWord = p =>
  p >= 90 ? "an excellent score" : p >= 80 ? "a good score" :
  p >= 70 ? "a satisfactory score" : p >= 60 ? "a below-average score" : "a failing score";
// Needed on the final: current = grade so far (%), w = final weight (0-1), target %.
export function neededOnFinal(current, w, target) {
  return round1((target - current * (1 - w)) / w);
}
// GPA (4.0 unweighted) <-> letter / percent equivalence (standard convention).
export function gpaLetter(g) {
  return g >= 3.85 ? "A" : g >= 3.5 ? "A-" : g >= 3.15 ? "B+" : g >= 2.85 ? "B" :
         g >= 2.5 ? "B-" : g >= 2.15 ? "C+" : g >= 1.85 ? "C" : g >= 1.5 ? "C-" :
         g >= 1.15 ? "D+" : g >= 0.85 ? "D" : g >= 0.5 ? "D-" : "F";
}
export function gpaPercent(g) { // conventional midpoint mapping
  return Math.min(100, Math.round(60 + (g / 4) * 35));
}
