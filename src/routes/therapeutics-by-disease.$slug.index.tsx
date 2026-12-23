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
    <article className="mx-auto min-h-[60vh] max-w-6xl px-6 py-24 lg:px-10 lg:py-32">
      <Link
        to="/therapeutics-by-disease"
        className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground [@media(hover:hover)]:hover:text-foreground"
      >
        ← Therapeutics by Disease
      </Link>
      <h1 className="mt-10 text-5xl font-semibold leading-tight md:text-6xl">{c.name}</h1>
      <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {THERAPY_TYPES.map((t) => (
          <li key={t.slug}>
            <Link
              to="/therapeutics-by-disease/$slug/$type"
              params={{ slug: c.slug, type: t.slug }}
              className="group flex h-full min-h-40 flex-col justify-between rounded-sm border border-[color:var(--color-hairline)] p-6 transition-colors [@media(hover:hover)]:hover:border-foreground active:border-foreground"
            >
              <div className="text-2xl font-medium">{t.name}</div>
              <div className="mt-8 text-[11px] uppercase tracking-[0.2em] text-muted-foreground [@media(hover:hover)]:group-hover:text-foreground group-active:text-foreground">
                Open →
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
