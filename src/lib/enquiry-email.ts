import "server-only";

export function isEnquiryEmailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.ENQUIRY_TO_EMAIL);
}

export async function sendEnquiryEmail(subject: string, rows: [string, unknown][], replyTo?: string) {
  if (!isEnquiryEmailConfigured()) throw new Error("Set RESEND_API_KEY and ENQUIRY_TO_EMAIL to receive enquiries.");
  const text = rows
    .filter(([, value]) => value !== null && value !== undefined && value !== "")
    .map(([label, value]) => `${label}: ${Array.isArray(value) ? value.join(", ") || "None" : String(value)}`)
    .join("\n");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.RESEND_FROM_EMAIL || "Website Enquiries <onboarding@resend.dev>",
      to: [process.env.ENQUIRY_TO_EMAIL],
      subject: subject.replace(/[\r\n]+/g, " ").slice(0, 200),
      text,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });
  if (!response.ok) throw new Error(`Email provider returned ${response.status}: ${(await response.text()).slice(0, 300)}`);
}
