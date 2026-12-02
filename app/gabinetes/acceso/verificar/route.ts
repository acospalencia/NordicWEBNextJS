import { NextResponse } from "next/server";
import { cabinetPath, getCabinet } from "@/lib/gabinetes";
import {
  cabinetAccessPath,
  cabinetSessionCookie,
  cabinetSessionLifetime,
  createCabinetSession,
  isCabinetAccessCode,
} from "@/lib/gabinetes-acceso";

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  const panel = form?.get("panel");
  const cabinet = typeof panel === "string" ? getCabinet(panel) : undefined;
  const headers = { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" };

  if (!cabinet) return new NextResponse(null, { status: 400, headers });

  const code = form?.get("codigo");
  const session = typeof code === "string" && isCabinetAccessCode(cabinet.id, code.trim())
    ? createCabinetSession()
    : null;

  const response = new NextResponse(null, {
    status: 303,
    headers: { ...headers, Location: session ? cabinetPath(cabinet.id) : cabinetAccessPath(cabinet.id, true) },
  });

  if (session) {
    response.cookies.set(cabinetSessionCookie, session, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/gabinetes",
      maxAge: cabinetSessionLifetime,
    });
  }

  return response;
}
