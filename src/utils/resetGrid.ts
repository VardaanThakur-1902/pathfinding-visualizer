import type { NodeType } from "../types/Node";

export function resetGrid(grid: NodeType[][]): NodeType[][] {
  return grid.map((row) =>
    row.map((node) => ({
      ...node,
      isVisited: false,
      isPath: false,
      distance: Infinity,
      fScore: Infinity,
      previousNode: null,
    }))
  );
}