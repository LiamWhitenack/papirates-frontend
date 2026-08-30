import type { Triangle } from "./iso_triangles";
import { type Vec3, add, scale } from "./linear_algebra";
import { normalize } from "./normalize";


/**
 * Generate all local vertices and triangles for one
 * subdivided icosahedron face.
 */
export const subdivideFace = (
  vertices: Vec3[],
  face: Triangle,
  frequency: number
) => {
  const [a, b, c] = face;

  const A = vertices[a];
  const B = vertices[b];
  const C = vertices[c];

  const coordinates = Array.from(
    { length: frequency + 1 },
    (_, i) => Array.from(
      { length: frequency - i + 1 },
      (_, j) => [i, j] as const
    )
  ).flat();

  const localVertices = coordinates.map(([i, j]) => ((
    a: Vec3,
    b: Vec3,
    c: Vec3,
    frequency: number,
    i: number,
    j: number
  ): Vec3 => {
    const u = i / frequency;
    const v = j / frequency;
    const w = 1 - u - v;

    return normalize(
      add(
        add(scale(a, w), scale(b, u)),
        scale(c, v)
      )
    );
  })(A, B, C, frequency, i, j)
  );

  const localVertexIndex = new Map(
    coordinates.map(([i, j], index) => [
      `${i},${j}`,
      index,
    ])
  );

  const getLocalIndex = (i: number, j: number): number => localVertexIndex.get(`${i},${j}`)!;

  const triangles = Array.from(
    { length: frequency },
    (_, i) => Array.from(
      { length: frequency - i },
      (_, j): Triangle[] => {
        const p0 = getLocalIndex(i, j);
        const p1 = getLocalIndex(i + 1, j);
        const p2 = getLocalIndex(i, j + 1);

        const first: Triangle = [p0, p1, p2];

        if (j >= frequency - i - 1) {
          return [first];
        }

        const p3 = getLocalIndex(i + 1, j + 1);

        return [
          first,
          [p1, p3, p2],
        ];
      }
    ).flat()
  ).flat();

  return {
    vertices: localVertices,
    triangles,
  };
};
