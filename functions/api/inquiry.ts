// POST /api/inquiry(Cloudflare Pages Functions)。2026-12-19 に Amplify から Cloudflare Pages へ移した(代表依頼)。
// 送信は Amazon SES v2(ap-northeast-1)の API を SigV4 で直接呼ぶ。鍵は Pages の秘密の環境変数
// AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY(ses:SendEmail を info@zenlab.co.jp だけに絞った IAM ユーザー)。
// 鍵が無い・送れないときは 502 を返し、フォームは今までどおり直接メールの案内を出す。
import { createInquiryHandler, inquiryText } from "../../src/lib/inquiry";

interface Env { AWS_ACCESS_KEY_ID?: string; AWS_SECRET_ACCESS_KEY?: string }
const REGION = "ap-northeast-1";
const HOST = `email.${REGION}.amazonaws.com`;
const MAILBOX = "info@zenlab.co.jp";

const enc = new TextEncoder();
const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
const sha = async (s: string) => hex(await crypto.subtle.digest("SHA-256", enc.encode(s)));
async function hmac(key: ArrayBuffer | Uint8Array, s: string) {
  const k = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return crypto.subtle.sign("HMAC", k, enc.encode(s));
}

async function sesSend(env: Env, body: object) {
  if (!env.AWS_ACCESS_KEY_ID || !env.AWS_SECRET_ACCESS_KEY) throw new Error("NoCredentials");
  const payload = JSON.stringify(body);
  const now = new Date();
  const amz = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const day = amz.slice(0, 8);
  const path = "/v2/email/outbound-emails";
  const ph = await sha(payload);
  const canonical = ["POST", path, "", `content-type:application/json\nhost:${HOST}\nx-amz-date:${amz}\n`, "content-type;host;x-amz-date", ph].join("\n");
  const scope = `${day}/${REGION}/ses/aws4_request`;
  const toSign = ["AWS4-HMAC-SHA256", amz, scope, await sha(canonical)].join("\n");
  let k = await hmac(enc.encode("AWS4" + env.AWS_SECRET_ACCESS_KEY), day);
  k = await hmac(k, REGION); k = await hmac(k, "ses"); k = await hmac(k, "aws4_request");
  const sig = hex(await hmac(k, toSign));
  const res = await fetch(`https://${HOST}${path}`, {
    method: "POST",
    headers: {
      "content-type": "application/json", "x-amz-date": amz,
      authorization: `AWS4-HMAC-SHA256 Credential=${env.AWS_ACCESS_KEY_ID}/${scope}, SignedHeaders=content-type;host;x-amz-date, Signature=${sig}`,
    },
    body: payload,
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error("SesError" + res.status);
}

export const onRequestPost: PagesFunction<Env> = ({ request, env }) =>
  createInquiryHandler(async (mail) => {
    await sesSend(env, {
      FromEmailAddress: `ZenLab Web <${MAILBOX}>`,
      Destination: { ToAddresses: [MAILBOX] },
      ReplyToAddresses: [mail.email],
      Content: { Simple: {
        Subject: { Data: `【ZenLab お問い合わせ】${mail.name}`, Charset: "UTF-8" },
        Body: { Text: { Data: inquiryText(mail), Charset: "UTF-8" } },
      } },
    });
  })(request);
