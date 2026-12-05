// Builds public/resume.pdf from src/data, in a plain single-column layout that ATS parsers read well.
import { createWriteStream, readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import PDFDocument from "pdfkit";
import { byAward, byCertificate, byEducation, byExperience, byProject, byPublication } from "../src/lib/order.mjs";
import { SITE_URL, SKILL_GROUPS } from "../src/lib/site.mjs";

const root = new URL("../", import.meta.url);
const read = (name) => JSON.parse(readFileSync(new URL(`src/data/data${name}.json`, root), "utf8"));

export const loadData = () =>
  Object.fromEntries(["Profile", "Experience", "Education", "Project", "Publication", "Certificate", "Skill", "Tool", "Award", "Language"].map((name) => [name, read(name)]));

// The built-in PDF fonts only cover WinAnsi.
const UNSUPPORTED = /[^\x20-\x7E\xA0-\xFF€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ]/g;

export function clean(value, where, warn = console.warn) {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(UNSUPPORTED, (char) => {
      const plain = char.normalize("NFKD").replace(UNSUPPORTED, "");
      if (!plain) warn(`resume: ${where} has a character the PDF font cannot show: ${JSON.stringify(char)}`);
      return plain;
    });
}

const safe = (data, where) =>
  typeof data === "string" ? clean(data, where)
  : Array.isArray(data) ? data.map((item, i) => safe(item, `${where}[${i}]`))
  : data && typeof data === "object" ? Object.fromEntries(Object.entries(data).map(([key, value]) => [key, safe(value, `${where}.${key}`)]))
  : data;

const join = (parts, separator = " | ") => parts.filter(Boolean).join(separator);
const range = (start, end) => join([start, end], " – ");

function sections(d) {
  const profile = d.Profile;
  return [
    ["Summary", profile.intro ? [{ lines: [profile.intro] }] : []],
    ["Experience", byExperience(d.Experience).map((x) => ({
      title: join([x.title, x.company], ", "),
      meta: join([range(x.period?.start, x.period?.end), x.location, x.type]),
      bullets: x.achievements,
    }))],
    ["Education", byEducation(d.Education).filter((x) => x.show_on_site !== false).map((x) => ({
      title: join([x.field, x.school], ", "),
      meta: join([range(x.start_date, x.end_date), x.grade && `Grade: ${x.grade}`]),
      lines: [x.thesis && x.thesis !== "-" && `Thesis: ${x.thesis}`],
    }))],
    ["Projects", byProject(d.Project).map((x) => ({
      title: join([x.title, x.year]),
      lines: [x.result || x.approach, x.stack?.length && `Stack: ${x.stack.join(", ")}`],
    }))],
    ["Publications", byPublication(d.Publication).map((x) => ({
      title: x.title,
      lines: [x.authors?.join("; "), join([x.journal, x.date]), x.doi && `DOI: ${x.doi}`],
    }))],
    ["Certifications", byCertificate(d.Certificate).map((x) => ({
      lines: [join([join([x.title, x.company], ", "), x.issued, x.credentialId && `ID ${x.credentialId}`])],
      tight: true,
    }))],
    ["Skills", [{ lines: [
      ...SKILL_GROUPS.map((group) => {
        const names = d.Skill.filter((x) => x.group === group).map((x) => x.skill);
        return names.length && `${group}: ${names.join(", ")}`;
      }),
      d.Tool.length && `Tools: ${d.Tool.map((x) => x.name).join(", ")}`,
    ] }]],
    ["Honors & Awards", byAward(d.Award).map((x) => ({ title: x.title, meta: join([x.affiliation, x.date]), lines: [x.description] }))],
    ["Languages", [{ lines: [join(d.Language.map((x) => join([x.language, x.level], ": ")), "; ")] }]],
  ].map(([name, entries]) => [name, entries.filter((e) => e.title || e.lines?.some(Boolean))]).filter(([, entries]) => entries.length);
}

export function buildResume(data, path) {
  const d = safe(data, "data");
  const profile = d.Profile;
  const doc = new PDFDocument({ size: "A4", margin: 51, info: { Title: `${profile.name} - Resume`, Author: profile.name } });
  const stream = doc.pipe(createWriteStream(path));
  const width = doc.page.width - doc.page.margins.left - doc.page.margins.right;

  const rows = (entry) => [
    entry.title && ["Helvetica-Bold", 10.5, entry.title],
    entry.meta && ["Helvetica-Oblique", 9.5, entry.meta],
    ...(entry.lines || []).filter(Boolean).map((line) => ["Helvetica", 10, line]),
    ...(entry.bullets || []).filter(Boolean).map((line) => ["Helvetica", 10, `• ${line}`]),
  ].filter(Boolean);
  const height = (entry) => rows(entry).reduce((sum, [font, size, text]) => sum + doc.font(font).fontSize(size).heightOfString(text, { width, lineGap: 0.4 }), 0);
  // pdfkit would happily leave a heading alone at the foot of a page
  const ensure = (needed) => {
    if (doc.y + needed > doc.page.height - doc.page.margins.bottom) doc.addPage();
  };

  doc.font("Helvetica-Bold").fontSize(18).text(profile.name, { width });
  if (profile.headline) doc.font("Helvetica").fontSize(11).text(profile.headline.replace(/\.$/, ""), { width });
  doc.moveDown(0.3).fontSize(9.5);
  for (const line of [join([profile.location, profile.email]), profile.linkedin && `LinkedIn: ${profile.linkedin}`, profile.github && `GitHub: ${profile.github}`, `Portfolio: ${SITE_URL}`]) {
    if (line) doc.text(line, { width });
  }

  for (const [name, entries] of sections(d)) {
    doc.moveDown(0.45);
    ensure(24 + height(entries[0]));
    doc.font("Helvetica-Bold").fontSize(11.5).text(name.toUpperCase(), { width });
    doc.moveTo(doc.x, doc.y + 1).lineTo(doc.x + width, doc.y + 1).lineWidth(0.5).stroke();
    doc.y += 5;
    for (const entry of entries) {
      ensure(height(entry));
      for (const [font, size, text] of rows(entry)) doc.font(font).fontSize(size).text(text, { width, lineGap: 0.4 });
      doc.y += entry.tight ? 0.5 : 3;
    }
  }

  doc.end();
  return new Promise((resolve, reject) => stream.on("finish", resolve).on("error", reject));
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  await buildResume(loadData(), fileURLToPath(new URL("public/resume.pdf", root)));
  console.log("resume: public/resume.pdf written");
}
