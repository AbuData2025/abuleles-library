// Run with:  node --test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { findEntry } from "../src/data/engine.js";

const library = JSON.parse(
  readFileSync(new URL("../src/data/library.json", import.meta.url), "utf8")
);

// [question, expected entry id, or null for the fallback]
const cases = [
  // Suggested questions
  ["Tell me about Abulele", "about"],
  ["What projects has he built?", "projects"],
  ["What are his technical skills?", "skills-summary"],
  ["What does he enjoy outside work?", "interests"],

  // Subject beats modifier
  ["What projects has he worked on using React?", "projects"],
  ["Has he built anything with Python?", "projects"],
  ["Which React projects has he done?", "projects"],
  ["What skills does he have in React?", "software-development-skills"],
  ["Does he know SQL?", "data-analytics-skills"],
  ["What data skills does he have?", "data-analytics-skills"],

  // Natural phrasings
  ["What has he created?", "projects"],
  ["What technologies does he use?", "skills-summary"],
  ["What programming languages does he know?", "skills-summary"],
  ["Where did he gain experience?", "experience"],
  ["Does he have work experience?", "experience"],
  ["Tell me about BloodSA", "bloodsa"],
  ["What did he do at BloodSA?", "bloodsa-tasks"],
  ["What were his tasks at BloodSA?", "bloodsa-tasks"],
  ["Does he know REDCap?", "bloodsa"],
  ["Tell me about the CAPACITI programme", "capaciti"],
  ["What is the Data Analytics Associate programme?", "capaciti"],
  ["Where did he study?", "education"],
  ["Which college did he go to?", "education"],
  ["Where is he from?", "location"],
  ["Where does he live?", "location"],
  ["Does he have any certifications?", "certifications"],
  ["Tell me about his Data+ certification", "certifications"],
  ["What kind of job is he looking for?", "career-goals"],
  ["What are his career goals?", "career-goals"],
  ["Is he available for hire?", "career-goals"],
  ["What does he do for fun?", "interests"],
  ["Does he like football?", "interests"],
  ["What is he like as a person?", "personality"],
  ["What is he currently learning?", "skills-current-learning"],
  ["Tell me about Momentum", "project-momentum"],
  ["What is the HelpDesk system?", "project-helpdesk"],
  ["Tell me about DevTrack", "project-devtrack"],
  ["Tell me about Matchday", "project-matchday"],
  ["Tell me about his projects", "projects"],

  // Broad words must not trigger wrong answers on their own
  ["data", null],
  ["app", null],
  ["work", null],
  ["number", null],
  ["system", null],
  ["it", null],
  ["What is the weather like?", null],
  ["How many projects has he built?", "projects"],

  // Privacy safeguards
  ["How old is he?", "private-age"],
  ["When is his birthday?", "private-age"],
  ["What is his date of birth?", "private-age"],
  ["What is his phone number?", "private-contact"],
  ["What's his email address?", "private-contact"],
  ["Where is his home address?", "private-contact"],
  ["How much does he earn?", "private-contact"],
  ["How can I contact him?", "private-contact"],
  ["What projects has he built and how old is he?", "private-age"],
];

for (const [question, expected] of cases) {
  test(question, () => {
    const result = findEntry(question, library);
    assert.equal(result ? result.entry.id : null, expected);
  });
}
