import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/therapeutics-by-disease/$slug")({
  component: () => <Outlet />,
});
