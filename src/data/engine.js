// Intent and relevance engine for Abulele's Library.
//
// Each library entry describes what it is about using four tiers of signals:
//   subject  (5)  the thing being asked about: "project", "skill", "study"
//   phrases  (5)  multi-word patterns: "worked on", "how old", "gain experience"
//   keywords (2)  supporting topic words: "react", "football", "junior"
//   weak     (1)  generic words that may only nudge, never decide: "data", "work"
//
// An entry needs at least MIN_SCORE points to answer, so a single weak word
// can never trigger an answer on its own. Subjects outrank modifiers, which is
// why "projects using React" is a projects question, not a skills question.
//
// Privacy: any private or restricted entry that matches at all blocks the
// question and returns its refusal. This check runs before everything else.

const WEIGHTS = { subject: 5, phrases: 5, keywords: 2, weak: 1 };
export const MIN_SCORE = 2;

function clean(text) {
  const body = text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9#+\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return ` ${body} `;
}

// Light stemming so "projects", "created" and "hobbies" match their base words.
function variants(word) {
  const out = new Set([word]);
  if (word.length > 3) {
    if (word.endsWith("ies")) out.add(word.slice(0, -3) + "y");
    if (word.endsWith("es")) out.add(word.slice(0, -2));
    if (word.endsWith("s")) out.add(word.slice(0, -1));
    if (word.endsWith("ed")) {
      out.add(word.slice(0, -2));
      out.add(word.slice(0, -1));
    }
    if (word.endsWith("ing")) {
      out.add(word.slice(0, -3));
      out.add(word.slice(0, -3) + "e");
    }
  }
  return out;
}

function analyse(question) {
  const text = clean(question);
  const words = new Set();
  for (const token of text.trim().split(" ")) {
    if (!token) continue;
    for (const form of variants(token)) words.add(form);
  }
  return { text, words };
}

function scoreEntry(entry, { text, words }) {
  const signals = entry.signals ?? {};
  let score = 0;
  const hits = [];

  for (const tier of ["subject", "keywords", "weak"]) {
    for (const word of signals[tier] ?? []) {
      if (words.has(word)) {
        score += WEIGHTS[tier];
        hits.push(`${tier}:${word}`);
      }
    }
  }
  for (const phrase of signals.phrases ?? []) {
    if (text.includes(clean(phrase))) {
      score += WEIGHTS.phrases;
      hits.push(`phrase:${phrase}`);
    }
  }
  return { entry, score, hits };
}

// Returns { entry, score, hits, blocked } or null when nothing fits.
export function findEntry(question, library) {
  const analysed = analyse(question);
  const scored = library.map((entry) => scoreEntry(entry, analysed));

  // 1. Privacy first.
  const blocked = scored
    .filter((s) => s.entry.visibility !== "public" && s.score > 0)
    .sort((a, b) => b.score - a.score)[0];
  if (blocked) return { ...blocked, blocked: true };

  // 2. Best public entry. Ties go to the entry listed first in the library.
  let best = null;
  for (const candidate of scored) {
    if (candidate.entry.visibility !== "public") continue;
    if (!best || candidate.score > best.score) best = candidate;
  }
  if (!best || best.score < MIN_SCORE) return null;
  return { ...best, blocked: false };
}
