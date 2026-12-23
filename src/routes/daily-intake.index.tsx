import { createFileRoute, redirect } from "@tanstack/react-router";

// Old Daily Intake URL; kept so existing links still work.
export const Route = createFileRoute("/daily-intake/")({
  beforeLoad: () => {
    throw redirect({ to: "/nutrition/general-knowledge/daily-intake" });
  },
});
