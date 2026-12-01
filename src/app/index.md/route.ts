import { LLMS_BODY } from "@/lib/llms";

// Accept: text/markdown で / を開いた AI に、middleware からここを返す。
// CDN に載ると人にも Markdown が出てしまうので、キャッシュさせない。
export const dynamic = "force-static";

export function GET() {
  return new Response(LLMS_BODY, {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      "cache-control": "private, no-store",
      vary: "Accept",
    },
  });
}
