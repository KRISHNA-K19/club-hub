"use client";

import { useState } from "react";

export default function CreateEventPage() {
  const [status, setStatus] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = {
      title: form.get("title"),
      description: form.get("description"),
      location: form.get("location"),
      event_date: form.get("event_date"),
      max_capacity: Number(form.get("max_capacity")),
      image_url: form.get("image_url"),
      created_by: process.env.NEXT_PUBLIC_DUMMY_USER_ID,
    };

    const res = await fetch("/api/admin/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setStatus("Event created successfully.");
      event.currentTarget.reset();
    } else {
      setStatus("Failed to create event.");
    }
  }

  return (
    <main className="p-8 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold">Create Event</h1>
      <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
        {["title", "description", "location", "event_date", "image_url"].map((field) => (
          <label className="block" key={field}>
            <span className="capitalize">{field.replace("_", " ")}</span>
            <input name={field} required className="w-full border rounded p-2" />
          </label>
        ))}
        <label className="block">
          <span>Max capacity</span>
          <input type="number" name="max_capacity" className="w-full border rounded p-2" />
        </label>
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
      </form>
      {status ? <p className="mt-3">{status}</p> : null}
    </main>
  );
}
