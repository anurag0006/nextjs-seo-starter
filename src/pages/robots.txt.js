import { sendText } from "@/lib/sitemaps";
import { SITE_URL } from "@/lib/site";

// Paths no crawler needs. robots.txt controls crawling, not indexing:
// use a noindex tag or header to keep a crawlable page out of results.
const PRIVATE_PATHS = ["/api/"];

// AI search and assistant crawlers. Listed explicitly so you can switch any of
// them off with a "Disallow: /" line. Allowing them lets ChatGPT, Claude,
// Perplexity and Gemini read and cite the site.
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
];

const group = (agent) => [`User-agent: ${agent}`, "Allow: /", ...PRIVATE_PATHS.map((p) => `Disallow: ${p}`)].join("\n");

function buildRobotsTxt() {
  return `${group("*")}

# AI search and assistant crawlers. Site summary for LLMs: ${SITE_URL}/llms.txt
${AI_CRAWLERS.map(group).join("\n\n")}

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

export function getServerSideProps({ res }) {
  return sendText(res, buildRobotsTxt(), "text/plain; charset=utf-8");
}

export default function Robots() {
  return null;
}
