import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute(
  "/health-101/journals/misleading-labs-when-endpoints-misrepresent-health",
)({
  head: () => ({
    meta: [
      {
        title: "Misleading Labs: When Endpoints Misrepresent Health — Moringa Therapeutics",
      },
      {
        name: "description",
        content: "A journal entry on laboratory endpoints and how they may misrepresent broader health.",
      },
      {
        property: "og:title",
        content: "Misleading Labs: When Endpoints Misrepresent Health",
      },
    ],
  }),
  component: JournalEntry,
});

function JournalEntry() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-20 lg:px-10 lg:py-28">
      <Link
        to="/health-101"
        className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors [@media(hover:hover)]:hover:text-foreground"
      >
        ← Health 101 / Journals
      </Link>

      <article className="mt-16">
        <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
          Moringa Therapeutics / Journal
        </p>
        <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight md:text-5xl">
          Misleading Labs: When Endpoints Misrepresent Health
        </h1>
        <div className="mt-10 border-t border-[color:var(--color-hairline)] pt-8">
          <p className="text-sm text-muted-foreground">Article content will be added.</p>
        </div>
      </article>
    </main>
  );
}
