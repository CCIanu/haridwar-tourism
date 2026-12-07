import "server-only";

export interface StoredBooking {
  id: string;
  reference: string;
  lookup_token_hash: string;
  booking_kind: "TOUR_PACKAGE" | "WATER_EXPERIENCE";
  package_slug: string | null;
  service_slug: string | null;
  package_snapshot: { title: string; destinations: string[]; inclusions: string[]; cancellationPolicy: string };
  departure_date: string;
  return_date: string | null;
  adults: number;
  children: number;
  rooms: number;
  service_quantity: number;
  customer_name: string;
  customer_email: string;
  email_verification_token_hash: string;
  email_verified_at: string | null;
  customer_phone: string;
  pickup_location: string;
  preferred_transport: string;
  accommodation_preference: string;
  special_requirements: string;
  add_ons: string[];
  estimated_amount: number | null;
  status: "PENDING" | "CONFIRMED" | "REJECTED" | "CANCELLED";
  payment_status: string;
  admin_notes: string;
  created_at: string;
  updated_at: string;
}

function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) throw new Error("Booking storage is not configured.");
  return { url: url.replace(/\/$/, ""), serviceKey };
}

export async function supabaseRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const { url, serviceKey } = getSupabaseConfig();
  const response = await fetch(`${url}/rest/v1/${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": "application/json",
      ...init.headers,
    },
  });
  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Booking database error (${response.status}): ${body.slice(0, 300)}`);
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export async function upsertPackage(packageItem: {
  slug: string;
  state: string;
  title: string;
  availability: string;
  content: unknown;
  itinerary: { day: number; title: string; description: string }[];
}) {
  const [existing] = await supabaseRequest<{ availability: string }[]>(`tour_packages?select=availability&slug=eq.${encodeURIComponent(packageItem.slug)}&limit=1`);
  await supabaseRequest("tour_packages?on_conflict=slug", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({ slug: packageItem.slug, state: packageItem.state, title: packageItem.title, availability: existing?.availability ?? packageItem.availability, content: packageItem.content }),
  });
  await supabaseRequest(`tour_package_itinerary?package_slug=eq.${encodeURIComponent(packageItem.slug)}`, { method: "DELETE" });
  await supabaseRequest("tour_package_itinerary", {
    method: "POST",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify(packageItem.itinerary.map((day) => ({ package_slug: packageItem.slug, day_number: day.day, title: day.title, description: day.description }))),
  });
}

export function isBookingStorageConfigured() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}