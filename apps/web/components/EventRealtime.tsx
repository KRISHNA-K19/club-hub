"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@repo/db";
import { RSVP } from "@repo/types";

interface Props {
  eventId: string;
  initialRsvps: RSVP[];
}

export default function EventRealtime({ eventId, initialRsvps }: Props) {
  const [rsvps, setRsvps] = useState<RSVP[]>(initialRsvps);

  useEffect(() => {
    const channel = supabase
      .channel(`rsvps:${eventId}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "rsvps", filter: `event_id=eq.${eventId}` }, (payload) => {
        setRsvps((prev) => [...prev, payload.new as RSVP]);
      })
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "rsvps", filter: `event_id=eq.${eventId}` }, (payload) => {
        setRsvps((prev) => prev.map((item) => (item.id === payload.new.id ? (payload.new as RSVP) : item)));
      })
      .on("postgres_changes", { event: "DELETE", schema: "public", table: "rsvps", filter: `event_id=eq.${eventId}` }, (payload) => {
        setRsvps((prev) => prev.filter((item) => item.id !== payload.old.id));
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [eventId]);

  const summary = useMemo(() => {
    return {
      yes: rsvps.filter((x) => x.status === "yes").length,
      maybe: rsvps.filter((x) => x.status === "maybe").length,
      no: rsvps.filter((x) => x.status === "no").length,
    };
  }, [rsvps]);

  return (
    <div className="mt-4 p-3 border rounded bg-white dark:bg-slate-800">
      <h2 className="font-semibold">Realtime RSVP</h2>
      <p>Yes: {summary.yes} • Maybe: {summary.maybe} • No: {summary.no}</p>
      <p>Recently joined: {rsvps.slice(-3).map((r) => r.user_id).join(", ")}</p>
    </div>
  );
}
