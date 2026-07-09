import type { NodeType } from "../types/Node";
import { getNeighbors } from "../utils/getNeighbors";

export function bellmanFord(
  grid: NodeType[][],
  startNode: NodeType,
  endNode: NodeType
): NodeType | null {
  const nodes = grid.flat();

  startNode.distance = 0;

  const totalVertices = nodes.length;

  for (let i = 0; i < totalVertices - 1; i++) {
    let updated = false;

    for (const node of nodes) {
      if (node.distance === Infinity) continue;

      const neighbors = getNeighbors(node, grid);

      for (const neighbor of neighbors) {
        const newDistance =
          node.distance + neighbor.weight;

        if (newDistance < neighbor.distance) {
          neighbor.distance = newDistance;
          neighbor.previousNode = node;
          updated = true;
        }
      }
    }

    if (!updated) break;
  }

  // Optional: Detect negative cycles
  for (const node of nodes) {
    if (node.distance === Infinity) continue;

    const neighbors = getNeighbors(node, grid);

    for (const neighbor of neighbors) {
      if (node.distance + neighbor.weight < neighbor.distance) {
        console.warn("Negative cycle detected.");
        return null;
      }
    }
  }

  if (endNode.distance === Infinity) {
    return null;
  }

  return endNode;
}