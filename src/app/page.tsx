import Link from "next/link";
import { CalendarDays, Compass, MapPinned, ShieldCheck, Star, Users } from "lucide-react";
import { Hero } from "@/components/Hero";
import { PackageSection } from "@/components/PackageSection";
import { QuickActions } from "@/components/QuickActions";
import { TrustStats } from "@/components/TrustStats";
import { WaterPackageExplorer } from "@/components/WaterPackageExplorer";
import { StateDestinationExplorer } from "@/components/StateDestinationExplorer";
import { FAQ } from "@/components/FAQ";
import { GuideCard } from "@/components/GuideCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { VehicleCard } from "@/components/VehicleCard";
import { ContactCTA } from "@/components/ContactCTA";
import { blogPosts, faqs, guides, testimonials, vehicles } from "@/lib/data";
import { getPublicWaterPackages } from "@/lib/water-experiences";
import { destinationCatalog, regionalTourPackages } from "@/lib/regional-data";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Varanasi Tour Packages, Cabs, Boat Rides & Guides",
  description: "Book trusted Varanasi spiritual tours, private cabs, local guides and Ganga Aarti experiences with a local travel team.",
  path: "/",
});

export default function Home() {
  const publicWaterPackages = getPublicWaterPackages();

  return (
    <>
      <Hero />
      <QuickActions />
      {/* <TrustStats /> */}
      <PackageSection title="Popular Tour Packages" count={6} />

       {/* <QuickActions /> */}
      <TrustStats />

<StateDestinationExplorer destinations={destinationCatalog} packages={regionalTourPackages} />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Uttrakhand Experiences</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Explore the city your way</h2>
          </div>
        </div>



        <div className="grid gap-6 md:grid-cols-3">
          {[
            { title: "Spiritual Heritage", description: "Temple routes, ghat walks and local rituals curated for first-time visitors.", icon: Compass },
            { title: "Family Travel", description: "Comfortable pacing, guided transfers and practical support for group journeys.", icon: Users },
            { title: "Easy Planning", description: "Simple booking support for tours, cabs, guides and custom itineraries.", icon: CalendarDays },
          ].map(({ title, description, icon: Icon }) => (
            <div key={title} className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#fff1f2] text-[#b91c1c]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#fff7ed] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Cab Rental</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Private cabs for every trip</h2>
            </div>
            <Link href="/cab-rental" className="hidden text-sm font-semibold text-[#b91c1c] sm:inline-flex">View all cabs</Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {vehicles.slice(0, 4).map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Tempo Traveller</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Group travel made comfortable</h2>
          </div>
          <Link href="/tempo-traveller" className="hidden text-sm font-semibold text-[#b91c1c] sm:inline-flex">Check availability</Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
          {[
            { name: "9 Seater", rate: "₹1,999", detail: "Airport transfer" },
            { name: "12 Seater", rate: "₹2,399", detail: "Local package" },
            { name: "17 Seater", rate: "₹3,199", detail: "Outstation" },
            { name: "20 Seater", rate: "₹3,699", detail: "Group ride" },
            { name: "26 Seater", rate: "₹4,499", detail: "Large family" },
          ].map((item) => (
            <div key={item.name} className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-lg font-semibold text-slate-900">{item.name}</div>
              <div className="mt-3 text-2xl font-bold text-[#b91c1c]">{item.rate}</div>
              <div className="mt-2 text-sm text-slate-600">{item.detail}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Boat rides and water adventures</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Float through the ghats</h2>
            </div>
            <Link href="/boat-rides" className="inline-flex text-sm font-semibold text-[#b91c1c]">Explore boat rides</Link>
          </div>

          <WaterPackageExplorer packages={publicWaterPackages} preview />
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Tour Guides</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Local experts who know the city</h2>
            </div>
            <Link href="/tour-guides" className="hidden text-sm font-semibold text-[#b91c1c] sm:inline-flex">Meet the guides</Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {guides.slice(0, 4).map((guide) => (
              <GuideCard key={guide.id} guide={guide} />
            ))}
          </div>
        </div>
      </section>

      {/* <StateDestinationExplorer destinations={destinationCatalog} packages={regionalTourPackages} /> */}

      <section className="bg-[#fffdf8] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Why Choose Us</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Trusted local support for smooth travel</h2>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              { title: "Clear planning", text: "Simple trip suggestions that match your route and travel goals.", icon: MapPinned },
              { title: "Local expertise", text: "Guides and drivers who know the city’s routes, ghats and customs.", icon: ShieldCheck },
              { title: "Flexible packages", text: "Custom itineraries for families, spiritual travellers and groups.", icon: Star },
              { title: "Support at every step", text: "Quick responses before and during your journey.", icon: Users },
            ].map(({ title, text, icon: Icon }) => (
              <div key={title} className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#fff7ed] text-[#b91c1c]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">How booking works</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Simple steps from enquiry to travel</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {[
            { step: "1", title: "Share your plan", text: "Tell us your dates, destination and preferred route." },
            { step: "2", title: "Get the options", text: "We suggest the best packages, cabs and guides for your trip." },
            { step: "3", title: "Confirm details", text: "We align the itinerary, pickup points and pricing before you book." },
            { step: "4", title: "Travel with ease", text: "Enjoy a smooth visit with local support on the ground." },
          ].map((item) => (
            <div key={item.step} className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Step {item.step}</div>
              <h3 className="mt-4 text-xl font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Testimonials</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Travel with confidence</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Frequently Asked Questions</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Helpful answers before you travel</h2>
        </div>

        <FAQ items={faqs.slice(0, 4)} />
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Travel Guide</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Helpful articles for first-time visitors</h2>
            </div>
            <Link href="/travel-guide" className="hidden text-sm font-semibold text-[#b91c1c] sm:inline-flex">See all articles</Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {blogPosts.slice(0, 4).map((post) => (
              <Link key={post.id} href={`/travel-guide/${post.slug}`} className="block rounded-[1.5rem] border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-4 rounded-2xl bg-slate-100 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#b91c1c]">{post.category}</div>
                <div className="text-lg font-semibold text-slate-900">{post.title}</div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{post.excerpt}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                  <span>{post.readTime}</span>
                  <span>{post.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}

