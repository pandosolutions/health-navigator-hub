import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/nutrition/general-knowledge/")({
  head: () => ({
    meta: [
      { title: "General Knowledge — Personalized Nutrition" },
      { name: "description", content: "The fundamentals of nutrition." },
      { property: "og:title", content: "General Knowledge — Personalized Nutrition" },
      { property: "og:description", content: "The fundamentals of nutrition." },
    ],
  }),
  component: GeneralKnowledge,
});

function GeneralKnowledge() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-24 lg:px-10 lg:py-32">
      <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">General Knowledge</p>
      <h1 className="mt-6 text-5xl font-semibold leading-tight md:text-6xl">
        The fundamentals of nutrition.
      </h1>
      <div className="mt-16 grid gap-4 md:grid-cols-3">
        <Link
          to="/nutrition/general-knowledge/daily-intake"
          className="group flex min-h-40 flex-col justify-between rounded-sm border border-[color:var(--color-hairline)] p-6 transition-colors [@media(hover:hover)]:hover:border-foreground active:border-foreground"
        >
          <div>
            <div className="text-2xl font-medium">Daily Intake</div>
            <div className="mt-3 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              Macros, vitamins &amp; minerals
            </div>
          </div>
          <div className="mt-8 text-[11px] uppercase tracking-[0.2em] text-muted-foreground [@media(hover:hover)]:group-hover:text-foreground group-active:text-foreground">
            Open →
          </div>
        </Link>
        <Link
          to="/nutrition/general-knowledge/supplement-smarts"
          className="group flex min-h-40 flex-col justify-between rounded-sm border border-[color:var(--color-hairline)] p-6 transition-colors [@media(hover:hover)]:hover:border-foreground active:border-foreground"
        >
          <div>
            <div className="text-2xl font-medium">Supplement Smarts</div>
            <div className="mt-3 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              The Rules of Supplementation
            </div>
          </div>
          <div className="mt-8 text-[11px] uppercase tracking-[0.2em] text-muted-foreground [@media(hover:hover)]:group-hover:text-foreground group-active:text-foreground">
            Open →
          </div>
        </Link>
      </div>
    </div>
  );
}
