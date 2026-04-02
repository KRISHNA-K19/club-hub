import Link from "next/link";
import { Card } from "@repo/ui";
import { fetchEvents, deleteEvent, fetchRsvps } from "@repo/db";

async function getData() {
  const events = await fetchEvents();
  const rsvps = await fetchRsvps();
  return { events, rsvps };
}

export default async function EventsPage() {
  const { events, rsvps } = await getData();

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Manage Events</h1>
      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        {events.map((event) => {
          const count = rsvps.filter((r) => r.event_id === event.id && r.status === "yes").length;
          return (
            <Card key={event.id} title={event.title} description={`${new Date(event.event_date).toLocaleDateString()} • ${count} yes`}>
              <div className="mt-2 flex gap-2">
                <Link href={`/admin/events/${event.id}`} className="text-blue-600 underline">Details</Link>
                <form method="POST" action={`/admin/events/${event.id}/delete`}>
                  <button className="text-red-600 underline">Delete</button>
                </form>
              </div>
            </Card>
          );
        })}
      </div>
    </main>
  );
}
