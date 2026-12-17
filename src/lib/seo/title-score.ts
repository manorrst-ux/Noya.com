export type TitleAnalysis = {
  score: number;
  grade: string;
  checks: { label: string; ok: boolean; tip: string }[];
  keywords: string[];
  tags: string[];
  titleIdeas: string[];
  thumbnailIdeas: string[];
};

const POWER_WORDS = [
  "secret", "never", "nobody", "why", "how", "stop", "mistake", "truth",
  "shocking", "amazing", "instantly", "free", "best", "worst", "hidden",
  "real", "actually", "finally", "warning", "changed", "broke", "killed",
];

const STOP_WORDS = new Set([
  "the", "a", "an", "and", "or", "of", "to", "in", "on", "for", "with",
  "is", "are", "was", "were", "this", "that", "it", "you", "your", "my",
  "me", "i", "we", "they", "he", "she", "at", "by", "from", "as", "be",
]);

export function extractKeywords(text: string): string[] {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP_WORDS.has(w));
  return [...new Set(words)].slice(0, 8);
}

export function analyzeTitle(title: string, topic: string): TitleAnalysis {
  const clean = title.trim();
  const lower = clean.toLowerCase();
  const words = clean.split(/\s+/).filter(Boolean);
  const keywords = extractKeywords(`${topic} ${clean}`);
  const hasNumber = /\d/.test(clean);
  const hasQuestion = clean.includes("?");
  const hasPower = POWER_WORDS.some((w) => lower.includes(w));
  const hasEmoji = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(clean);
  const goodLength = clean.length >= 30 && clean.length <= 70;
  const notTooLong = clean.length <= 100;
  const keywordEarly = keywords.length > 0 && lower.indexOf(keywords[0]) < 40;
  const capsWords = words.filter((w) => w.length > 2 && w === w.toUpperCase()).length;
  const notShouting = capsWords <= 2;

  const checks = [
    { label: "Length 30–70 characters", ok: goodLength, tip: "Titles in this range show fully on mobile and search." },
    { label: "Under 100 characters", ok: notTooLong, tip: "YouTube truncates very long titles." },
    { label: "Contains a number", ok: hasNumber, tip: "Numbers (3, 7, 30 days) raise click-through rate." },
    { label: "Curiosity / question hook", ok: hasQuestion || hasPower, tip: "Add a question or a power word like 'secret' or 'why'." },
    { label: "Power word included", ok: hasPower, tip: "Try: secret, never, nobody, truth, hidden, finally." },
    { label: "Main keyword near the start", ok: keywordEarly, tip: "Put the most searched word in the first half." },
    { label: "Emoji for Shorts feed", ok: hasEmoji, tip: "One emoji helps the title stand out in the feed." },
    { label: "Not ALL CAPS shouting", ok: notShouting, tip: "One or two capitalised words maximum." },
  ];

  const passed = checks.filter((c) => c.ok).length;
  const score = Math.round((passed / checks.length) * 100);
  const grade = score >= 85 ? "Excellent" : score >= 65 ? "Good" : score >= 45 ? "Average" : "Needs work";

  const base = topic.trim() || keywords.slice(0, 3).join(" ") || "this topic";
  const titleIdeas = [
    `Why Nobody Talks About ${titleCase(base)} 😱`,
    `The Secret Behind ${titleCase(base)}`,
    `3 Mistakes Everyone Makes With ${titleCase(base)}`,
    `${titleCase(base)}: What Actually Happened?`,
    `I Tried ${titleCase(base)} for 30 Days — Here's the Truth`,
    `Stop Doing ${titleCase(base)} Wrong!`,
  ];

  const thumbBase = (keywords[0] ?? base).toUpperCase();
  const thumbnailIdeas = [
    `${thumbBase}?!`,
    `NOBODY KNEW`,
    `THE TRUTH`,
    `3 MISTAKES`,
    `IT CHANGED EVERYTHING`,
    `WAIT... WHAT?`,
  ];

  const tags = [
    ...keywords,
    keywords.slice(0, 2).join(" "),
    `${base.toLowerCase()} explained`,
    `${base.toLowerCase()} shorts`,
    "viral shorts",
    "youtube shorts",
  ].filter((t, i, arr) => t.trim().length > 2 && arr.indexOf(t) === i).slice(0, 15);

  return { score, grade, checks, keywords, tags, titleIdeas, thumbnailIdeas };
}

function titleCase(text: string): string {
  return text.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
}
