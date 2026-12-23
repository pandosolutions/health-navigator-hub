import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/consumer-guide/")({
  component: ConsumerGuide,
});

function ConsumerGuide() {
  return (
    <div className="mx-auto min-h-[60vh] max-w-6xl px-6 py-24 lg:px-10 lg:py-32">
      <h1 className="text-5xl font-semibold leading-tight md:text-6xl">Consumer Guide</h1>
      <Link
        to="/consumer-guide/common-dietary-toxins"
        className="mt-16 block rounded-sm border border-[color:var(--color-hairline)] p-6 text-2xl font-medium transition-colors active:border-foreground [@media(hover:hover)]:hover:border-foreground md:max-w-sm"
      >
        Common Dietary Toxins
      </Link>
    </div>
  );
}
