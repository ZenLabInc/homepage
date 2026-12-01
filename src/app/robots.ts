import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// 回答のためにページを読みに来る AI(検索・ユーザーの依頼)は許可し、
// モデルの学習用のクローラーは拒否する(2026-12-01 代表決定)。
// zenlab.co.jp 側は Cloudflare の管理する robots.txt で同じ方針にしている。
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

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: TRAINING_CRAWLERS, disallow: "/" },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
