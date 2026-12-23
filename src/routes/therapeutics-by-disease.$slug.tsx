import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { conditionBySlug } from "@/data/therapeutic-conditions";

export const Route = createFileRoute("/therapeutics-by-disease/$slug")({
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
      <p className="mt-10 text-base leading-relaxed text-muted-foreground">Content coming soon.</p>
    </article>
  );
}
