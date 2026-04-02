export type Role = "admin" | "member";

export interface Profile {
  id: string;
  name?: string;
  email?: string;
  avatar_url?: string;
  role: Role;
  created_at: string;
}

export interface EventItem {
  id: string;
  title: string;
  description?: string;
  location?: string;
  event_date: string;
  max_capacity?: number;
  image_url?: string;
  created_by?: string;
  created_at: string;
}

export type RSVPStatus = "yes" | "no" | "maybe";

export interface RSVP {
  id: string;
  user_id: string;
  event_id: string;
  status: RSVPStatus;
  created_at: string;
}

export interface GalleryItem {
  id: string;
  event_id: string;
  image_url: string;
  created_at: string;
}

export interface ContactForm {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
}
