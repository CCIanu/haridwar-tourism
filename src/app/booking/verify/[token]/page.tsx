import { notFound } from "next/navigation";
import { VerifyBookingEmail } from "@/components/VerifyBookingEmail";

export default async function VerifyBookingEmailPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  if (!/^[A-Za-z0-9_-]{40,50}$/.test(token)) notFound();
  return <section className="mx-auto max-w-xl px-4 py-16"><p className="text-sm font-semibold uppercase text-[#b91c1c]">Email verification</p><h1 className="mt-2 text-3xl font-bold text-slate-900">Verify your booking email</h1><p className="mt-4 leading-7 text-slate-600">Confirm that you can access this email address. The booking request will remain pending until the travel team reviews it.</p><VerifyBookingEmail token={token} /></section>;
}