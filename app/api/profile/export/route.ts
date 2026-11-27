import { NextResponse } from "next/server";
import { requireApiUser } from "@/lib/auth/guard";
import { getServerProgress } from "@/lib/progress-server";

export const runtime = "nodejs";

// A copy of everything the site stores about the signed-in person, as a file to download
export async function GET(request: Request) {
  const auth = await requireApiUser(request);
  if (!auth.ok) return auth.response;

  const { adminApplication, ...profile } = auth.user;
  const data = {
    exportedAt: new Date().toISOString(),
    profile,
    adminApplication,
    completedLessons: await getServerProgress(auth.user.id),
  };

  return new NextResponse(JSON.stringify(data, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": 'attachment; filename="open-certify-my-data.json"',
      "Cache-Control": "no-store",
    },
  });
}
