import library from "./library.json";
import { findEntry } from "./engine";

export const suggestions = [
  "Tell me about Abulele",
  "What projects has he built?",
  "What are his technical skills?",
  "What does he enjoy outside work?",
];

const FALLBACK =
  "That's an interesting question! My shelves are still being organised, so I don't have that one yet. Try asking about his background, education, projects or technical skills.";

export function getResponse(question) {
  const result = findEntry(question, library);
  return result ? result.entry.answer : FALLBACK;
}
