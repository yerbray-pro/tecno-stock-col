import { createFileRoute } from "@tanstack/react-router";
import { Landing, landingHead } from "@/components/LandingPage";

export const Route = createFileRoute("/landing")({
  head: landingHead,
  component: Landing,
});
