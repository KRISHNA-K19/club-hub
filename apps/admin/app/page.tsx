import Link from "next/link";
import { fetchEvents, fetchRsvps } from "@repo/db";

async function getStats() {
  const events = await fetchEvents();
  const rsvps = await fetchRsvps("");
  return { events, rsvps };
}

export default async function AdminPage() {
  const { events, rsvps } = await getStats();
  const totals = {
    yes: rsvps.filter((r) => r.status === "yes").length,
    maybe: rsvps.filter((r) => r.status === "maybe").length,
    no: rsvps.filter((r) => r.status === "no").length,
  };

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border rounded">Total events: {events.length}</div>
        <div className="p-4 border rounded">Total RSVPs: {rsvps.length}</div>
        <div className="p-4 border rounded">Yes / Maybe / No: {totals.yes} / {totals.maybe} / {totals.no}</div>
      </div>

      <div className="mt-8 space-x-3">
        <Link href="/admin/events" className="text-blue-600 underline">Manage Events</Link>
        <Link href="/admin/create-event" className="text-blue-600 underline">Create Event</Link>
      </div>
    </main>
  );
}
