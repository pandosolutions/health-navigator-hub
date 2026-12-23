import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/nutrition/general-knowledge/daily-intake")({
  component: () => <Outlet />,
});
