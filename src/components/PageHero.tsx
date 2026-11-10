import Image from "next/image";
import Link from "next/link";
import { ArrowButton } from "./motion";
import OpenStatus from "./OpenStatus";
import { contact } from "@/lib/site";

/* Dark hero used on every inner page: breadcrumb, title, intro and an optional photo. */
export default function PageHero({
  crumbs,
  title,
  intro,
  img,
  alt = "",
  cta = { label: "Book online", href: "/book" },
}: {
  crumbs: { label: string; href?: string }[];
  title: string;
  intro?: string[];
  img?: string | null;
  alt?: string;
  cta?: { label: string; href: string };
}) {
  return (
    <section id="top" className="relative overflow-hidden bg-ink pb-16 pt-36 text-white sm:pb-24 sm:pt-44">
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(ellipse_at_bottom_left,rgba(201,6,6,0.3),transparent_65%)]" />
      <div className={`container-x relative grid gap-12 ${img ? "lg:grid-cols-[1.15fr_1fr] lg:items-center" : ""}`}>
        <div>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-white/60">
            <Link href="/" className="hover:text-white">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-2">
                <span aria-hidden>/</span>
                {c.href ? (
                  <Link href={c.href} className="hover:text-white">{c.label}</Link>
                ) : (
                  <span className="text-white">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
          <h1 className="mt-6 max-w-3xl text-[clamp(38px,5.4vw,76px)] font-semibold leading-[1.03] tracking-[-0.03em]">{title}</h1>
          {intro?.map((p) => (
            <p key={p} className="mt-6 max-w-2xl text-[18px] leading-relaxed text-white/75">{p}</p>
          ))}
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ArrowButton href={cta.href}>{cta.label}</ArrowButton>
            <a href={contact.tel} className="inline-flex h-[52px] items-center rounded-[4px] border border-white/30 px-5 font-medium hover:bg-white hover:text-ink">
              Call {contact.phone}
            </a>
          </div>
          <OpenStatus className="mt-6 text-sm text-white/70" />
        </div>
        {img && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-ink-2 shadow-2xl">
            <Image src={img} alt={alt} fill priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}
