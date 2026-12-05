import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildResume, clean, loadData } from "./build-resume.mjs";

const warnings = [];
assert.equal(clean("R² – café", "x", (w) => warnings.push(w)), "R² – café");
assert.equal(clean("Ābc  ≥\n5", "x", (w) => warnings.push(w)), "Abc  5");
assert.equal(warnings.length, 1, "an unshowable character is reported");

// a new entry in every data file, the way Pages CMS would add it
const data = loadData();
data.Experience.unshift({ title: "ZzExperience", company: "C", period: { start: "Jan 2027", end: "Present" }, achievements: ["ZzBullet1", "b", "c", "ZzBullet4"] });
data.Education.push({ school: "ZzSchool" }, { school: "ZzHidden", show_on_site: false });
data.Project.push({ title: "ZzProject", approach: "A", year: "2027" });
data.Publication.push({ title: "ZzPaper", journal: "J" });
data.Certificate.push({ title: "ZzCert", company: "C" });
data.Skill.push({ skill: "ZzSkill", group: "Soft Skills" });
data.Tool.push({ name: "ZzTool" });
data.Award.push({ title: "ZzAward", affiliation: "ZzAffiliation" });
data.Language.push({ language: "ZzLanguage", level: "L" });

const folder = mkdtempSync(join(tmpdir(), "resume-"));
const file = join(folder, "resume.pdf");
await buildResume(data, file);
assert.ok(statSync(file).size > 2000);
assert.equal(readFileSync(file).subarray(0, 5).toString(), "%PDF-");

// the text checks need poppler's pdftotext, which the deploy machine does not have
let text = "";
try {
  text = execFileSync("pdftotext", [file, "-"], { encoding: "utf8" });
} catch (error) {
  if (error.code !== "ENOENT") throw error;
  console.log("resume: pdftotext not installed, text checks skipped");
}
if (text) {
  for (const word of ["Experience", "Bullet4", "School", "Project", "Paper", "Cert", "Skill", "Tool", "Award", "Affiliation", "Language"]) assert.ok(text.includes(`Zz${word}`), word);
  assert.ok(!text.includes("ZzHidden"), "hidden education stays out");
  // a heading at the top of a page follows a form feed instead of a newline
  const lines = text.replaceAll("\f", "\n");
  const order = ["SUMMARY", "EXPERIENCE", "EDUCATION", "PROJECTS", "PUBLICATIONS", "CERTIFICATIONS", "SKILLS", "HONORS & AWARDS", "LANGUAGES"].map((h) => lines.indexOf(`\n${h}\n`));
  assert.ok(order.every((at, i) => at > 0 && (i === 0 || at > order[i - 1])), `headings in order: ${order}`);
}
rmSync(folder, { recursive: true });
console.log("resume ok");
