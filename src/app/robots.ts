import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

// AI assistants' crawlers, named so the choice to let them in is explicit.
// Search/answer bots fetch pages to cite them; training bots decide whether
// the product is known to the model at all. All are allowed on purpose.
const AI_CRAWLERS = [
  // OpenAI / ChatGPT
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  // Anthropic / Claude
  "ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai",
  // Google / Gemini
  "Google-Extended", "Googlebot",
  // Microsoft Copilot
  "Bingbot",
  // Perplexity
  "PerplexityBot", "Perplexity-User",
  // Apple, Meta, Amazon, DuckDuckGo, Mistral, Cohere, You.com, Common Crawl
  "Applebot", "Applebot-Extended", "meta-externalagent", "Amazonbot", "DuckAssistBot", "MistralAI-User", "cohere-ai", "YouBot", "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: AI_CRAWLERS, allow: "/" }, { userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
