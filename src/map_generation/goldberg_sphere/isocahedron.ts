import { normalize } from "./normalize";
import type { Triangle } from "./iso_triangles";
import type { Vec3 } from "./linear_algebra";


export const makeIcosahedron = (): Icosahedron => {
  const phi = (1 + Math.sqrt(5)) / 2;
  const signs = [-1, 1];

  const vertices: Vec3[] = [];

  for (const s1 of signs) {
    for (const s2 of signs) {
      vertices.push(
        normalize([0, s1, s2 * phi]),
        normalize([s1, s2 * phi, 0]),
        normalize([s2 * phi, 0, s1])
      );
    }
  }

  const distanceSquared = (a: Vec3, b: Vec3): number => (a[0] - b[0]) ** 2 +
    (a[1] - b[1]) ** 2 +
    (a[2] - b[2]) ** 2;

  const edgeLengthSquared = Math.min(
    ...vertices.flatMap((a, i) => vertices
      .slice(i + 1)
      .map(b => distanceSquared(a, b))
    )
  );

  const areAdjacent = (a: number, b: number): boolean => Math.abs(
    distanceSquared(vertices[a], vertices[b]) -
    edgeLengthSquared
  ) < 1e-8;

  const faces: Triangle[] = [];

  for (let a = 0; a < vertices.length; a++) {
    for (let b = a + 1; b < vertices.length; b++) {
      for (let c = b + 1; c < vertices.length; c++) {
        if (areAdjacent(a, b) &&
          areAdjacent(b, c) &&
          areAdjacent(c, a)) {
          faces.push([a, b, c]);
        }
      }
    }
  }

  return { vertices, faces };
};

export type Icosahedron = {
  vertices: Vec3[];
  faces: Triangle[];
};

