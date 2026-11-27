import { NextResponse } from "next/server";
import { getLabDoc } from "@/lib/content";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const certSlug = params.get("cert");
  const moduleSlug = params.get("module");
  const labSlug = params.get("lab");

  if (!certSlug || !moduleSlug || !labSlug) {
    return NextResponse.json({ error: "Missing information." }, { status: 400 });
  }

  try {
    const lab = await getLabDoc(certSlug, moduleSlug, labSlug);
    if (!lab) return NextResponse.json({ error: "Lab not found." }, { status: 404 });
    return NextResponse.json({ solution: lab.solution ?? "" });
  } catch {
    return NextResponse.json({ error: "The solution could not be loaded." }, { status: 500 });
  }
}
