import Link from "next/link";
import { Button, Card } from "@repo/ui";
import { fetchEvents } from "@repo/db";

async function getEvents() {
  return await fetchEvents();
}

export default async function Home() {
  const events = await getEvents();

  return (
    <main className="min-h-screen p-8 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <section className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold">ClubHub</h1>
        <p className="mt-3 text-lg">Organize events, manage RSVP, and connect in real time.</p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {events.slice(0, 6).map((event) => (
            <Card key={event.id} title={event.title} description={event.location}>
              <p className="text-sm">{new Date(event.event_date).toLocaleString()}</p>
              <Link href={`/events/${event.id}`} className="mt-2 inline-block">
                <Button>View details</Button>
              </Link>
            </Card>
          ))}
        </div>

        <div className="mt-8">
          <Link href="/about" className="underline">
            About
          </Link>{" "}
          ·
          <Link href="/manifesto" className="underline ml-2">
            Manifesto
          </Link>{" "}
          ·
          <Link href="/gallery" className="underline ml-2">
            Gallery
          </Link>{" "}
          ·
          <Link href="/contact" className="underline ml-2">
            Contact
          </Link>
        </div>
      </section>
    </main>
  );
}
