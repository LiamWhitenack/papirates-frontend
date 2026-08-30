import { vertexKey } from "./linear_algebra";
import { subdivideFace } from "./add_faces";
import { makeIcosahedron } from "./isocahedron";
import type { Vec3 } from "./linear_algebra";


export type Triangulation = {
  vertices: Vec3[];
  triangles: Triangle[];
};export type Triangle = [number, number, number];
/**
 * Deduplicate vertices from all 20 subdivided faces and
 * remap their local triangle indices to global indices.
 */

export const makeTriangulation = (n: number): Triangulation => {
  const { vertices: baseVertices, faces } = makeIcosahedron();

  const subdivisions = faces.map(face => subdivideFace(baseVertices, face, n)
  );

  const uniqueVertices = subdivisions
    .flatMap(({ vertices }) => vertices)
    .reduce(
      (map, vertex) => map.has(vertexKey(vertex))
        ? map
        : map.set(vertexKey(vertex), vertex),
      new Map<string, Vec3>()
    );

  const vertices = [...uniqueVertices.values()];

  const globalIndices = new Map(
    vertices.map((vertex, index) => [
      vertexKey(vertex),
      index,
    ])
  );

  const triangles = subdivisions.flatMap(
    ({ vertices: localVertices, triangles: localTriangles }) => localTriangles.map(
      ([a, b, c]): Triangle => [
        globalIndices.get(vertexKey(localVertices[a]))!,
        globalIndices.get(vertexKey(localVertices[b]))!,
        globalIndices.get(vertexKey(localVertices[c]))!,
      ]
    )
  );

  return {
    vertices,
    triangles,
  };
};

