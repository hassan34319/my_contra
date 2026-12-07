import { NextResponse } from "next/server";
import type { NextFetchEvent, NextRequest } from "next/server";

/** Records visits from AI and search crawlers.
 *  These crawlers download pages without running the browser tracking script,
 *  so the normal analytics never sees them. This notes each visit in PostHog
 *  as a "crawler_visit" event with the crawler's name and the page it read.
 *  Order matters: the more specific names come first. */
const crawlers: [RegExp, string, "ai" | "search" | "preview"][] = [
  [/OAI-SearchBot/i, "OAI-SearchBot (ChatGPT search)", "ai"],
  [/ChatGPT-User/i, "ChatGPT-User (ChatGPT browsing for a user)", "ai"],
  [/GPTBot/i, "GPTBot (OpenAI)", "ai"],
  [/Claude-SearchBot/i, "Claude-SearchBot", "ai"],
  [/Claude-User/i, "Claude-User (Claude browsing for a user)", "ai"],
  [/ClaudeBot|anthropic-ai/i, "ClaudeBot (Anthropic)", "ai"],
  [/Perplexity-User/i, "Perplexity-User (Perplexity browsing for a user)", "ai"],
  [/PerplexityBot/i, "PerplexityBot", "ai"],
  [/MistralAI-User/i, "MistralAI-User", "ai"],
  [/DuckAssistBot/i, "DuckAssistBot (DuckDuckGo AI)", "ai"],
  [/Meta-ExternalAgent/i, "Meta-ExternalAgent (Meta AI)", "ai"],
  [/Amazonbot/i, "Amazonbot", "ai"],
  [/Bytespider/i, "Bytespider (ByteDance)", "ai"],
  [/CCBot/i, "CCBot (Common Crawl)", "ai"],
  [/cohere-ai/i, "cohere-ai", "ai"],
  [/YouBot/i, "YouBot (You.com)", "ai"],
  [/Googlebot/i, "Googlebot", "search"],
  [/bingbot/i, "Bingbot", "search"],
  [/DuckDuckBot/i, "DuckDuckBot", "search"],
  [/YandexBot/i, "YandexBot", "search"],
  [/Applebot/i, "Applebot", "search"],
  [/LinkedInBot/i, "LinkedInBot (link preview)", "preview"],
  [/Twitterbot/i, "Twitterbot (link preview)", "preview"],
  [/facebookexternalhit/i, "Facebook (link preview)", "preview"],
  [/Slackbot/i, "Slackbot (link preview)", "preview"],
];

const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

export function middleware(req: NextRequest, event: NextFetchEvent) {
  const ua = req.headers.get("user-agent") ?? "";
  const hit = key ? crawlers.find(([pattern]) => pattern.test(ua)) : undefined;

  if (hit) {
    const [, name, kind] = hit;
    event.waitUntil(
      fetch("https://us.i.posthog.com/i/v0/e/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          api_key: key,
          event: "crawler_visit",
          distinct_id: `crawler:${name}`,
          properties: {
            crawler: name,
            crawler_kind: kind,
            path: req.nextUrl.pathname,
            $current_url: req.nextUrl.href,
            user_agent: ua.slice(0, 300),
            $process_person_profile: false,
          },
        }),
      }).catch(() => undefined),
    );
  }

  return NextResponse.next();
}

/** Run on pages and text files only, not on images, scripts or other assets. */
export const config = {
  matcher: ["/((?!_next/|favicon|.*\\.(?:png|jpg|jpeg|webp|svg|ico|css|js|woff2?)$).*)"],
};
