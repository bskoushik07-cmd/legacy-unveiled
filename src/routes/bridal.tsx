import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/bridal")({
  beforeLoad: () => {
    throw redirect({ to: "/collections" });
  },
  component: () => null,
});
