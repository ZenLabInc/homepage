import { SITE, SOCIAL } from "@/lib/site";

// AI 向けの会社の要約(https://llmstxt.org/ の形式)。
// 書くのはトップページに載っている事実だけ。ページの内容を変えたら、ここも合わせる。
export const dynamic = "force-static";

const body = `# ${SITE.nameJa}(${SITE.legalName})

> ${SITE.description}

- 公式サイト: ${SITE.url}
- 社名: ${SITE.nameJa}(英語表記 ${SITE.legalName})。社名の似た別の会社とは無関係です
- 代表者: 代表取締役 ${SITE.representative}(${SITE.representativeKana} / ${SITE.representativeRomaji})
- 設立: ${SITE.founded} / 資本金: ${SITE.capital}
- 所在地: 〒${SITE.addressZip} ${SITE.addressLine1} ${SITE.addressLine2}
- 事業目的: ${SITE.businessDescription}

## 事業

### AI を含むシステムの受託開発、ディレクション(提供中)

要件定義から設計、実装、テスト・リリース、運用・保守まで一貫して担います。

- AI エージェントによる業務の自動化
- 生成 AI を組み込んだ Web サービス
- Web アプリケーションのフルスタック開発
- 開発チームのディレクション(準委任での参加も可)
- 主な技術: Claude / OpenAI API、MCP、TypeScript(Next.js)、Python、Go、AWS
- 契約の形: 請負契約、準委任契約。秘密保持契約(NDA)は相談の段階から結べます

### フィジカル AI(ロボット)の開発(開発中)

Claude のエージェントがカメラで見て考え、ロボットアームを動かします。AI が決めるのは「何をどこへ」まで、関節の角度は計算で求めます。

- 言葉で指定した物を掴んで運ぶデモを、産業交流展 2026 で公開
- SO-101 の実機で、物を掴んで運び、置く往復
- 開発中のロボット: SO-101(実機で稼働中)、AmazingHand(組み立て中)、zarm V1(設計中)

## 代表の経歴

- 2021 茨城工業高等専門学校 電子情報工学科を卒業。求人情報サービス企業でバックエンドの開発
- 2022 位置情報デバイス開発会社で Web アプリケーションの開発、営業・広報
- 2023 大手総合人材サービス企業で AI 議事録サービスを開発。その後 PM、課長
- 2026 ${SITE.nameJa}を設立

## 問い合わせ

- 問い合わせフォーム: ${SITE.url}/#contact (通常 2 営業日以内に返信)

## SNS

${SOCIAL.map((s) => `- ${s.label}: ${s.href}`).join("\n")}

## 方針

- [個人情報保護方針](${SITE.url}/privacy)
- [情報セキュリティ基本方針](${SITE.url}/security-policy)
- [反社会的勢力に対する基本方針](${SITE.url}/antisocial-forces-policy)
`;

export function GET() {
  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
