import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { conditionBySlug, THERAPY_TYPES } from "@/data/therapeutic-conditions";

export const Route = createFileRoute("/therapeutics-by-disease/$slug/")({
  loader: ({ params }) => {
    const c = conditionBySlug(params.slug);
    if (!c) throw notFound();
    return c;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [{ title: `${loaderData.name} — Therapeutics by Disease` }]
      : [{ title: "Condition not found" }, { name: "robots", content: "noindex" }],
  }),
  component: ConditionPage,
});

function ConditionPage() {
  const c = Route.useLoaderData();
  return (
    <article className="mx-auto min-h-[60vh] max-w-3xl px-6 py-24 lg:px-10 lg:py-32">
      <Link
        to="/therapeutics-by-disease"
        className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground [@media(hover:hover)]:hover:text-foreground"
      >
        ← Therapeutics by Disease
      </Link>
      <h1 className="mt-10 text-5xl font-semibold leading-tight md:text-6xl">{c.name}</h1>
      <ul className="mt-16 border-b border-[color:var(--color-hairline)]">
        {THERAPY_TYPES.map((t) => (
          <li key={t.slug} className="border-t border-[color:var(--color-hairline)]">
            <Link
              to="/therapeutics-by-disease/$slug/$type"
              params={{ slug: c.slug, type: t.slug }}
              className="flex items-baseline justify-between gap-6 py-6 text-2xl font-medium transition-colors active:bg-white/[0.03] [@media(hover:hover)]:hover:bg-white/[0.02]"
            >
              {t.name}
              <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                Open →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
