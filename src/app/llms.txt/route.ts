import { LLMS_BODY } from "@/lib/llms";

export const dynamic = "force-static";

export function GET() {
  return new Response(LLMS_BODY, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
