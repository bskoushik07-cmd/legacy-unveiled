import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/diamonds")({
  beforeLoad: () => {
    throw redirect({ to: "/collections" });
  },
  component: () => null,
});
