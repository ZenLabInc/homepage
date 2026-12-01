import { NextResponse, type NextRequest } from "next/server";

// AI エージェントが Accept: text/markdown でトップを開いたら、会社の要約を Markdown で返す。
export function middleware(req: NextRequest) {
  const accept = req.headers.get("accept") ?? "";
  if (accept.includes("text/markdown")) {
    return NextResponse.rewrite(new URL("/index.md", req.url));
  }
  return NextResponse.next();
}

export const config = { matcher: "/" };
