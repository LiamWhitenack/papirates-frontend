import type { Vec3, Point } from "./linear_algebra";


/**
 * Orthographic projection.
 */
export const project = (
  [x, y, z]: Vec3,
  size: number
): Point | null => {
  const angleY = -0.35;

  const x1 = x * Math.cos(angleY) -
    z * Math.sin(angleY);

  const z1 = x * Math.sin(angleY) +
    z * Math.cos(angleY);

  const angleX = 0.25;

  const y2 = y * Math.cos(angleX) -
    z1 * Math.sin(angleX);

  const z2 = y * Math.sin(angleX) +
    z1 * Math.cos(angleX);

  if (z2 < -0.15) {
    return null;
  }

  return {
    x: size / 2 + x1 * size * 0.43,
    y: size / 2 - y2 * size * 0.43,
  };
};
