import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/consumer-guide/common-dietary-toxins")({
  head: () => ({
    meta: [{ title: "Common Dietary Toxins — Moringa" }],
  }),
  component: () => <Outlet />,
});
