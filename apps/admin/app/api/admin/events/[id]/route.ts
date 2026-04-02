import { NextResponse } from "next/server";
import { deleteEvent } from "@repo/db";

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    await deleteEvent(params.id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Could not delete event" }, { status: 500 });
  }
}
