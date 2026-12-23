import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/consumer-guide")({
  head: () => ({
    meta: [{ title: "Consumer Guide — Moringa" }],
  }),
  component: () => <Outlet />,
});
