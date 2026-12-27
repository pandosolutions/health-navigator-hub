import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/health-101/nutrition")({
  head: () => ({
    meta: [
      { title: "Nutrition — Health 101 — Moringa Therapeutics" },
      {
        name: "description",
        content: "Explore nutrition fundamentals, daily nutrient intake references, recipes, and ingredient information.",
      },
      { property: "og:title", content: "Nutrition — Health 101 — Moringa Therapeutics" },
      {
        property: "og:description",
        content: "Explore nutrition fundamentals, daily nutrient intake references, recipes, and ingredient information.",
      },
    ],
  }),
  component: Nutrition,
});

function Nutrition() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
      <Link
        to="/health-101"
        className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors [@media(hover:hover)]:hover:text-foreground"
      >
        ← Health 101
      </Link>

      <p className="mt-12 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
        Health 101 / Nutrition
      </p>
      <h1 className="mt-5 text-5xl font-semibold leading-tight md:text-6xl">
        Nutrition.
      </h1>
      <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground">
        Explore the role of nutrients in human health, reference intake values,
        practical nutrition knowledge, recipes, and ingredient information.
      </p>

      <section className="mt-14 grid gap-0 md:grid-cols-2">
        <Link
          to="/nutrition/general-knowledge"
          className="group border-t border-[color:var(--color-hairline)] py-8 md:pr-10"
        >
          <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">01 / Foundations</p>
          <h2 className="mt-3 text-2xl font-medium transition-colors [@media(hover:hover)]:group-hover:text-muted-foreground">General Knowledge</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Foundational nutrition concepts, daily intake recommendations, and supplement guidance.
          </p>
          <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Explore →</p>
        </Link>

        <Link
          to="/nutrition/recipes"
          className="group border-t border-[color:var(--color-hairline)] py-8 md:pl-10"
        >
          <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">02 / Application</p>
          <h2 className="mt-3 text-2xl font-medium transition-colors [@media(hover:hover)]:group-hover:text-muted-foreground">Recipes</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Healthy and therapeutic recipe resources.
          </p>
          <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Explore →</p>
        </Link>

        <Link
          to="/nutrition/ingredient-index"
          className="group border-t border-[color:var(--color-hairline)] py-8 md:pr-10"
        >
          <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">03 / Ingredients</p>
          <h2 className="mt-3 text-2xl font-medium transition-colors [@media(hover:hover)]:group-hover:text-muted-foreground">Ingredients by Disease</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Browse ingredient nutrition information and disease-related resources.
          </p>
          <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Explore →</p>
        </Link>
      </section>

      <p className="mt-10 border-t border-[color:var(--color-hairline)] pt-6 text-xs leading-relaxed text-muted-foreground">
        Educational information only. Nutrition needs vary with age, health status,
        activity, and other individual factors.
      </p>
    </main>
  );
}
