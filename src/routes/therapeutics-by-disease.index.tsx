import { createFileRoute, Link } from "@tanstack/react-router";
import { CONDITIONS } from "@/data/therapeutic-conditions";
import { P4Orbs } from "@/components/site/P4Orbs";

export const Route = createFileRoute("/therapeutics-by-disease/")({
  head: () => ({
    meta: [
      { title: "Therapeutics by Disease — Personalized Nutrition" },
      {
        name: "description",
        content: "Predictive, Preventative, Personalized, Participatory Medicine.",
      },
      { property: "og:title", content: "Therapeutics by Disease — Personalized Nutrition" },
      {
        property: "og:description",
        content: "Predictive, Preventative, Personalized, Participatory Medicine.",
      },
    ],
  }),
  component: TherapeuticsByDisease,
});

function TherapeuticsByDisease() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-24 lg:px-10 lg:py-32">
      <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
        Therapeutics by Disease
      </p>
      <h1 className="mt-10">
        <P4Orbs size="lg" />
        <span className="mt-8 block text-5xl font-semibold leading-tight md:text-6xl">
          Medicine.
        </span>
      </h1>
      <ul className="mt-16 grid gap-x-10 sm:grid-cols-2">
        {CONDITIONS.map((c) => (
          <li key={c.slug} className="border-t border-[color:var(--color-hairline)]">
            <Link
              to="/therapeutics-by-disease/$slug"
              params={{ slug: c.slug }}
              className="flex items-baseline justify-between gap-6 py-6 text-xl font-medium transition-colors active:bg-white/[0.03] [@media(hover:hover)]:hover:bg-white/[0.02]"
            >
              {c.name}
              <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                Open →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
