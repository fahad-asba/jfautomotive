import { ArrowButton, Eyebrow, Reveal, WordReveal } from "./motion";
import { areas, contact } from "@/lib/site";

/* Google reviews on the home page.
   With GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID set (see .env.example), the rating, review
   count and latest reviews are pulled from the Google Places API and refreshed once a day.
   Without them, the band links to the reviews on Google instead. Review text is never typed in by hand. */

type GoogleReview = {
  rating: number;
  text?: { text: string };
  originalText?: { text: string };
  relativePublishTimeDescription?: string;
  authorAttribution?: { displayName?: string; uri?: string };
};
type Place = { rating?: number; userRatingCount?: number; reviews?: GoogleReview[]; googleMapsUri?: string };

async function getPlace(): Promise<Place | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const id = process.env.GOOGLE_PLACE_ID;
  if (!key || !id) return null;
  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(id)}?languageCode=en-GB`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "rating,userRatingCount,reviews,googleMapsUri" },
      next: { revalidate: 86400 },
    });
    if (!res.ok) return null;
    return (await res.json()) as Place;
  } catch {
    return null;
  }
}

const Stars = ({ n, className = "" }: { n: number; className?: string }) => (
  <span className={className} aria-label={`${n} out of 5 stars`}>
    <span className="text-red">{"★".repeat(Math.round(n))}</span>
    <span className="text-white/20">{"★".repeat(5 - Math.round(n))}</span>
  </span>
);

export default async function Reviews() {
  const place = await getPlace();
  const placeId = process.env.GOOGLE_PLACE_ID;
  const writeReview = placeId ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}` : contact.reviews;
  const reviews = (place?.reviews ?? []).filter((r) => r.text?.text || r.originalText?.text).slice(0, 3);

  return (
    <section id="reviews" className="bg-ink py-24 text-white sm:py-32">
      <div className="container-x grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <Eyebrow tone="light">Google reviews</Eyebrow>
          <WordReveal
            text="Trusted by drivers across Smallfield, Horley and Crawley"
            className="mt-6 max-w-3xl text-[clamp(36px,5vw,64px)] font-semibold leading-[1.08] tracking-[-0.02em]"
          />
          <Reveal>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/65">
              Daily drivers, local business fleets and track cars. Read what our customers say on Google, or leave a review after
              your visit.
            </p>
          </Reveal>
        </div>
        <Reveal className="rounded-[6px] bg-ink-2 p-7">
          {place?.rating ? (
            <>
              <p className="flex items-baseline gap-3">
                <span className="text-5xl font-semibold tabular-nums">{place.rating.toFixed(1)}</span>
                <Stars n={place.rating} className="text-2xl" />
              </p>
              <p className="mt-2 text-sm text-white/55">
                From {place.userRatingCount} Google reviews · customers from {areas.slice(0, 3).join(", ")}
              </p>
            </>
          ) : (
            <>
              <p className="text-3xl text-red">★★★★★</p>
              <p className="mt-3 text-lg font-medium">Google reviews</p>
              <p className="mt-1 text-sm text-white/55">Customers from {areas.join(", ")}</p>
            </>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            <ArrowButton href={place?.googleMapsUri ?? contact.reviews} variant="white">
              Read our reviews
            </ArrowButton>
            <a
              href={writeReview}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-[4px] border border-white/25 px-4 text-sm font-medium hover:border-white"
            >
              Leave a review
            </a>
          </div>
        </Reveal>
      </div>

      {reviews.length > 0 && (
        <div className="container-x mt-14 grid gap-5 md:grid-cols-3">
          {reviews.map((r, i) => {
            const text = r.text?.text ?? r.originalText?.text ?? "";
            const name = r.authorAttribution?.displayName ?? "Google user";
            return (
              <Reveal key={i} delay={i * 0.08} className="flex flex-col rounded-[6px] border border-white/10 bg-ink-2 p-6">
                <Stars n={r.rating} className="text-lg" />
                <blockquote className="mt-4 line-clamp-6 text-[15px] leading-relaxed text-white/80">“{text}”</blockquote>
                <p className="mt-auto pt-5 text-sm">
                  {r.authorAttribution?.uri ? (
                    <a href={r.authorAttribution.uri} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-red">
                      {name}
                    </a>
                  ) : (
                    <span className="font-medium">{name}</span>
                  )}
                  {r.relativePublishTimeDescription && <span className="text-white/45"> · {r.relativePublishTimeDescription}</span>}
                </p>
              </Reveal>
            );
          })}
          <p className="text-xs text-white/40 md:col-span-3">Reviews from Google</p>
        </div>
      )}
    </section>
  );
}
