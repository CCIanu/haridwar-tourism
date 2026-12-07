import { Quote } from "lucide-react";
import type { Testimonial } from "@/lib/data";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
      <Quote className="h-8 w-8 text-[#d97706]" />
      <p className="mt-4 text-base leading-7 text-slate-700">“{testimonial.quote}”</p>
      <div className="mt-6 border-t border-slate-200 pt-4">
        <div className="font-semibold text-slate-900">{testimonial.name}</div>
        <div className="text-sm text-slate-500">{testimonial.trip}</div>
        <div className="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-[#b91c1c]">{testimonial.label}</div>
      </div>
    </div>
  );
}
