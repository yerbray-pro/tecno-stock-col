import { createFileRoute } from "@tanstack/react-router";
import { Landing, landingHead } from "@/components/LandingPage";

export const Route = createFileRoute("/")({
  head: landingHead,
  component: Landing,
});
