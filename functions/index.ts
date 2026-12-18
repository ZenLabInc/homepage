// トップ(/)。AI エージェントが Accept: text/markdown で開いたら、会社の要約(/index.md)を Markdown で返す
// (Next.js の middleware の代わり。2026-12-19 に Cloudflare Pages へ移した)
export const onRequestGet: PagesFunction<{ ASSETS: Fetcher }> = async ({ request, env }) => {
  if ((request.headers.get("accept") ?? "").includes("text/markdown")) {
    const r = await env.ASSETS.fetch(new URL("/index.md", request.url));
    return new Response(r.body, { status: r.status, headers: { "content-type": "text/markdown; charset=utf-8", vary: "accept" } });
  }
  const r = await env.ASSETS.fetch(request);
  const h = new Headers(r.headers); h.append("vary", "accept");
  return new Response(r.body, { status: r.status, headers: h });
};
