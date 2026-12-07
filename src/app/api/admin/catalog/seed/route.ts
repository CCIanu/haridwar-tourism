import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { supabaseRequest, upsertPackage, isBookingStorageConfigured } from "@/lib/booking-store";
import { destinationCatalog, regionalTourPackages } from "@/lib/regional-data";

export async function POST() {
  if (!await getAdminSession()) return NextResponse.json({ message: "Administrator sign-in required." }, { status: 401 });
  if (!isBookingStorageConfigured()) return NextResponse.json({ message: "Booking storage is not configured." }, { status: 503 });
  try {
    await supabaseRequest("destinations?on_conflict=slug", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify(destinationCatalog.map(({ state, ...destination }) => ({ slug: destination.slug, state, name: destination.name, content: destination }))),
    });
    for (const item of regionalTourPackages) {
      await upsertPackage({ slug: item.slug, state: item.state, title: item.title, availability: item.availability, content: item, itinerary: item.itinerary });
    }
    return NextResponse.json({ seededDestinations: destinationCatalog.length, seededPackages: regionalTourPackages.length });
  } catch (error) {
    console.error("Catalog seed failed", error);
    return NextResponse.json({ message: "Catalog seed failed. Check the database migration and service role configuration." }, { status: 503 });
  }
}