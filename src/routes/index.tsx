import { createFileRoute } from "@tanstack/react-router";

import { MazajMenu } from "@/components/mazaj-menu";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MAZAJ Café & Restaurant | Menu" },
      {
        name: "description",
        content:
          "Explore MAZAJ Café & Restaurant's menu of soups, breakfast, mezze, pastries, pasta, sandwiches, and more.",
      },
      { property: "og:title", content: "MAZAJ Café & Restaurant | Menu" },
      {
        property: "og:description",
        content: "Good food, great mood. Browse the complete MAZAJ Café & Restaurant menu.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MazajMenu,
});
