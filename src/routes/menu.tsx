import { createFileRoute } from "@tanstack/react-router";

import { MazajMenu } from "@/components/mazaj-menu";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "MAZAJ Menu | Good Food, Great Mood" },
      {
        name: "description",
        content:
          "Browse MAZAJ's food menu with breakfast, soups, bakery, mezze, pasta, wings, fries, rice, and sandwiches.",
      },
      { property: "og:title", content: "MAZAJ Menu | Good Food, Great Mood" },
      {
        property: "og:description",
        content: "Discover the complete MAZAJ Café & Restaurant food menu and prices.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MazajMenu,
});
