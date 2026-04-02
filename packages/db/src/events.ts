import { EventItem, RSVP, GalleryItem, Profile } from "@repo/types";
import { supabase } from "./supabaseClient";

export async function fetchEvents(): Promise<EventItem[]> {
  const { data, error } = await supabase.from("events").select("*").order("event_date", { ascending: true });
  if (error) throw error;
  return data as EventItem[];
}

export async function fetchEventById(id: string): Promise<EventItem | null> {
  const { data, error } = await supabase.from("events").select("*").eq("id", id).single();
  if (error) throw error;
  return data as EventItem;
}

export async function createEvent(payload: Omit<EventItem, "id" | "created_at">): Promise<EventItem> {
  const { data, error } = await supabase.from("events").insert(payload).single();
  if (error) throw error;
  return data as EventItem;
}

export async function updateEvent(id: string, payload: Partial<EventItem>): Promise<EventItem> {
  const { data, error } = await supabase.from("events").update(payload).eq("id", id).single();
  if (error) throw error;
  return data as EventItem;
}

export async function deleteEvent(id: string): Promise<void> {
  const { error } = await supabase.from("events").delete().eq("id", id);
  if (error) throw error;
}

export async function fetchRsvps(eventId?: string): Promise<RSVP[]> {
  let query = supabase.from("rsvps").select("*");
  if (eventId) query = query.eq("event_id", eventId);
  const { data, error } = await query;
  if (error) throw error;
  return data as RSVP[];
}

export async function upsertRsvp(userId: string, eventId: string, status: "yes" | "no" | "maybe"): Promise<RSVP> {
  const { data, error } = await supabase
    .from("rsvps")
    .upsert({ user_id: userId, event_id: eventId, status }, { onConflict: "user_id,event_id", returning: "representation" })
    .single();
  if (error) throw error;
  return data as RSVP;
}

export async function fetchGallery(eventId?: string): Promise<GalleryItem[]> {
  let query = supabase.from("gallery").select("*").order("created_at", { ascending: false });
  if (eventId) query = query.eq("event_id", eventId);
  const { data, error } = await query;
  if (error) throw error;
  return data as GalleryItem[];
}

export async function uploadEventImage(file: File, path: string): Promise<string> {
  const { data, error } = await supabase.storage.from("event-images").upload(path, file, { upsert: false });
  if (error) throw error;
  const { data: publicUrl } = supabase.storage.from("event-images").getPublicUrl(path);
  if (!publicUrl.publicUrl) throw new Error("Unable to get public URL");
  return publicUrl.publicUrl;
}

export async function submitContact(name: string, email: string, message: string): Promise<void> {
  const { error } = await supabase.from("contacts").insert({ name, email, message });
  if (error) throw error;
}

export async function fetchProfile(id: string): Promise<Profile | null> {
  const { data, error } = await supabase.from("profiles").select("*").eq("id", id).single();
  if (error) throw error;
  return data as Profile;
}
