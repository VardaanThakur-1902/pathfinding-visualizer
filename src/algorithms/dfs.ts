import type { NodeType } from "../types/Node";
import { getNeighbors } from "../utils/getNeighbors";

export function dfs(
  grid: NodeType[][],
  startNode: NodeType,
  endNode: NodeType
): NodeType[] {
  const visitedNodesInOrder: NodeType[] = [];

  const stack: NodeType[] = [];

  startNode.isVisited = true;

  stack.push(startNode);

  while (stack.length > 0) {
    const currentNode = stack.pop();

    if (!currentNode) continue;

    visitedNodesInOrder.push(currentNode);

    if (currentNode === endNode)
      return visitedNodesInOrder;

    const neighbors = getNeighbors(
      currentNode,
      grid
    );

    for (const neighbor of neighbors) {
      if (neighbor.isVisited)
        continue;

      neighbor.isVisited = true;

      neighbor.previousNode = currentNode;

      stack.push(neighbor);
    }
  }

  return visitedNodesInOrder;
}