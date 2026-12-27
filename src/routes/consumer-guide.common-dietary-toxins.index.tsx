import { createFileRoute, Link } from "@tanstack/react-router";
import { DIETARY_TOXINS } from "@/data/dietary-toxins";

export const Route = createFileRoute("/consumer-guide/common-dietary-toxins/")({
  head: () => ({
    meta: [
      { title: "Common Dietary Toxins — Moringa" },
      { name: "description", content: "Explore human exposure, health effects, and evidence for common dietary toxins." },
    ],
  }),
  component: CommonDietaryToxins,
});

function CommonDietaryToxins() {
  return (
    <div className="mx-auto min-h-[60vh] max-w-6xl px-6 py-24 lg:px-10 lg:py-32">
      <Link
        to="/consumer-guide"
        className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground [@media(hover:hover)]:hover:text-foreground"
      >
        ← Consumer Guide
      </Link>
      <h1 className="mt-10 text-5xl font-semibold leading-tight md:text-6xl">
        Common Dietary Toxins
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Compare real-world dietary exposure, health effects and the strength of the human evidence.
        Evidence tiers describe confidence in a cancer hazard, not the magnitude of individual risk.
      </p>
      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {DIETARY_TOXINS.map((toxin) => (
          <Link
            key={toxin.slug}
            to="/consumer-guide/common-dietary-toxins/$toxin"
            params={{ toxin: toxin.slug }}
            className="group flex min-h-64 flex-col rounded-sm border border-[color:var(--color-hairline)] p-6 transition-colors active:border-foreground [@media(hover:hover)]:hover:border-foreground"
          >
            <span className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              {toxin.tier}
            </span>
            <h2 className="mt-4 text-2xl font-medium leading-tight">{toxin.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{toxin.subtitle}</p>
            <span className="mt-auto pt-8 text-sm text-muted-foreground [@media(hover:hover)]:group-hover:text-foreground">
              Read profile →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
