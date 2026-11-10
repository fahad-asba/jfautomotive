import type { Block } from "@/lib/pages";

type Group = { kind: "list"; items: string[] } | { kind: "block"; b: Block };

/* Renders page content: headings, paragraphs, and consecutive list items as one checklist. */
export default function ContentBlocks({ blocks }: { blocks: Block[] }) {
  const groups: Group[] = [];
  for (const b of blocks) {
    const last = groups[groups.length - 1];
    if (b.t === "li") {
      if (last?.kind === "list") last.items.push(b.v);
      else groups.push({ kind: "list", items: [b.v] });
    } else groups.push({ kind: "block", b });
  }
  return (
    <div className="text-[17px] leading-[1.75] text-ink-3">
      {groups.map((g, i) => {
        if (g.kind === "list")
          return (
            <ul key={i} className="my-6 grid gap-3 sm:grid-cols-2">
              {g.items.map((it) => (
                <li key={it} className="flex gap-3 rounded-[4px] border border-line bg-white p-4 text-[15px] leading-snug text-ink">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-red text-white">
                    <svg viewBox="0 0 24 24" className="size-3" fill="none" aria-hidden>
                      <path d="m5 12 5 5 9-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {it}
                </li>
              ))}
            </ul>
          );
        const { t, v } = g.b;
        if (t === "h2" || t === "h3")
          return (
            <h2 key={i} className={`text-[clamp(24px,2.6vw,32px)] font-semibold leading-tight tracking-[-0.01em] text-ink ${i ? "mt-14 border-t border-line pt-10" : ""}`}>
              {v}
            </h2>
          );
        if (t === "h4")
          return (
            <h3 key={i} className="mt-8 flex items-center gap-3 text-[19px] font-semibold text-ink">
              <span className="h-px w-6 bg-red" />
              {v}
            </h3>
          );
        return (
          <p key={i} className="mt-4">
            {v}
          </p>
        );
      })}
    </div>
  );
}
