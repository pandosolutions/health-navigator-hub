import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { conditionBySlug, therapyTypeBySlug } from "@/data/therapeutic-conditions";

export const Route = createFileRoute("/therapeutics-by-disease/$slug/$type")({
  loader: ({ params }) => {
    const condition = conditionBySlug(params.slug);
    const type = therapyTypeBySlug(params.type);
    if (!condition || !type) throw notFound();
    return { condition, type };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [{ title: `${loaderData.type.name} — ${loaderData.condition.name}` }]
      : [{ title: "Page not found" }, { name: "robots", content: "noindex" }],
  }),
  component: TherapyTypePage,
});

function TherapyTypePage() {
  const { condition, type } = Route.useLoaderData();
  return (
    <article className="mx-auto min-h-[60vh] max-w-3xl px-6 py-24 lg:px-10 lg:py-32">
      <Link
        to="/therapeutics-by-disease/$slug"
        params={{ slug: condition.slug }}
        className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground [@media(hover:hover)]:hover:text-foreground"
      >
        ← {condition.name}
      </Link>
      <h1 className="mt-10 text-5xl font-semibold leading-tight md:text-6xl">{type.name}</h1>
      <p className="mt-10 text-base leading-relaxed text-muted-foreground">Content coming soon.</p>
    </article>
  );
}
