
export type Vec3 = [number, number, number];export type Point = {
  x: number;
  y: number;
};
export const add = (a: Vec3, b: Vec3): Vec3 => [
  a[0] + b[0],
  a[1] + b[1],
  a[2] + b[2],
];
export const scale = (v: Vec3, scalar: number): Vec3 => [
  v[0] * scalar,
  v[1] * scalar,
  v[2] * scalar,
];
/**
 * Create a stable key for a point on the sphere.
 *
 * This lets independently generated points on adjacent
 * icosahedron faces be recognized as the same vertex.
 */

export const vertexKey = (v: Vec3): string => v.map(coordinate => coordinate.toFixed(8)).join(",");
/**
 * Return the canonical representation of an undirected edge.
 */

export const edgeKey = (a: number, b: number): string => a < b ? `${a}:${b}` : `${b}:${a}`;

