import type { NodeType } from "../types/Node";
import { getNeighbors } from "../utils/getNeighbors";
import { PriorityQueue } from "../utils/priorityQueue";

export function dijkstra(
  grid: NodeType[][],
  startNode: NodeType,
  endNode: NodeType
): NodeType[] {
  const visitedNodesInOrder: NodeType[] = [];

  const priorityQueue = new PriorityQueue(
    (a, b) => a.distance - b.distance
  );

  startNode.distance = 0;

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

      const newDistance =
        currentNode.distance + neighbor.weight;

      if (newDistance < neighbor.distance) {
        neighbor.distance = newDistance;
        neighbor.previousNode = currentNode;

        priorityQueue.enqueue(neighbor);
      }
    }
  }

  return visitedNodesInOrder;
}