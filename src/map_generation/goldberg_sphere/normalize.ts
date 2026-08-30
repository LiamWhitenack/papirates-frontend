import type { Vec3 } from "./linear_algebra";


export const normalize = ([x, y, z]: Vec3): Vec3 => {
  const length = Math.sqrt(x * x + y * y + z * z);

  return [x / length, y / length, z / length];
};
