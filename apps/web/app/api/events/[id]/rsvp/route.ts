import { NextResponse } from "next/server";
import { upsertRsvp } from "@repo/db";

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const body = await request.json();
  const status: "yes" | "no" | "maybe" = body.status;
  const userId = body.user_id || process.env.DUMMY_USER_ID;

  if (!userId || !status) {
    return NextResponse.json({ error: "Missing user or status" }, { status: 400 });
  }

  try {
    const rsvp = await upsertRsvp(userId, params.id, status);
    return NextResponse.json(rsvp);
  } catch (error) {
    return NextResponse.json({ error: "Unable to save RSVP" }, { status: 500 });
  }
}
