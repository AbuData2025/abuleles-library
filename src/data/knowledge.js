// Temporary knowledge base. In Milestone 2 this becomes structured JSON
// with a visibility tag (public / private / restricted) on every item.

export const suggestions = [
  "Tell me about Abulele",
  "What projects has he built?",
  "What are his technical skills?",
  "What does he enjoy outside work?",
];

const answers = {
  about:
    "Welcome! Abulele Mndini is a software development and data analytics enthusiast based in Cape Town, South Africa. He holds a Diploma in Information Technology: Software Development and enjoys building practical software solutions.",
  location:
    "Abulele is based in Cape Town, South Africa.",
  education:
    "Abulele has a Diploma in Information Technology: Software Development.",
  projects:
    "Abulele has worked on Momentum 2.0, a running and fitness management application, and HelpDesk Ticketing System 2.0, a support ticket management platform that is currently in development.",
  skills:
    "His technical experience and interests include C#, .NET, JavaScript, React, SQL, Python, Firebase and Power BI. He's currently strengthening his software development foundations.",
  interests:
    "That shelf is still being stocked! Abulele's interests and hobbies haven't been catalogued yet. Check back soon.",
  private:
    "Some books in this library are kept in the private collection, and personal details like that aren't shared with visitors. I can tell you about his background, education, projects or technical skills instead.",
  fallback:
    "That's an interesting question! My shelves are still being organised, so I don't have that one yet. Try asking about his background, education, projects or technical skills.",
};

// Order matters: the first matching intent wins. Private comes first so
// sensitive questions are never answered by a broader intent.
const intents = [
  {
    id: "private",
    keywords: [
      "age", "old", "birthday", "birth", "born", "dob",
      "phone", "number", "email", "address", "contact", "salary", "id",
    ],
  },
  { id: "location", keywords: ["where", "from", "live", "lives", "location", "city", "based"] },
  { id: "interests", keywords: ["hobby", "hobbies", "enjoy", "enjoys", "interests", "fun", "outside", "free"] },
  { id: "projects", keywords: ["project", "projects", "built", "build", "builds", "portfolio", "app", "apps"] },
  { id: "skills", keywords: ["skill", "skills", "technology", "technologies", "technical", "tech", "program", "programming", "languages", "stack"] },
  { id: "education", keywords: ["education", "study", "studied", "diploma", "degree", "qualification", "qualifications", "school"] },
  { id: "about", keywords: ["about", "who", "background", "introduce", "bio"] },
];

export function getResponse(question) {
  const words = new Set(question.toLowerCase().match(/[a-z]+/g) ?? []);
  const match = intents.find((intent) =>
    intent.keywords.some((keyword) => words.has(keyword))
  );
  return answers[match ? match.id : "fallback"];
}
