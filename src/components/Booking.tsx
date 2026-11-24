"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Arrow } from "./motion";
import { bookingServices, contact, hours } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;
const steps = ["Service", "Vehicle", "Date & time", "Your details", "Confirm"];

type Form = {
  services: string[];
  reg: string;
  make: string;
  mileage: string;
  date: string; // yyyy-mm-dd
  time: string; // HH:00
  waiting: boolean;
  name: string;
  phone: string;
  email: string;
  notes: string;
};

const empty: Form = { services: [], reg: "", make: "", mileage: "", date: "", time: "", waiting: false, name: "", phone: "", email: "", notes: "" };

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const nice = (s: string) =>
  new Date(s + "T12:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

/* Next 21 open days, starting tomorrow (same-day jobs are by phone). */
function openDays() {
  const out: Date[] = [];
  const d = new Date();
  for (let i = 1; out.length < 21 && i < 60; i++) {
    const day = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
    if (hours[day.getDay()]) out.push(day);
  }
  return out;
}

/* Drop-off slots: every hour from opening until two hours before close. */
function slots(date: string) {
  if (!date) return [];
  const h = hours[new Date(date + "T12:00:00").getDay()];
  if (!h) return [];
  const out: string[] = [];
  for (let t = h[0]; t <= h[1] - 2; t++) out.push(`${String(t).padStart(2, "0")}:00`);
  return out;
}

const field =
  "h-12 w-full rounded-[4px] border border-line-2 bg-white px-4 text-[16px] outline-none transition focus:border-red focus:ring-2 focus:ring-red/15";
const label = "mb-1.5 block text-sm font-medium";

export default function Booking() {
  const [step, setStep] = useState(0);
  const [f, setF] = useState<Form>(empty);
  // "api" = emailed straight to the workshop, "mail" = fell back to the customer's email app
  const [sent, setSent] = useState<false | "api" | "mail">(false);
  const [sending, setSending] = useState(false);
  const [hp, setHp] = useState(""); // honeypot
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((p) => ({ ...p, [k]: v }));

  // Days are computed after mount so server and browser HTML match
  const [days, setDays] = useState<Date[]>([]);
  useEffect(() => setDays(openDays()), []);

  // Pre-fill from links like /book?service=MOT&notes=...
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const s = q.get("service");
    const n = q.get("notes");
    const r = q.get("reg");
    setF((p) => ({
      ...p,
      reg: r ? r.toUpperCase().slice(0, 8) : p.reg,
      services: s ? [bookingServices.find((b) => b.toLowerCase() === s.toLowerCase()) ?? matchService(s)] : p.services,
      notes: n ?? p.notes,
    }));
  }, []);

  const times = useMemo(() => slots(f.date), [f.date]);

  const valid = [
    f.services.length > 0,
    f.reg.trim().length >= 2,
    !!f.date && !!f.time,
    f.name.trim().length > 1 && /^[+\d\s()-]{10,}$/.test(f.phone) && /^\S+@\S+\.\S+$/.test(f.email),
    true,
  ][step];

  const summary = [
    ["Services", f.services.join(", ")],
    ["Vehicle", [f.reg, f.make, f.mileage && `${f.mileage} miles`].filter(Boolean).join(" · ")],
    ["Drop-off", f.date ? `${nice(f.date)} at ${f.time}${f.waiting ? " (waiting)" : ""}` : ""],
    ["Name", f.name],
    ["Phone", f.phone],
    ["Email", f.email],
    ["Notes", f.notes || "None"],
  ];

  /* Posts to /api/book, which emails the workshop. If that isn't configured or
     fails, fall back to a pre-filled email so the request is never lost. */
  const mailFallback = () => {
    const body = summary.map(([k, v]) => `${k}: ${v}`).join("\n");
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      `Booking request: ${f.reg} – ${f.services.join(", ")}`,
    )}&body=${encodeURIComponent(body)}`;
    setSent("mail");
  };
  const submit = async () => {
    if (sending) return;
    setSending(true);
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, company: hp }),
      });
      if (res.ok) setSent("api");
      else mailFallback();
    } catch {
      mailFallback();
    } finally {
      setSending(false);
    }
  };

  if (sent)
    return (
      <div className="rounded-[8px] border border-line bg-white p-8 text-center sm:p-12">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-red text-white">
          <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="m5 12 5 5 9-10" /></svg>
        </span>
        {sent === "api" ? (
          <>
            <h2 className="mt-6 text-3xl font-semibold tracking-[-0.02em]">Booking request sent</h2>
            <p className="mx-auto mt-3 max-w-md text-muted">
              Thanks {f.name.split(" ")[0]}. We&apos;ve received your request for {nice(f.date)} at {f.time} and will confirm your slot by phone or email. Need us sooner? Call{" "}
              <a href={contact.tel} className="font-medium text-red">{contact.phone}</a>.
            </p>
          </>
        ) : (
          <>
            <h2 className="mt-6 text-3xl font-semibold tracking-[-0.02em]">Nearly done: send the email</h2>
            <p className="mx-auto mt-3 max-w-md text-muted">
              Your email app has opened with your booking request filled in. Press send and we&apos;ll confirm your slot by phone or email. Nothing opened? Call us on{" "}
              <a href={contact.tel} className="font-medium text-red">{contact.phone}</a>.
            </p>
          </>
        )}
        <button onClick={() => { setSent(false); setStep(0); setF(empty); }} className="mt-8 text-sm underline underline-offset-4">
          Make another booking
        </button>
      </div>
    );

  return (
    <div className="overflow-hidden rounded-[8px] border border-line bg-white">
      {/* Progress */}
      <ol className="grid grid-cols-5 border-b border-line">
        {steps.map((s, i) => (
          <li key={s}>
            <button
              type="button"
              disabled={i > step}
              onClick={() => setStep(i)}
              className={`relative flex w-full flex-col items-center gap-1 px-1 py-4 text-center text-[11px] font-medium sm:flex-row sm:justify-center sm:gap-2 sm:text-sm ${
                i === step ? "text-ink" : i < step ? "text-red" : "text-muted"
              }`}
            >
              <span className={`grid size-6 place-items-center rounded-full text-[11px] ${i <= step ? "bg-red text-white" : "bg-line text-muted"}`}>
                {i < step ? "✓" : i + 1}
              </span>
              <span className="hidden sm:inline">{s}</span>
              {i === step && <motion.span layoutId="book-bar" className="absolute inset-x-0 bottom-0 h-[2px] bg-red" />}
            </button>
          </li>
        ))}
      </ol>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!valid) return;
          if (step < steps.length - 1) setStep(step + 1);
          else submit();
        }}
        className="p-6 sm:p-10"
      >
        {/* Honeypot: hidden from people, filled in by spam bots */}
        <input
          type="text"
          name="company"
          value={hp}
          onChange={(e) => setHp(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          className="absolute -left-[9999px] h-0 w-0 opacity-0"
        />
        <p className="text-sm text-muted">Step {step + 1} of {steps.length}</p>
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease }}
            className="mt-2 min-h-[320px]"
          >
            {step === 0 && (
              <>
                <h2 className="text-2xl font-semibold tracking-[-0.01em]">What do you need?</h2>
                <p className="mt-1 text-muted">Choose one or more.</p>
                <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {bookingServices.map((s) => {
                    const on = f.services.includes(s);
                    return (
                      <button
                        type="button"
                        key={s}
                        aria-pressed={on}
                        onClick={() => set("services", on ? f.services.filter((x) => x !== s) : [...f.services, s])}
                        className={`rounded-[4px] border px-4 py-3.5 text-left text-[15px] font-medium transition ${
                          on ? "border-red bg-red text-white" : "border-line-2 hover:border-ink"
                        }`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <h2 className="text-2xl font-semibold tracking-[-0.01em]">Your vehicle</h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <label className="sm:col-span-2">
                    <span className={label}>Registration *</span>
                    <span className="flex h-14 max-w-sm overflow-hidden rounded-[4px] border-2 border-ink bg-[#F7D117]">
                      <span className="flex items-center bg-[#1d4ed8] px-3 text-xs font-bold text-white">UK</span>
                      <input
                        value={f.reg}
                        onChange={(e) => set("reg", e.target.value.toUpperCase())}
                        maxLength={8}
                        required
                        autoComplete="off"
                        placeholder="AB12 CDE"
                        className="w-full bg-transparent px-4 text-2xl font-bold tracking-[0.15em] outline-none placeholder:text-ink/30"
                      />
                    </span>
                  </label>
                  <label>
                    <span className={label}>Make &amp; model</span>
                    <input value={f.make} onChange={(e) => set("make", e.target.value)} placeholder="e.g. BMW M2 / Ford Transit Custom" className={field} />
                  </label>
                  <label>
                    <span className={label}>Approx. mileage</span>
                    <input value={f.mileage} onChange={(e) => set("mileage", e.target.value.replace(/[^\d,]/g, ""))} inputMode="numeric" placeholder="e.g. 45,000" className={field} />
                  </label>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h2 className="text-2xl font-semibold tracking-[-0.01em]">Choose a drop-off day</h2>
                <p className="mt-1 text-muted">Need it today? Call {contact.phone}.</p>
                <div className="-mx-1 mt-6 flex gap-2 overflow-x-auto px-1 pb-2" data-lenis-prevent>
                  {days.map((d) => {
                    const v = iso(d);
                    const on = f.date === v;
                    return (
                      <button
                        type="button"
                        key={v}
                        onClick={() => setF((p) => ({ ...p, date: v, time: "" }))}
                        className={`flex w-[72px] shrink-0 flex-col items-center rounded-[4px] border py-3 transition ${
                          on ? "border-red bg-red text-white" : "border-line-2 hover:border-ink"
                        }`}
                      >
                        <span className="text-[11px] uppercase tracking-wider opacity-70">{d.toLocaleDateString("en-GB", { weekday: "short" })}</span>
                        <span className="text-2xl font-semibold">{d.getDate()}</span>
                        <span className="text-[11px] opacity-70">{d.toLocaleDateString("en-GB", { month: "short" })}</span>
                      </button>
                    );
                  })}
                </div>
                {f.date && (
                  <>
                    <p className="mt-6 font-medium">Drop-off time on {nice(f.date)}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {times.map((t) => (
                        <button
                          type="button"
                          key={t}
                          onClick={() => set("time", t)}
                          className={`rounded-[4px] border px-4 py-2.5 text-[15px] tabular-nums transition ${
                            f.time === t ? "border-red bg-red text-white" : "border-line-2 hover:border-ink"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                    <label className="mt-6 flex items-center gap-3 text-[15px]">
                      <input type="checkbox" checked={f.waiting} onChange={(e) => set("waiting", e.target.checked)} className="size-5 accent-red" />
                      I&apos;d like to wait while the work is done
                    </label>
                  </>
                )}
              </>
            )}

            {step === 3 && (
              <>
                <h2 className="text-2xl font-semibold tracking-[-0.01em]">Your details</h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <label>
                    <span className={label}>Full name *</span>
                    <input value={f.name} onChange={(e) => set("name", e.target.value)} required autoComplete="name" className={field} />
                  </label>
                  <label>
                    <span className={label}>Phone *</span>
                    <input value={f.phone} onChange={(e) => set("phone", e.target.value)} required type="tel" autoComplete="tel" className={field} />
                  </label>
                  <label className="sm:col-span-2">
                    <span className={label}>Email *</span>
                    <input value={f.email} onChange={(e) => set("email", e.target.value)} required type="email" autoComplete="email" className={field} />
                  </label>
                  <label className="sm:col-span-2">
                    <span className={label}>Anything we should know?</span>
                    <textarea
                      value={f.notes}
                      onChange={(e) => set("notes", e.target.value)}
                      rows={4}
                      placeholder="Warning lights, noises, fleet details…"
                      className={`${field} h-auto py-3`}
                    />
                  </label>
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <h2 className="text-2xl font-semibold tracking-[-0.01em]">Check and send</h2>
                <dl className="mt-6 divide-y divide-line rounded-[4px] border border-line">
                  {summary.map(([k, v], i) => (
                    <div key={k} className="grid grid-cols-[110px_1fr] gap-4 px-4 py-3 text-[15px] sm:grid-cols-[160px_1fr_auto]">
                      <dt className="text-muted">{k}</dt>
                      <dd className="font-medium">{v}</dd>
                      <button type="button" onClick={() => setStep([0, 1, 2, 3, 3, 3, 3][i])} className="hidden text-sm text-red sm:block">
                        Edit
                      </button>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-sm text-muted">
                  This is a booking request. We&apos;ll confirm your slot, and quote any extra work before we start.
                </p>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-6">
          <button
            type="button"
            onClick={() => setStep(Math.max(0, step - 1))}
            className={`text-[15px] font-medium ${step === 0 ? "invisible" : "text-muted hover:text-ink"}`}
          >
            ← Back
          </button>
          <button
            disabled={!valid || sending}
            className="group flex items-center gap-3 rounded-[4px] bg-red py-1.5 pl-5 pr-1.5 font-medium text-white transition disabled:cursor-not-allowed disabled:bg-line-2"
          >
            {step === steps.length - 1 ? (sending ? "Sending…" : "Send booking request") : "Continue"}
            <span className="grid size-10 place-items-center rounded-[3px] bg-white text-red transition-transform group-hover:translate-x-0.5">
              <Arrow className="size-5" />
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}

/* Map service-square titles (e.g. "Wheel alignment", "MOT testing") onto booking options. */
function matchService(s: string) {
  const l = s.toLowerCase();
  const hit = bookingServices.find((b) => l.includes(b.toLowerCase().split(" ")[0]) || b.toLowerCase().includes(l.split(" ")[0]));
  if (hit) return hit;
  if (l.includes("fleet")) return "Fleet vehicle";
  if (l.includes("servic")) return "Full service";
  if (l.includes("perform") || l.includes("track")) return "Performance / track prep";
  if (l.includes("fabric") || l.includes("weld")) return "Fabrication / welding";
  if (l.includes("repair")) return "Mechanical repairs";
  if (l.includes("air con")) return "Air conditioning";
  return "Other";
}
