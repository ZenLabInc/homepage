# ZenLab コーポレートサイト

[English](README.en.md)

株式会社ZenLabの公式サイトを構成するNext.jsアプリです。会社情報、事業内容、問い合わせフォーム、検索エンジン向けメタデータを一つのリポジトリで管理しています。

## 主な機能

- 日本語の会社紹介と事業内容
- レスポンシブなランディングページ
- 問い合わせフォームの入力検証と迷惑送信対策
- Amazon SESを使った問い合わせメール送信(Cloudflare Pages Functions から送る)
- Open Graph画像、favicon、sitemap、robots設定
- Cloudflare Pages での配信(静的に書き出したページと Pages Functions)

## 必要なもの

- Node.js 20以上
- pnpm 9以上

ローカル表示だけであればAWSアカウントは不要です。問い合わせメールを実際に送るには、Cloudflare Pages の秘密の環境変数に送信用の鍵が必要です(下の「配備」)。秘密鍵やアクセスキーをリポジトリへ保存しないでください。

## セットアップ

```sh
git clone https://github.com/ZenLabInc/homepage.git
cd homepage
corepack enable
pnpm install
pnpm dev
```

ブラウザで <http://localhost:3000> を開きます。

## 検証

```sh
pnpm typecheck
node --experimental-strip-types --test tests/inquiry.test.mjs
pnpm build
```

問い合わせのテストは送信処理を差し替えて実行し、実際のメールは送りません。

## 構成

| パス | 内容 |
|---|---|
| `src/app/` | ページ、メタデータ(静的に書き出す) |
| `functions/` | Cloudflare Pages Functions(問い合わせ API `/api/inquiry`、トップを Markdown で返す処理) |
| `src/components/` | ヘッダー、フッター、各セクション、UI部品 |
| `src/lib/` | サイト情報、ブランド定義、問い合わせ処理 |
| `public/` | ロゴと公開画像、`_redirects`・`_headers` |
| `tests/` | 問い合わせ処理の自動テスト |

## 変更するとき

会社名、住所、説明などの共通情報は `src/lib/site.ts` を更新します。ブランドロゴのパスは `src/lib/brand.ts`、ページ本文は `src/components/sections/` にあります。公開前に型検査、テスト、ビルドを実行してください。

## 配備

2026-12-19 に AWS Amplify から Cloudflare Pages(プロジェクト `zenlab-homepage`)に移した。`main` に push すると、Cloudflare が `pnpm build` を走らせ、`out/` と `functions/` を本番に出す。`www.zenlab.co.jp` が本体で、`zenlab.co.jp` は Cloudflare の転送ルールで www へ送る。

- 問い合わせメール:`functions/api/inquiry.ts` が Amazon SES(ap-northeast-1)の API を直接呼び、`info@zenlab.co.jp` に送る。鍵は IAM ユーザー `zenlab-homepage-inquiry` のアクセスキーで、`info@zenlab.co.jp` から `info@zenlab.co.jp` への `ses:SendEmail` だけを許している。Pages の秘密の環境変数 `AWS_ACCESS_KEY_ID`・`AWS_SECRET_ACCESS_KEY` に入れてある(値はどこにも書かない)
- 鍵を替えるとき:新しい鍵を作り、`wrangler pages secret bulk <JSON> --project-name zenlab-homepage` で本番とプレビューに入れて配備し直し、送信を確かめてから古い鍵を消す
- 鍵が無い・送れないときは、フォームが失敗を返し、直接メールの案内を出す

## 公開と安全性

このリポジトリに問い合わせ本文、メールアドレスの一覧、AWS認証情報、生成済みの設定ファイルをコミットしないでください。依存パッケージと `out/` は生成物であり、Git管理の対象外です。

## ライセンス

ライセンス表記が追加されるまでは、著作権者から明示的に許可された範囲を除き、コードの再利用・再配布はできません。
