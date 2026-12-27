import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/health-101/")({
  head: () => ({
    meta: [
      { title: "Health 101 — Moringa Therapeutics" },
      {
        name: "description",
        content: "Accessible foundations of human health, body systems, and clinical laboratory testing.",
      },
      { property: "og:title", content: "Health 101 — Moringa Therapeutics" },
      {
        property: "og:description",
        content: "Accessible foundations of human health, body systems, and clinical laboratory testing.",
      },
    ],
  }),
  component: Health101,
});

function Health101() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-24 lg:px-10 lg:py-32">
      <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
        Moringa Therapeutics / Health 101
      </p>
      <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-tight md:text-6xl">
        Understanding the foundations of health.
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
        A practical starting point for learning how the body works, how health is
        measured, and how clinical information fits into a broader picture of well-being.
      </p>

      <section className="mt-16 border-t border-[color:var(--color-hairline)]">
        <Link
          to="/health-101/labs"
          className="group flex flex-wrap items-center justify-between gap-8 border-b border-[color:var(--color-hairline)] py-10 transition-colors [@media(hover:hover)]:hover:bg-white/[0.02] active:bg-white/[0.03]"
        >
          <div>
            <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              Clinical measurements
            </p>
            <h2 className="mt-3 text-3xl font-medium md:text-4xl">Labs</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Explore laboratory panels, biomarkers, and the systems or functions
              they help assess.
            </p>
          </div>
          <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors [@media(hover:hover)]:group-hover:text-foreground">
            Explore labs →
          </span>
        </Link>
      </section>

      <section className="mt-20 border-t border-[color:var(--color-hairline)] pt-16">
        <div className="mb-8">
          <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            Nutrition science
          </p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Nutrition</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Explore foundational nutrition knowledge, daily nutrient intake references,
            practical supplementation guidance, recipes, and ingredient information.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <Link to="/nutrition/general-knowledge" className="group flex min-h-44 flex-col justify-between rounded-sm border border-[color:var(--color-hairline)] p-6 transition-colors [@media(hover:hover)]:hover:border-foreground active:border-foreground">
            <div>
              <h3 className="text-2xl font-medium">General Knowledge</h3>
              <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Daily intake &amp; supplement guidance</p>
            </div>
            <span className="mt-8 text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors [@media(hover:hover)]:group-hover:text-foreground">Explore →</span>
          </Link>
          <Link to="/nutrition/recipes" className="group flex min-h-44 flex-col justify-between rounded-sm border border-[color:var(--color-hairline)] p-6 transition-colors [@media(hover:hover)]:hover:border-foreground active:border-foreground">
            <div>
              <h3 className="text-2xl font-medium">Recipes</h3>
              <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Healthy &amp; therapeutic recipes</p>
            </div>
            <span className="mt-8 text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors [@media(hover:hover)]:group-hover:text-foreground">Explore →</span>
          </Link>
          <Link to="/nutrition/ingredient-index" className="group flex min-h-44 flex-col justify-between rounded-sm border border-[color:var(--color-hairline)] p-6 transition-colors [@media(hover:hover)]:hover:border-foreground active:border-foreground">
            <div>
              <h3 className="text-2xl font-medium">Ingredients by Disease</h3>
              <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Nutrition facts for ingredients</p>
            </div>
            <span className="mt-8 text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors [@media(hover:hover)]:group-hover:text-foreground">Explore →</span>
          </Link>
        </div>
      </section>

      <section className="mt-20">
        <div className="border-b border-[color:var(--color-hairline)] pb-6">
          <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            Research &amp; commentary
          </p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Journals</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Perspectives on health science, clinical measurement, research quality,
            and the interpretation of evidence.
          </p>
        </div>

        <Link
          to="/health-101/journals/misleading-labs-when-endpoints-misrepresent-health"
          className="group flex flex-wrap items-center justify-between gap-8 border-b border-[color:var(--color-hairline)] py-8 transition-colors [@media(hover:hover)]:hover:bg-white/[0.02] active:bg-white/[0.03]"
        >
          <div>
            <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              Journal entry
            </p>
            <h3 className="mt-3 max-w-3xl text-2xl font-medium leading-snug md:text-3xl">
              Misleading Labs: When Endpoints Misrepresent Health
            </h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Content forthcoming.
            </p>
          </div>
          <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors [@media(hover:hover)]:group-hover:text-foreground">
            Read entry →
          </span>
        </Link>
      </section>

      <p className="mt-10 max-w-2xl text-xs leading-relaxed text-muted-foreground">
        Health 101 is an educational resource. It is not a diagnostic service and
        does not replace individualized medical advice.
      </p>
    </main>
  );
}
