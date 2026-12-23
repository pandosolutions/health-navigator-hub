import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/consumer-guide")({
  head: () => ({
    meta: [{ title: "Consumer Guide — Moringa" }],
  }),
  component: ConsumerGuide,
});

function ConsumerGuide() {
  return <div className="min-h-[60vh]" />;
}
