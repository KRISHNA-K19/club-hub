import { NextResponse } from "next/server";
import { createEvent } from "@repo/db";

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.title || !body.event_date) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  try {
    const newEvent = await createEvent({
      title: body.title,
      description: body.description || "",
      location: body.location || "",
      event_date: body.event_date,
      max_capacity: Number(body.max_capacity) || null,
      image_url: body.image_url || "",
      created_by: body.created_by || null,
      created_at: new Date().toISOString(),
    });

    return NextResponse.json(newEvent);
  } catch (error) {
    return NextResponse.json({ error: "Cannot create event" }, { status: 500 });
  }
}
