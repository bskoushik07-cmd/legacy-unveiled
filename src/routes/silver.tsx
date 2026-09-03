import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/silver")({
  beforeLoad: () => {
    throw redirect({ to: "/collections" });
  },
  component: () => null,
});
