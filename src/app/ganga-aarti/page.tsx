import { createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = createPageMetadata({
  title: "Ganga Aarti in Varanasi",
  description: "Learn about the Ganga Aarti ritual, the best ghats, viewing options, safety tips and booking help for Varanasi evenings.",
  path: "/ganga-aarti",
});

export default function GangaAartiPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Ganga Aarti" }]} />
      <section className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Ganga Aarti</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">What is Ganga Aarti?</h1>
        </div>

        <div className="space-y-8 text-slate-700">
          <p>Ganga Aarti is an evening ritual performed on the ghats where lamps, chants and prayers honour the river as a sacred part of daily life in Varanasi. The experience is not only visual but deeply spiritual and communal.</p>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">Best ghats</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
                <li>Dashashwamedh Ghat</li>
                <li>Assi Ghat</li>
                <li>Manikarnika Ghat</li>
              </ul>
            </div>
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">Viewing options</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
                <li>From the riverbank</li>
                <li>From a boat</li>
                <li>With a local guide</li>
              </ul>
            </div>
          </div>
          <div className="rounded-[1.5rem] bg-[#fff7ed] p-6 text-slate-700">
            <h2 className="text-xl font-semibold text-slate-900">Timing information</h2>
            <p className="mt-3">Aarti timings are usually linked to local temple schedules and daylight conditions. We recommend checking the current schedule before travel and confirming your preferred viewing point.</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-900">What to expect</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
              <li>Large devotional gatherings and chanting</li>
              <li>Priests carrying lamps and offerings</li>
              <li>Riverfront atmosphere with vivid colours and sound</li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Booking options</h2>
            <p className="mt-3 text-sm">We can help arrange a boat-based aarti view, a private guide, or a guided route through the most suitable ghat area based on your travel dates and group size.</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Safety and practical tips</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
              <li>Reach early to avoid the heaviest crowd</li>
              <li>Keep valuables secure in busy areas</li>
              <li>Follow local guidance on crowd movement and boat access</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
