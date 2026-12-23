import { createFileRoute, redirect } from "@tanstack/react-router";

// Old nutrient URLs; kept so existing links still work.
export const Route = createFileRoute("/daily-intake/$nutrient")({
  beforeLoad: ({ params }) => {
    throw redirect({
      to: "/nutrition/general-knowledge/daily-intake/$nutrient",
      params: { nutrient: params.nutrient },
    });
  },
});
