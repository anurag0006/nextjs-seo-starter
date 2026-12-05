/**
 * /llms.txt: a Markdown summary of the site for AI assistants and LLM-based
 * search (proposed standard: https://llmstxt.org). Built from the same data as
 * the pages, so new services and posts appear automatically.
 */
import { posts, postPath } from "@/data/posts";
import { services, servicePath } from "@/data/services";
import { sendText } from "@/lib/sitemaps";
import { getAbsoluteUrl, siteConfig } from "@/lib/site";

const line = (title, path, note) => `- [${title}](${getAbsoluteUrl(path)})${note ? `: ${note}` : ""}`;

function buildLlmsTxt() {
  return `# ${siteConfig.name}

> ${siteConfig.description}

## Services
${services.map((s) => line(s.name, servicePath(s), s.answer)).join("\n")}

## Blog
${posts.map((p) => line(p.title, postPath(p), p.description)).join("\n")}

## About
${line(`About ${siteConfig.name}`, "/about", "who we are and how we work")}

## Optional
${line("Sitemap", "/sitemap.xml", "every indexable URL")}
`;
}

export function getServerSideProps({ res }) {
  return sendText(res, buildLlmsTxt(), "text/plain; charset=utf-8");
}

export default function LlmsTxt() {
  return null;
}
