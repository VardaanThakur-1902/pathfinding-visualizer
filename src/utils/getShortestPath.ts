import type { NodeType } from "../types/Node";

export function getShortestPath(endNode: NodeType): NodeType[] {
  const shortestPath: NodeType[] = [];

  let currentNode: NodeType | null = endNode;

  while (currentNode !== null) {
    shortestPath.unshift(currentNode);
    currentNode = currentNode.previousNode;
  }

  return shortestPath;
}