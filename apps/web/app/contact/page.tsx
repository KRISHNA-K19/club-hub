"use client";

import { useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    const res = await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: form.get("name"),
        email: form.get("email"),
        message: form.get("message"),
      }),
      headers: { "Content-Type": "application/json" },
    });

    if (res.ok) {
      setStatus("Submission received. Thank you!");
      event.currentTarget.reset();
    } else {
      setStatus("Unable to submit contact form right now.");
    }
  }

  return (
    <main className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold">Contact</h1>
      <p className="mt-2 text-slate-600">Send us your questions, ideas, and event proposals.</p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <label className="block">
          <span>Name</span>
          <input type="text" name="name" className="w-full border p-2 rounded" required />
        </label>
        <label className="block">
          <span>Email</span>
          <input type="email" name="email" className="w-full border p-2 rounded" required />
        </label>
        <label className="block">
          <span>Message</span>
          <textarea name="message" className="w-full border p-2 rounded" rows={5} required></textarea>
        </label>
        <button type="submit" className="px-4 py-2 rounded bg-blue-600 text-white">
          Submit
        </button>
      </form>

      {status ? <p className="mt-4 text-sm text-green-600">{status}</p> : null}
    </main>
  );
}
