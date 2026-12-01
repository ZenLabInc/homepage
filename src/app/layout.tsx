import type { Metadata, Viewport } from "next";
import { SITE, SOCIAL } from "@/lib/site";
import "./fonts.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  other: { "google-adsense-account": "ca-pub-5243312550179275" },
  authors: [{ name: SITE.legalName, url: SITE.url }],
  creator: SITE.legalName,
  publisher: SITE.legalName,
  keywords: [
    "zarm", "ロボットアーム", "Claude Code", "Codex", "MCP", "AIエージェント",
    "電子工作", "ものづくり", "AI", "ロボティクス", "ZenLab",
  ],
  alternates: { canonical: SITE.url },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    creator: "@ZenLab0521",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

// AI や検索エンジンが会社を取り違えないよう、会社概要と同じ事実を構造化して渡す。
// 法人番号・電話・メールは載せない(2026-11-19 代表決定。求められたらメールで伝える)。
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE.url}/#organization`,
  name: SITE.nameJa,
  legalName: SITE.nameJa,
  alternateName: [SITE.legalName, SITE.name],
  url: SITE.url,
  logo: `${SITE.url}/icon.png`,
  description: SITE.description,
  foundingDate: "2026-05-21",
  founder: {
    "@type": "Person",
    name: SITE.representative,
    alternateName: SITE.representativeRomaji,
    jobTitle: "代表取締役",
  },
  address: {
    "@type": "PostalAddress",
    postalCode: SITE.addressZip,
    addressCountry: "JP",
    addressRegion: "東京都",
    addressLocality: "新宿区",
    streetAddress: `新宿2丁目8番15号 ${SITE.addressLine2}`,
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "お問い合わせ",
    url: `${SITE.url}${SITE.contactPath}`,
    availableLanguage: ["ja"],
  },
  knowsAbout: [
    "AI エージェントによる業務の自動化",
    "生成 AI を組み込んだ Web サービスの開発",
    "MCP(Model Context Protocol)",
    "フィジカル AI",
    "ロボットアームの制御",
  ],
  sameAs: SOCIAL.map((s) => s.href),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ja"
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
