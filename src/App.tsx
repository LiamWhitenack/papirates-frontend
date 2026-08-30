import { useMemo } from "react";
import { project } from "./map_generation/goldberg_sphere/circle";
import { makeGoldbergGraph } from "./map_generation/goldberg_sphere/graph";

const frequency = 7;

export default function GoldbergSphere() {
  const size = 800;

  const graph = useMemo(
    () => makeGoldbergGraph(frequency),
    [],
  );

  const projected = graph.cells.map(cell =>
    project(cell, size),
  );

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#111",
      }}
    >
      <svg
        viewBox={`0 0 ${size} ${size}`}
        style={{
          width: "min(90vw, 800px)",
          height: "min(90vw, 800px)",
        }}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={size * 0.43}
          fill="none"
          stroke="#444"
          strokeWidth={1}
        />

        {graph.edges.map(([a, b], index) => {
          const p1 = projected[a];
          const p2 = projected[b];

          if (!p1 || !p2) {
            return null;
          }

          return (
            <line
              key={index}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke="#aaa"
              strokeWidth={1}
              opacity={0.8}
            />
          );
        })}

        {projected.map((point, index) => {
          if (!point) {
            return null;
          }

          return (
            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r={2}
              fill="white"
            />
          );
        })}
      </svg>
    </div>
  );
}
