import type { NodeType } from "../types/Node";
import { getNeighbors } from "../utils/getNeighbors";

export function bfs(
  grid: NodeType[][],
  startNode: NodeType,
  endNode: NodeType
): NodeType[] {
  const visitedNodesInOrder: NodeType[] = [];

  const queue: NodeType[] = [];

  startNode.isVisited = true;

  queue.push(startNode);

  while (queue.length > 0) {
    const currentNode = queue.shift();

    if (!currentNode) continue;

    visitedNodesInOrder.push(currentNode);

    if (currentNode === endNode) {
      return visitedNodesInOrder;
    }

    const neighbors = getNeighbors(currentNode, grid);

    for (const neighbor of neighbors) {
      if (neighbor.isVisited) continue;

      neighbor.isVisited = true;

      neighbor.previousNode = currentNode;

      queue.push(neighbor);
    }
  }

  return visitedNodesInOrder;
}