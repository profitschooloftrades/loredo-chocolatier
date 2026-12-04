import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { collections, getNeighbours } from "@/lib/collections";
import { collection2027 } from "@/lib/collection-2027";

describe("LOREDO collections", () => {
  it("has the seven collections of the catalogue", () => {
    expect(collections.map((c) => c.slug)).toEqual([
      "packs",
      "tablettes",
      "coffrets",
      "ballotin",
      "chocolats",
      "dragees",
      "galets",
    ]);
  });

  it("numbers the 59 ballotin pieces once each", () => {
    const numbers = collections.flatMap((c) => c.pieces ?? []).map((p) => p.number);
    expect(numbers).toEqual(Array.from({ length: 59 }, (_, i) => i + 1));
  });

  it("gives every collection exactly five palette colours", () => {
    for (const c of collections) expect(c.palette).toHaveLength(5);
  });

  it("wraps navigation from the last collection back to the first", () => {
    expect(getNeighbours("galets").next.slug).toBe("packs");
    expect(getNeighbours("packs").prev.slug).toBe("galets");
  });

  it("matches a collection page route", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/collections/packs").at(-1)?.routeId).toBe("/collections/$slug");
  });

  it("lists the 81 coffrets of the Collection 2027 with a price each", () => {
    const items = collection2027.flatMap((g) => g.items);
    expect(items).toHaveLength(81);
    for (const p of items) {
      expect(p.price).toBeGreaterThan(0);
      expect(p.image).toMatch(/^\/img\/c2027\/.+\.webp$/);
    }
  });

  it("matches the Collection 2027 page route", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/collection-2027").at(-1)?.routeId).toBe("/collection-2027");
  });
});
