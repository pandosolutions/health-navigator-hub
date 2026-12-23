import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/nutrition/general-knowledge/supplement-smarts")({
  head: () => ({
    meta: [
      { title: "Supplement Smarts — Personalized Nutrition" },
      { name: "description", content: "The rules of supplementation." },
      { property: "og:title", content: "Supplement Smarts — Personalized Nutrition" },
      { property: "og:description", content: "The rules of supplementation." },
    ],
  }),
  component: SupplementSmarts,
});

function SupplementSmarts() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-24 lg:px-10 lg:py-32">
      <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">Supplement Smarts</p>
      <h1 className="mt-6 text-5xl font-semibold leading-tight md:text-6xl">
        The rules of supplementation.
      </h1>
      <p className="mt-10 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Content coming soon.
      </p>
    </div>
  );
}
