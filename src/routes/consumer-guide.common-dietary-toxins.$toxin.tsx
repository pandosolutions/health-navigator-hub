import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { DIETARY_TOXINS, DIETARY_TOXIN_SECTIONS } from "@/data/dietary-toxins";

export const Route = createFileRoute("/consumer-guide/common-dietary-toxins/$toxin")({
  loader: ({ params }) => {
    const toxin = DIETARY_TOXINS.find((entry) => entry.slug === params.toxin);
    if (!toxin) throw notFound();
    return toxin;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — Common Dietary Toxins — Moringa` },
          { name: "description", content: `${loaderData.title}: ${loaderData.classification}. Learn about exposure, evidence and health effects.` },
        ]
      : [{ title: "Dietary toxin — Not found" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-4xl px-6 py-32 text-center">
      <h1 className="text-3xl font-semibold">Dietary toxin not found</h1>
      <Link
        to="/consumer-guide/common-dietary-toxins"
        className="mt-6 inline-block border-b border-foreground pb-1 text-sm uppercase tracking-[0.2em]"
      >
        Back to Common Dietary Toxins
      </Link>
    </div>
  ),
  component: DietaryToxinPage,
});

function DietaryToxinPage() {
  const toxin = Route.useLoaderData();

  return (
    <article className="mx-auto max-w-3xl px-6 py-24 lg:px-10 lg:py-32">
      <Link
        to="/consumer-guide/common-dietary-toxins"
        className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground [@media(hover:hover)]:hover:text-foreground"
      >
        ← Common Dietary Toxins
      </Link>
      <header className="mt-10">
        <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">{toxin.tier}</p>
        <h1 className="mt-4 text-5xl font-semibold leading-tight md:text-6xl">{toxin.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{toxin.subtitle}</p>
        <div className="mt-8 border-y border-[color:var(--color-hairline)] py-5">
          <p className="text-sm font-medium">{toxin.classification}</p>
        </div>
      </header>
      <div className="mt-12 space-y-10">
        {DIETARY_TOXIN_SECTIONS.map(({ key, title }) => (
          <section key={key} aria-labelledby={key} className="border-b border-[color:var(--color-hairline)] pb-8">
            <h2 id={key} className="text-2xl font-medium leading-tight">{title}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{toxin[key]}</p>
          </section>
        ))}
        <section aria-labelledby="references">
          <h2 id="references" className="text-2xl font-medium">References</h2>
          <ul className="mt-4 space-y-3">
            {toxin.references.map((reference) => (
              <li key={reference.url}>
                <a href={reference.url} target="_blank" rel="noreferrer" className="text-sm leading-relaxed text-muted-foreground underline underline-offset-4 [@media(hover:hover)]:hover:text-foreground">
                  {reference.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
        <nav aria-label="Other dietary toxin profiles" className="border-t border-[color:var(--color-hairline)] pt-8">
          <h2 className="text-xl font-medium">Related profiles</h2>
          <ul className="mt-4 space-y-3">
            {DIETARY_TOXINS.filter((entry) => entry.slug !== toxin.slug).map((entry) => (
              <li key={entry.slug}>
                <Link
                  to="/consumer-guide/common-dietary-toxins/$toxin"
                  params={{ toxin: entry.slug }}
                  className="text-sm text-muted-foreground underline underline-offset-4 [@media(hover:hover)]:hover:text-foreground"
                >
                  {entry.title} →
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </article>
  );
}
