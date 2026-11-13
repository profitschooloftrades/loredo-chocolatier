import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { collections, getNeighbours } from "@/lib/collections";

describe("LOREDO collections", () => {
  it("has the nine collections from the art direction", () => {
    expect(collections.map((c) => c.slug)).toEqual([
      "noir",
      "lait",
      "blanc",
      "praline",
      "pistache",
      "fruits-rouges",
      "caramel",
      "coffrets",
      "fin-annee",
    ]);
  });

  it("gives every collection exactly five palette colours", () => {
    for (const c of collections) expect(c.palette).toHaveLength(5);
  });

  it("wraps navigation from the last collection back to the first", () => {
    expect(getNeighbours("fin-annee").next.slug).toBe("noir");
    expect(getNeighbours("noir").prev.slug).toBe("fin-annee");
  });

  it("matches a collection page route", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/collections/noir").at(-1)?.routeId).toBe("/collections/$slug");
  });
});
