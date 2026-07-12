import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { passcode } = await req.json().catch(() => ({ passcode: "" }));
  const expected = process.env.ADMIN_PASSCODE || "s2admin";
  if (passcode === expected) return NextResponse.json({ ok: true });
  return NextResponse.json({ ok: false }, { status: 401 });
}
