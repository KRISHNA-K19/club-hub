import { fetchEventById, fetchRsvps } from "@repo/db";
import { EventItem, RSVP } from "@repo/types";
import EventRealtime from "@/components/EventRealtime";

interface EventDetailsPageProps {
  params: { id: string };
}

async function getEventDetails(id: string) {
  const event = await fetchEventById(id);
  const rsvps = await fetchRsvps(id);
  return { event, rsvps };
}

export default async function EventDetailsPage({ params }: EventDetailsPageProps) {
  const { event, rsvps } = await getEventDetails(params.id);

  if (!event) return <div>Event not found</div>;

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">{event.title}</h1>
      <p>{event.description}</p>
      <p>{new Date(event.event_date).toLocaleString()}</p>
      <p>Location: {event.location}</p>
      <EventRealtime eventId={event.id} initialRsvps={rsvps} />
      <form className="mt-4" action={`/api/events/${event.id}/rsvp`} method="POST">
        <label className="mr-2">RSVP:</label>
        <select name="status" className="border rounded px-2 py-1">
          <option value="yes">Yes</option>
          <option value="no">No</option>
          <option value="maybe">Maybe</option>
        </select>
        <button type="submit" className="ml-2 px-4 py-2 bg-green-600 text-white rounded">Update</button>
      </form>
    </main>
  );
}
