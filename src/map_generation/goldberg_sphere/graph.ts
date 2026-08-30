import { edgeKey } from "./linear_algebra";
import { makeTriangulation } from "./iso_triangles";
import { add, scale, type Vec3 } from "./linear_algebra";
import { normalize } from "./normalize";


export type GoldbergGraph = {
  cells: Vec3[];
  edges: [number, number][];
};/**
 * Convert the triangular sphere into its dual.
 *
 * Each triangle becomes one Goldberg cell.
 * Two cells are connected when their triangles share an edge.
 */

export const makeGoldbergGraph = (n: number): GoldbergGraph => {
  const { vertices, triangles } = makeTriangulation(n);

  const cells = triangles.map(([a, b, c]) => normalize(
    scale(
      add(
        add(vertices[a], vertices[b]),
        vertices[c]
      ),
      1 / 3
    )
  )
  );

  const edgeMap = triangles.reduce(
    (map, [a, b, c], triangleIndex) => {
      const edges: [number, number][] = [
        [a, b],
        [b, c],
        [c, a],
      ];

      return edges.reduce((currentMap, [u, v]) => {
        const key = edgeKey(u, v);
        const existing = currentMap.get(key);

        return existing === undefined
          ? currentMap.set(key, triangleIndex)
          : currentMap;
      }, map);
    },
    new Map<string, number>()
  );

  const edges = triangles.flatMap(
    ([a, b, c], triangleIndex) => {
      const triangleEdges: [number, number][] = [
        [a, b],
        [b, c],
        [c, a],
      ];

      return triangleEdges.flatMap(([u, v]) => {
        const key = edgeKey(u, v);

        const otherTriangle = edgeMap.get(key);

        if (otherTriangle === undefined ||
          otherTriangle === triangleIndex) {
          return [];
        }

        return triangleIndex < otherTriangle
          ? [[triangleIndex, otherTriangle] as [number, number]]
          : [];
      });
    }
  );

  return {
    cells,
    edges,
  };
};

