import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/consumer-guide/common-dietary-toxins")({
  head: () => ({
    meta: [{ title: "Common Dietary Toxins — Moringa" }],
  }),
  component: CommonDietaryToxins,
});

function CommonDietaryToxins() {
  return (
    <div className="mx-auto min-h-[60vh] max-w-6xl px-6 py-24 lg:px-10 lg:py-32">
      <h1 className="text-5xl font-semibold leading-tight md:text-6xl">Common Dietary Toxins</h1>
    </div>
  );
}
