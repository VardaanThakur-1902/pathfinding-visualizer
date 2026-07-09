import type { NodeType } from "../types/Node";
import { getNeighbors } from "../utils/getNeighbors";
import { manhattanDistance } from "../utils/manhattanDistance";
import { PriorityQueue } from "../utils/priorityQueue";

export function astar(
  grid: NodeType[][],
  startNode: NodeType,
  endNode: NodeType
): NodeType[] {
  const visitedNodesInOrder: NodeType[] = [];

  const priorityQueue = new PriorityQueue(
    (a, b) => a.fScore - b.fScore
  );

  startNode.distance = 0;
  startNode.fScore = manhattanDistance(startNode, endNode);

  priorityQueue.enqueue(startNode);

  while (!priorityQueue.isEmpty()) {
    const currentNode = priorityQueue.dequeue();

    if (!currentNode) continue;

    if (currentNode.isVisited) continue;

    currentNode.isVisited = true;
    visitedNodesInOrder.push(currentNode);

    if (currentNode === endNode) {
      return visitedNodesInOrder;
    }

    const neighbors = getNeighbors(currentNode, grid);

    for (const neighbor of neighbors) {
      if (neighbor.isVisited) continue;

      const tentativeDistance =
        currentNode.distance + neighbor.weight;

      if (tentativeDistance < neighbor.distance) {
        neighbor.distance = tentativeDistance;

        neighbor.fScore =
          tentativeDistance +
          manhattanDistance(neighbor, endNode);

        neighbor.previousNode = currentNode;

        priorityQueue.enqueue(neighbor);
      }
    }
  }

  return visitedNodesInOrder;
}