import { NextResponse } from "next/server";
import { MongoClient } from "mongodb";

export const runtime = "nodejs";

let clientPromise: Promise<MongoClient> | null = null;

function getClient(uri: string) {
  if (!clientPromise) clientPromise = new MongoClient(uri).connect();
  return clientPromise;
}

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "The request could not be read." }, { status: 400 });
  }

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const subject = clean(body.subject, 150);
  const message = clean(body.message, 1000);
  const company = clean(body.company, 100);

  // Real visitors never see the "company" field, so a filled one means a bot
  if (company) return NextResponse.json({ ok: true });

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (name.length < 2 || !emailOk || subject.length < 3 || message.length < 10) {
    return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    return NextResponse.json({ error: "Messages are not set up on this server yet." }, { status: 503 });
  }

  try {
    const client = await getClient(uri);
    await client
      .db(process.env.MONGODB_DB ?? "open-certify")
      .collection("contact_messages")
      .insertOne({ name, email, subject, message, createdAt: new Date() });
    return NextResponse.json({ ok: true });
  } catch {
    clientPromise = null;
    return NextResponse.json({ error: "The message could not be saved." }, { status: 500 });
  }
}
