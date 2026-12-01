import { SITE } from "@/lib/site";

// 回答のためにページを読みに来る AI(検索・ユーザーの依頼)は許可し、
// モデルの学習用のクローラーは拒否する(2026-12-01 代表決定)。
// zenlab.co.jp 側は Cloudflare の管理する robots.txt で同じ方針にしている。
// Content-Signal は https://contentsignals.org/ の書式。
const TRAINING_CRAWLERS = [
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "Claude-Web",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Bytespider",
  "meta-externalagent",
  "cohere-ai",
  "MistralAI-Training",
  "Amazonbot",
];

const body = `User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

${TRAINING_CRAWLERS.map((ua) => `User-agent: ${ua}`).join("\n")}
Disallow: /

Sitemap: ${SITE.url}/sitemap.xml
`;

export const dynamic = "force-static";

export function GET() {
  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
