import assert from "node:assert/strict";
import { byCertificate, byEducation, byExperience, byProject, byPublication } from "../src/lib/order.mjs";

const ids = (items) => items.map((x) => x.id).join("");

assert.equal(ids(byEducation([
  { id: "a", start_date: "2016", end_date: "2019" },
  { id: "b", start_date: "2025", end_date: "2026" },
  { id: "c", start_date: "2020", end_date: "Present" },
  { id: "d" },
  { id: "e", start_date: "2027" },
])), "ecbad");

assert.equal(ids(byExperience([
  { id: "a", period: { start: "2023-Sep", end: "wrong" } },
  { id: "b", period: { start: "Aug 2023", end: "Sep 2023" } },
  { id: "c", period: { start: "Sep 2023", end: "Present" } },
  { id: "d", period: { start: "Mar 2024", end: "Jul 2024" } },
  { id: "e" },
])), "cdbae");

assert.equal(ids(byPublication([{ id: "a", date: "Jul 16, 2024" }, { id: "b", date: "" }, { id: "c", date: "May 23, 2025" }, { id: "d", date: "Jul 29, 2024" }])), "cdab");
assert.equal(ids(byCertificate([{ id: "a", issued: "Apr 2023" }, { id: "b", issued: "Xxx 2030" }, { id: "c", issued: "Apr 2023" }, { id: "d", issued: "Dec 2024" }])), "dacb");
assert.equal(ids(byProject([{ id: "a", year: "2023" }, { id: "b", year: "2024" }, { id: "c" }, { id: "d", year: "2024" }])), "bdac");

console.log("order ok");
