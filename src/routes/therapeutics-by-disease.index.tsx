import { createFileRoute, Link } from "@tanstack/react-router";
import { CONDITIONS } from "@/data/therapeutic-conditions";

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
      <h1 className="text-5xl font-semibold leading-tight md:text-6xl">
        Therapeutics by Disease
      </h1>
      <ul className="mt-16 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {CONDITIONS.map((c) => (
          <li key={c.slug}>
            <Link
              to="/therapeutics-by-disease/$slug"
              params={{ slug: c.slug }}
              className="group flex h-full min-h-40 flex-col justify-between rounded-sm border border-[color:var(--color-hairline)] p-6 transition-colors [@media(hover:hover)]:hover:border-foreground active:border-foreground"
            >
              <div className="text-2xl font-medium">{c.name}</div>
              <div className="mt-8 text-[11px] uppercase tracking-[0.2em] text-muted-foreground [@media(hover:hover)]:group-hover:text-foreground group-active:text-foreground">
                Open →
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
