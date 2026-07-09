import type { NodeType } from "../types/Node";

export function manhattanDistance(
  a: NodeType,
  b: NodeType
): number {
  return (
    Math.abs(a.row - b.row) +
    Math.abs(a.col - b.col)
  );
}