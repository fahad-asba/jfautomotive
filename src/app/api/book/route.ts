import { NextResponse } from "next/server";

/* Booking requests are emailed to the workshop via Resend (https://resend.com).
   Required env vars:
     RESEND_API_KEY   – API key from Resend
     BOOKING_TO       – inbox that receives bookings (e.g. janzperformance@hotmail.com)
     BOOKING_FROM     – verified sender, e.g. "Janz Performance <bookings@janzperformance.co.uk>"
   If they're missing, the route returns 503 and the form falls back to opening the
   customer's email app, so no booking is lost before the keys are set. */

type Body = {
  services?: string[];
  reg?: string;
  make?: string;
  mileage?: string;
  date?: string;
  time?: string;
  waiting?: boolean;
  name?: string;
  phone?: string;
  email?: string;
  notes?: string;
  company?: string; // honeypot: real users never fill this
};

const clean = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(req: Request) {
  let b: Body;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Bots fill every field; pretend success so they don't retry
  if (clean(b.company)) return NextResponse.json({ ok: true });

  const services = Array.isArray(b.services) ? b.services.map((s) => clean(s, 60)).filter(Boolean).slice(0, 12) : [];
  const reg = clean(b.reg, 10).toUpperCase();
  const name = clean(b.name, 100);
  const phone = clean(b.phone, 30);
  const email = clean(b.email, 200);
  const date = clean(b.date, 10);
  const time = clean(b.time, 5);

  if (
    !services.length ||
    reg.length < 2 ||
    name.length < 2 ||
    !/^[+\d\s()-]{10,}$/.test(phone) ||
    !/^\S+@\S+\.\S+$/.test(email) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !/^\d{2}:\d{2}$/.test(time)
  ) {
    return NextResponse.json({ error: "Please check your details and try again." }, { status: 422 });
  }

  const { RESEND_API_KEY, BOOKING_TO, BOOKING_FROM } = process.env;
  if (!RESEND_API_KEY || !BOOKING_TO || !BOOKING_FROM) {
    return NextResponse.json({ error: "Online booking is not configured" }, { status: 503 });
  }

  const nice = new Date(date + "T12:00:00").toLocaleDateString("en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
  const rows: [string, string][] = [
    ["Services", services.join(", ")],
    ["Registration", reg],
    ["Make / model", clean(b.make, 100) || "–"],
    ["Mileage", clean(b.mileage, 12) || "–"],
    ["Drop-off", `${nice} at ${time}${b.waiting ? " (customer will wait)" : ""}`],
    ["Name", name],
    ["Phone", phone],
    ["Email", email],
    ["Notes", clean(b.notes, 2000) || "None"],
  ];

  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<h2 style="font-family:sans-serif">New booking request</h2><table style="font-family:sans-serif;border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#666;vertical-align:top">${k}</td><td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join("")}</table>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: BOOKING_FROM,
      to: BOOKING_TO.split(",").map((s) => s.trim()),
      reply_to: email,
      subject: `Booking request: ${reg} – ${services.join(", ")} – ${nice} ${time}`,
      text,
      html,
    }),
  });

  if (!res.ok) {
    console.error("Booking email failed", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "Could not send booking" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
